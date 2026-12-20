import { battlePrize } from "@/domain/battle/prize";
import type { SetBattle } from "@/domain/battle/setBattle";
import { levelForXp, scaledXp, xpForLevel, xpReward } from "@/domain/creature/experience";
import type { CreatureObjective, Quest } from "@/domain/quest/quest";
import { levelRange, type EncounterSlot } from "@/domain/world/encounter";
import { battleMs, dialogueMs, searchMs, type TimeModel } from "./timeModel";
import { averagePrize, averageXp, bestGroundFor, shareOf } from "./wildlife";
import type { EvalWorld } from "./world";

/** Far beyond any sensible amount of training: only content no wildlife can train for gets here. */
const MAX_TRAINING_BATTLES = 10_000;

export interface Chain {
  readonly id: string;
  readonly kind: "story" | "side";
  readonly quests: readonly Quest[];
}

export interface RouteStep {
  readonly quest: Quest;
  readonly chainId: string;
}

/**
 * The quests a player does, in the order they would do them: lowest guidance level first among the
 * quests on offer. `story` takes the story chains and whatever they require; `all` takes everything.
 */
export function questRoute(chains: readonly Chain[], scope: "story" | "all"): readonly RouteStep[] {
  const steps = chains.flatMap((chain) =>
    chain.quests.map((quest) => ({ quest, chainId: chain.id, story: chain.kind === "story" })),
  );
  const byId = new Map(steps.map((step, index) => [step.quest.id, { step, index }]));
  const needed = new Set<string>();
  const need = (id: string): void => {
    if (needed.has(id)) return;
    const entry = byId.get(id);
    if (entry === undefined) throw new Error(`Unknown quest required: ${id}`);
    needed.add(id);
    entry.step.quest.requires.forEach(need);
  };
  steps.filter((step) => scope === "all" || step.story).forEach((step) => need(step.quest.id));

  const done = new Set<string>();
  const route: RouteStep[] = [];
  let pending = steps.filter((step) => needed.has(step.quest.id));
  while (pending.length > 0) {
    const ready = pending.filter((step) => step.quest.requires.every((id) => done.has(id)));
    const next = ready.reduce<(typeof ready)[number] | undefined>(
      (best, step) => (best === undefined || step.quest.level < best.quest.level ? step : best),
      undefined,
    );
    if (next === undefined) {
      throw new Error(
        `Quests that can never be offered: ${pending.map((s) => s.quest.id).join(", ")}`,
      );
    }
    route.push({ quest: next.quest, chainId: next.chainId });
    done.add(next.quest.id);
    pending = pending.filter((step) => step !== next);
  }
  return route;
}

export interface StoryInput {
  readonly world: EvalWorld;
  readonly route: readonly RouteStep[];
  readonly starterLevel: number;
  readonly startingMoney: number;
  /** Every message the quest's characters say to offer, accept and hand it in. */
  readonly dialogue: (questId: string) => readonly string[];
  /** The level the lead is trained up to before a set battle; `null` never trains for it. */
  readonly targetLevel: (setBattle: SetBattle) => number | null;
  readonly wildTurns: (mapId: string) => number;
  readonly setBattleTurns: (setBattle: SetBattle, level: number) => number;
  readonly time: TimeModel;
}

export interface StoryStep {
  readonly questId: string;
  readonly chainId: string;
  /** The level the quest suggests to the player. */
  readonly guideLevel: number;
  /** The lead's level when the quest is taken. */
  readonly arrivalLevel: number;
  readonly leavingLevel: number;
  /** Money in hand once it is handed in. */
  readonly money: number;
  readonly setBattle: SetBattle | null;
  /** The lead's level when the set battle starts, after any training. */
  readonly setBattleLevel: number | null;
  /** Wild battles its objectives take, counting those met while looking for the right species. */
  readonly battles: number;
  /** Wild battles fought only to train for the set battle. */
  readonly trainingBattles: number;
  /** Dialogue, battles and the walking in the grass between them; travel is not counted. */
  readonly timeMs: number;
}

/** Where on the world a player looks for wildlife. */
export interface HuntingGround {
  readonly mapId: string;
  /** The habitat to walk in, or `null` for the map's open grass. */
  readonly area: string | null;
  readonly slots: readonly EncounterSlot[];
  readonly rate: number;
}

function questMap(world: EvalWorld, quest: Quest): string | undefined {
  return world.characterMap(quest.giverId) ?? world.characterMap(quest.turnInId);
}

/** Where a player would hunt for an objective's creatures. */
export function huntingGround(
  world: EvalWorld,
  quest: Quest,
  objective: CreatureObjective,
): HuntingGround {
  const { speciesId } = objective;
  const mapIds = objective.mapId !== null ? [objective.mapId] : [...world.maps.keys()];
  if (speciesId === null) {
    const mapId = objective.mapId ?? questMap(world, quest);
    const table = mapId === undefined ? undefined : world.tableOf(mapId);
    if (mapId === undefined || table === undefined) {
      throw new Error(`Quest ${quest.id} asks for creatures where none live`);
    }
    return { mapId, area: null, slots: table.slots, rate: table.rate };
  }
  let best: HuntingGround | null = null;
  for (const mapId of mapIds) {
    const table = world.tableOf(mapId);
    const ground = table === undefined ? null : bestGroundFor(table, speciesId);
    if (table === undefined || ground === null) continue;
    if (best === null || shareOf(ground.slots, speciesId) > shareOf(best.slots, speciesId)) {
      best = { mapId, ...ground, rate: table.rate };
    }
  }
  if (best === null)
    throw new Error(`Quest ${quest.id} asks for ${speciesId}, which lives nowhere`);
  return best;
}

/** The wildlife a player trains on to reach a level: the given map's own, if it has any. */
export function trainingGround(
  world: EvalWorld,
  mapId: string | undefined,
  level: number,
): HuntingGround {
  const own = mapId === undefined ? undefined : world.tableOf(mapId);
  if (mapId !== undefined && own !== undefined) {
    return { mapId, area: null, slots: own.slots, rate: own.rate };
  }
  let best: (HuntingGround & { readonly min: number }) | null = null;
  for (const id of world.maps.keys()) {
    const table = world.tableOf(id);
    const range = table === undefined ? null : levelRange(table);
    if (table === undefined || range === null || range.min > level) continue;
    if (best === null || range.min > best.min) {
      best = { mapId: id, area: null, slots: table.slots, rate: table.rate, min: range.min };
    }
  }
  if (best === null) throw new Error(`Nowhere to train for level ${level}`);
  return best;
}

/** Follows the lead creature through the route, as if it fought every battle on its own. */
export function progressStory(input: StoryInput): readonly StoryStep[] {
  const { world, time } = input;
  const { catalog } = world;
  let xp = xpForLevel(input.starterLevel);
  let money = input.startingMoney;
  const battleTime = (ground: HuntingGround): number =>
    battleMs(time, input.wildTurns(ground.mapId)) + searchMs(time, ground.rate);
  /** Fights battles one by one, each teaching less as the lead outgrows the ground; won ones pay. */
  const fightOn = (ground: HuntingGround, battles: number, learns: boolean): number => {
    if (learns) {
      for (let i = 0; i < battles; i += 1) xp += averageXp(ground.slots, catalog, levelForXp(xp));
      money += battles * averagePrize(ground.slots);
    }
    return battles * battleTime(ground);
  };

  return input.route.map(({ quest, chainId }) => {
    const arrivalLevel = levelForXp(xp);
    let timeMs = dialogueMs(time, input.dialogue(quest.id));
    let battles = 0;
    let trainingBattles = 0;
    let setBattle: SetBattle | null = null;
    let setBattleLevel: number | null = null;

    for (const objective of quest.objectives) {
      if (objective.kind === "defeat" || objective.kind === "catch") {
        const ground = huntingGround(world, quest, objective);
        const share = objective.speciesId === null ? 1 : shareOf(ground.slots, objective.speciesId);
        const met = Math.ceil(objective.count / share);
        const fought = objective.kind === "defeat" ? met : met - objective.count;
        timeMs += fightOn(ground, fought, true);
        if (objective.kind === "catch") timeMs += fightOn(ground, objective.count, false);
        battles += met;
      } else if (objective.kind === "setBattle") {
        const found = catalog.allSetBattles.find(
          (candidate) => candidate.id === objective.setBattleId,
        );
        if (found === undefined) throw new Error(`Unknown set battle: ${objective.setBattleId}`);
        setBattle = found;
        const target = input.targetLevel(found);
        if (target !== null && levelForXp(xp) < target) {
          const ground = trainingGround(world, world.setBattleMap(found.id), target);
          while (levelForXp(xp) < target) {
            if (trainingBattles >= MAX_TRAINING_BATTLES) {
              throw new Error(
                `Training for ${found.id} on ${ground.mapId} never reaches ${target}`,
              );
            }
            xp += averageXp(ground.slots, catalog, levelForXp(xp));
            trainingBattles += 1;
          }
          timeMs += trainingBattles * battleTime(ground);
          money += trainingBattles * averagePrize(ground.slots);
        }
        setBattleLevel = levelForXp(xp);
        timeMs += battleMs(time, input.setBattleTurns(found, setBattleLevel));
        const reward = xpReward(catalog.species(found.speciesId), found.level);
        xp += scaledXp(reward, found.level, setBattleLevel);
        money += battlePrize(found.level);
      }
    }

    xp += scaledXp(quest.reward.xp, quest.level, levelForXp(xp));
    money += quest.reward.money;
    return {
      questId: quest.id,
      chainId,
      guideLevel: quest.level,
      arrivalLevel,
      leavingLevel: levelForXp(xp),
      money: Math.round(money),
      setBattle,
      setBattleLevel,
      battles,
      trainingBattles,
      timeMs,
    };
  });
}

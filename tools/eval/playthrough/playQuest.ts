import {
  objectiveProgress,
  questStatus,
  type PerformObjective,
  type Quest,
  type QuestObjective,
} from "@/domain/quest/quest";
import type { Creature } from "@/domain/creature/creature";
import { MAX_LEVEL, MIN_LEVEL } from "@/domain/creature/stats";
import { MAX_PARTY_SIZE } from "@/domain/save/saveData";
import { levelRange } from "@/domain/world/encounter";
import { areaAt, type Area } from "@/domain/world/worldMap";
import { huntingGround, trainingGround } from "../story";
import { bestGroundFor, shareOf } from "../wildlife";
import { Stuck, type Bot } from "./bot";
import { craftOnce, digFor, obtain, obtainByGathering, stockLures, stockSalves } from "./supplies";
import type { Approach } from "./navigation";
import type { EvalWorld } from "../world";
import { FIGHTER, matchupScore } from "../battlePolicy";
import { makeCreature } from "../teams";

/** Steps a hunt may take before the bot gives up on it. */
const MAX_HUNT_STEPS = 20_000;
/** Losses to a set battle before the bot gives up on it. */
const MAX_SET_BATTLE_TRIES = 8;
/** Levels gained by training after losing a set battle. */
const LEVELS_PER_TRY = 2;
/** Share of a ground's encounters below which a player would not go looking for a species to recruit. */
const MIN_RECRUIT_SHARE = 0.2;
/** Rounds of work on one quest's objectives before the bot calls it stuck. */
const MAX_ROUNDS = 200;

export interface QuestScript {
  /** What the giver says to offer it and on acceptance. */
  readonly offer: (questId: string) => readonly string[];
  /** What the turn-in character says on completion. */
  readonly complete: (questId: string) => readonly string[];
  /** What is said before a set battle starts. */
  readonly challenge: (setBattleId: string) => readonly string[];
}

/** A team member left in storage while a creature tamed to be shown takes its place. */
interface Loan {
  readonly shownUid: string;
  readonly storedUid: string;
}

/** Plays a quest from accepting it to handing it in; throws `Stuck` if the bot cannot finish it. */
export function playQuest(bot: Bot, world: EvalWorld, quest: Quest, script: QuestScript): void {
  const { session } = bot;
  const loans: Loan[] = [];
  if (session.data.quests[quest.id] === undefined) {
    bot.talkTo(quest.giverId, script.offer(quest.id));
    session.acceptQuest(quest.id);
  }
  for (let round = 0; ; round += 1) {
    if (round >= MAX_ROUNDS) throw new Stuck(`Made no headway on ${quest.id}`);
    const holdings = session.questHoldings();
    if (questStatus(session.data.quests, quest, holdings) === "ready") break;
    const next = objectiveProgress(session.data.quests, quest, holdings).find(
      ({ objective, done }) => done < objective.count,
    );
    if (next === undefined) break;
    const done = () =>
      (objectiveProgress(session.data.quests, quest, session.questHoldings()).find(
        (progress) => progress.objective === next.objective,
      )?.done ?? 0) >= next.objective.count;
    work(bot, world, quest, next.objective, done, script, loans);
  }
  bot.talkTo(quest.turnInId, script.complete(quest.id));
  const granted = session.completeQuest(quest.id);
  for (const growth of granted.growth) {
    bot.xp.quests += growth.after.xp - growth.before.xp;
    bot.learn(
      growth.events.flatMap((event) =>
        event.kind === "moveOffered"
          ? [{ partyIndex: growth.partyIndex, moveId: event.moveId }]
          : [],
      ),
    );
  }
  for (const loan of loans) giveBack(bot, loan);
}

function work(
  bot: Bot,
  world: EvalWorld,
  quest: Quest,
  objective: QuestObjective,
  done: () => boolean,
  script: QuestScript,
  loans: Loan[],
): void {
  switch (objective.kind) {
    case "visit":
      visit(bot, world, objective.mapId, objective.area);
      return;
    case "defeat":
    case "catch": {
      const ground = huntingGround(world, quest, objective);
      const wanted = objective.speciesId;
      const tame =
        objective.kind === "catch"
          ? (speciesId: string) => wanted === null || speciesId === wanted
          : null;
      bot.hunt(ground, tame, done, MAX_HUNT_STEPS, () => stockLures(bot, world));
      return;
    }
    case "setBattle":
      fightSetBattle(bot, world, objective.setBattleId, done, script);
      return;
    case "gather":
      obtainByGathering(bot, world, objective.itemId);
      return;
    case "craft":
      craftOnce(bot, world, objective.itemId);
      return;
    case "deliver":
      obtain(bot, world, objective.itemId);
      return;
    case "show": {
      const shown = new Set(
        quest.objectives.flatMap((each) => (each.kind === "show" ? [each.speciesId] : [])),
      );
      const loan = tameFor(bot, world, objective.speciesId, shown);
      if (loan !== null) loans.push(loan);
      return;
    }
    case "team": {
      const anywhere = { kind: "catch", speciesId: null, mapId: null, count: 1 } as const;
      const ground = huntingGround(world, quest, anywhere);
      bot.hunt(
        ground,
        () => true,
        done,
        MAX_HUNT_STEPS,
        () => stockLures(bot, world),
      );
      return;
    }
    case "dig":
      digFor(bot, world, objective.speciesId);
      return;
    case "perform":
      perform(bot, world, objective);
      return;
  }
}

/** Walks into the place a tune is asked for and plays it on the instrument that knows it. */
function perform(bot: Bot, world: EvalWorld, objective: PerformObjective): void {
  const { catalog } = world;
  const instrument = Object.keys(bot.session.data.inventory).find((itemId) => {
    const { effect } = catalog.item(itemId);
    return effect.kind === "instrument" && effect.tuneId === objective.tuneId;
  });
  if (instrument === undefined) throw new Stuck(`Nothing to play ${objective.tuneId} on`);
  visit(bot, world, objective.mapId, objective.area);
  const played = bot.session.perform(instrument);
  if (!played.ok) throw new Stuck(`Could not play ${instrument}: ${played.error}`);
}

function visit(bot: Bot, world: EvalWorld, mapId: string, areaName: string): void {
  const map = world.maps.get(mapId);
  const area = map?.areas.find((candidate) => candidate.name === areaName);
  if (map === undefined || area === undefined) throw new Stuck(`No ${areaName} on ${mapId}`);
  const inside = (x: number, y: number) => areaAt(map, x, y) === area;
  const here = bot.place;
  if (here.mapId === mapId && inside(here.x, here.y)) {
    bot.goTo(
      edgeOf(mapId, area, (x, y) => !inside(x, y)),
      `step out of ${areaName}`,
    );
  }
  bot.goTo(edgeOf(mapId, area, inside), `visit ${areaName}`);
}

/** Tiles of an area, or just around it, to stand on. */
function edgeOf(mapId: string, area: Area, keep: (x: number, y: number) => boolean): Approach[] {
  const tiles: Approach[] = [];
  for (let y = area.y - 1; y <= area.y + area.height; y += 1) {
    for (let x = area.x - 1; x <= area.x + area.width; x += 1) {
      if (keep(x, y)) tiles.push({ mapId, x, y, facing: "down" });
    }
  }
  return tiles;
}

function fightSetBattle(
  bot: Bot,
  world: EvalWorld,
  setBattleId: string,
  done: () => boolean,
  script: QuestScript,
): void {
  const { catalog } = world;
  const setBattle = catalog.allSetBattles.find((candidate) => candidate.id === setBattleId);
  const mapId = world.setBattleMap(setBattleId);
  const placed = world.maps.get(mapId ?? "")?.setBattles.find((spot) => spot.id === setBattleId);
  if (setBattle === undefined || mapId === undefined || placed === undefined) {
    throw new Stuck(`Set battle ${setBattleId} is not on any map`);
  }
  const opponent = makeCreature(setBattle.speciesId, setBattle.level, catalog, "preview");
  for (let attempt = 0; attempt < MAX_SET_BATTLE_TRIES && !done(); attempt += 1) {
    bot.rest();
    bot.leadAgainst(opponent);
    bot.goTo(approachesAround(mapId, placed), `face ${setBattleId}`);
    bot.say(script.challenge(setBattleId));
    const started = bot.session.startSetBattle(setBattleId);
    if (!started.ok) throw new Stuck(`Set battle ${setBattleId} would not start: ${started.error}`);
    if (bot.settle(started.value, FIGHTER).outcome === "won") return;
    if (attempt === 0) recruitAgainst(bot, world, mapId, opponent);
    stockSalves(bot, world);
    const lead = bot.session.data.party[0];
    const target = Math.min(MAX_LEVEL, (lead?.level ?? 1) + LEVELS_PER_TRY);
    const ground = trainingGround(world, mapId, setBattle.level);
    const trained = () => (bot.session.data.party[0]?.level ?? 0) >= target;
    bot.hunt(ground, null, trained, MAX_HUNT_STEPS, () => undefined);
  }
  if (!done()) throw new Stuck(`Lost to ${setBattleId} ${MAX_SET_BATTLE_TRIES} times`);
}

/**
 * After a first loss, tames the creature living nearby that is best placed against the opponent, if
 * it is better placed than everyone in the team. Training alone cannot mend a bad type matchup.
 */
function recruitAgainst(bot: Bot, world: EvalWorld, mapId: string, opponent: Creature): void {
  const { catalog } = world;
  const table = world.tableOf(mapId);
  if (table === undefined) return;
  let bestScore = Math.max(
    ...bot.session.data.party.map((member) =>
      matchupScore(
        makeCreature(member.speciesId, member.level, catalog, "preview"),
        opponent,
        catalog,
      ),
    ),
  );
  let recruit: { readonly speciesId: string; readonly minLevel: number } | null = null;
  for (const slots of [table.slots, ...Object.values(table.habitats ?? {})]) {
    for (const { speciesId, minLevel } of slots) {
      if (shareOf(slots, speciesId) < MIN_RECRUIT_SHARE) continue;
      const candidate = makeCreature(speciesId, minLevel, catalog, "preview");
      const score = matchupScore(candidate, opponent, catalog);
      if (score <= bestScore) continue;
      bestScore = score;
      recruit = { speciesId, minLevel };
    }
  }
  if (recruit !== null) {
    tameFor(bot, world, recruit.speciesId, new Set(), {
      mapIds: [mapId],
      minLevel: recruit.minLevel,
    });
  }
}

function approachesAround(
  mapId: string,
  rect: { readonly x: number; readonly y: number; readonly width: number; readonly height: number },
): Approach[] {
  const tiles: Approach[] = [];
  for (let x = rect.x; x < rect.x + rect.width; x += 1) {
    tiles.push({ mapId, x, y: rect.y - 1, facing: "down" });
    tiles.push({ mapId, x, y: rect.y + rect.height, facing: "up" });
  }
  for (let y = rect.y; y < rect.y + rect.height; y += 1) {
    tiles.push({ mapId, x: rect.x - 1, y, facing: "right" });
    tiles.push({ mapId, x: rect.x + rect.width, y, facing: "left" });
  }
  return tiles;
}

/**
 * Tames a creature of the species from wherever it is met most often. With a full team it goes to
 * storage, and the bot brings it into the team at a shelter in place of its lowest member.
 */
function tameFor(
  bot: Bot,
  world: EvalWorld,
  speciesId: string,
  keep: ReadonlySet<string>,
  from: { readonly mapIds: Iterable<string>; readonly minLevel: number } = {
    mapIds: world.maps.keys(),
    minLevel: MIN_LEVEL,
  },
): Loan | null {
  let best: { mapId: string; area: string | null; share: number } | null = null;
  for (const mapId of from.mapIds) {
    const table = world.tableOf(mapId);
    const ground = table === undefined ? null : bestGroundFor(table, speciesId);
    if (table === undefined || ground === null || levelRange(table) === null) continue;
    const share = shareOf(ground.slots, speciesId);
    if (best === null || share > best.share) best = { mapId, area: ground.area, share };
  }
  if (best === null) throw new Stuck(`${speciesId} lives nowhere`);
  const isWanted = (creature: Creature) =>
    creature.speciesId === speciesId && creature.level >= from.minLevel;
  const inTeam = () => bot.session.data.party.some(isWanted);
  const held = () => inTeam() || bot.session.data.storage.some(isWanted);
  bot.hunt(
    best,
    (id) => id === speciesId,
    held,
    MAX_HUNT_STEPS,
    () => stockLures(bot, world),
  );
  if (inTeam()) return null;
  const { party, storage } = bot.session.data;
  if (party.length < MAX_PARTY_SIZE) throw new Stuck(`A tamed ${speciesId} went to storage`);
  const storageIndex = storage.findIndex(isWanted);
  const partyIndex = lowestMember(party, keep);
  const shown = storage[storageIndex];
  const stored = party[partyIndex];
  if (shown === undefined || stored === undefined) {
    throw new Stuck(`No room in the team for a ${speciesId} from storage`);
  }
  bot.swapAtShelter(stored.uid, shown.uid);
  return { shownUid: shown.uid, storedUid: stored.uid };
}

/** The team's lowest-level member other than the lead and the creatures the quest wants shown; -1 if none. */
function lowestMember(party: readonly Creature[], keep: ReadonlySet<string>): number {
  let lowest = -1;
  party.forEach((creature, index) => {
    if (index === 0 || keep.has(creature.speciesId)) return;
    if (lowest < 0 || creature.level < (party[lowest]?.level ?? Infinity)) lowest = index;
  });
  return lowest;
}

/** Puts back the team member a shown creature replaced, at the next shelter. */
function giveBack(bot: Bot, loan: Loan): void {
  bot.swapAtShelter(loan.shownUid, loan.storedUid);
}

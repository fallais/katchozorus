import type { GameRules } from "@/application/game/GameSession";
import type { SetBattle } from "@/domain/battle/setBattle";
import { effectiveness } from "@/domain/creature/creatureType";
import type { Shop } from "@/domain/item/shop";
import { createSeededRng } from "@/domain/shared/random";
import { levelRange } from "@/domain/world/encounter";
import { Navigator } from "./playthrough/navigation";
import type { QuestScript } from "./playthrough/playQuest";
import { playthrough, type PlaythroughResult } from "./playthrough/playthrough";
import { regionFacts, type RegionFacts } from "./regions";
import { levelForWinRate, setBattleCurve, type TeamSetup, type WinCurve } from "./setBattleOdds";
import { progressStory, questRoute, type Chain, type StoryStep } from "./story";
import { bestSalveBy, slotsReachableBy } from "./teams";
import type { TimeModel } from "./timeModel";
import { wildBattleStats, type WildBattleStats } from "./wildBattles";
import type { EvalWorld } from "./world";

/** Win rate a player is comfortable taking a set battle at, and trains up to otherwise. */
export const COMFORTABLE_WIN_RATE = 0.85;
export const EVEN_WIN_RATE = 0.5;
const TEAM_SIZE = 3;
const SALVES_CARRIED = 3;

export interface EvalSettings {
  readonly runs: number;
  readonly seed: number;
  /** Full playthroughs per starter and route. */
  readonly playthroughs: number;
}

export interface EvalInput {
  readonly world: EvalWorld;
  readonly chains: readonly Chain[];
  readonly starters: readonly string[];
  readonly shops: readonly Shop[];
  readonly rules: GameRules;
  readonly script: QuestScript;
  readonly time: TimeModel;
}

export interface CurveSummary {
  readonly label: string;
  readonly curve: WinCurve;
  readonly evenLevel: number | null;
  readonly comfortableLevel: number | null;
}

export interface SetBattleReport {
  readonly setBattle: SetBattle;
  readonly mapId: string | null;
  /** Species a player could have caught by then whose own types hit it super effectively. */
  readonly counters: number;
  /** The team of three first, then each starter alone. */
  readonly curves: readonly CurveSummary[];
}

export interface WildReport {
  readonly mapId: string;
  readonly name: string;
  readonly stats: WildBattleStats;
}

export interface EvalReport {
  readonly settings: EvalSettings;
  readonly regions: readonly RegionFacts[];
  readonly wild: readonly WildReport[];
  readonly setBattles: readonly SetBattleReport[];
  /** The story quests and what they require, without training for set battles. */
  readonly storyUntrained: readonly StoryStep[];
  /** The same, training up to a comfortable win before each set battle. */
  readonly storyTrained: readonly StoryStep[];
  /** Every quest, without training. */
  readonly everythingUntrained: readonly StoryStep[];
  /** Every quest, training up to a comfortable win before each set battle. */
  readonly everythingTrained: readonly StoryStep[];
  readonly playthroughs: readonly PlaythroughReport[];
}

export interface PlaythroughReport extends PlaythroughResult {
  readonly route: "story" | "all";
}

export const TEAM_LABEL = "Team of 3";

function summarize(label: string, curve: WinCurve): CurveSummary {
  return {
    label,
    curve,
    evenLevel: levelForWinRate(curve, EVEN_WIN_RATE),
    comfortableLevel: levelForWinRate(curve, COMFORTABLE_WIN_RATE),
  };
}

/** Average battle length at a level, using the nearest end of the curve outside its range. */
function turnsAt(curve: WinCurve, level: number): number {
  const first = curve[0];
  if (first === undefined) return 0;
  const point =
    curve.find((candidate) => candidate.level === level) ??
    (level < first.level ? first : (curve.at(-1) ?? first));
  return point.averageTurns;
}

function playthroughs(input: EvalInput, settings: EvalSettings): PlaythroughReport[] {
  const navigator = new Navigator(input.world.maps);
  const reports: PlaythroughReport[] = [];
  for (const route of ["story", "all"] as const) {
    const steps = questRoute(input.chains, route);
    for (let run = 0; run < settings.playthroughs; run += 1) {
      for (const starter of input.starters) {
        const result = playthrough({
          world: input.world,
          navigator,
          rules: input.rules,
          starter,
          seed: settings.seed + run,
          route: steps,
          script: input.script,
          time: input.time,
          shopKeepers: input.shops.map((shop) => shop.keeperId),
        });
        reports.push({ ...result, route });
      }
    }
  }
  return reports;
}

export function evaluate(input: EvalInput, settings: EvalSettings): EvalReport {
  const { world, starters } = input;
  const { catalog } = world;
  const rng = createSeededRng(settings.seed);
  const tables = [...world.maps.keys()].flatMap((mapId) => world.tableOf(mapId) ?? []);

  const wild = [...world.maps.values()].flatMap((map): WildReport[] => {
    const table = world.tableOf(map.id);
    const range = table === undefined ? null : levelRange(table);
    if (table === undefined || range === null) return [];
    const plan = {
      leads: starters,
      partners: TEAM_SIZE - 1,
      partnerPool: slotsReachableBy(tables, range.min),
    };
    const stats = wildBattleStats(table, plan, settings.runs, catalog, rng);
    return stats === null ? [] : [{ mapId: map.id, name: map.name, stats }];
  });

  const setBattles = catalog.allSetBattles.map((setBattle): SetBattleReport => {
    const pool = slotsReachableBy(tables, setBattle.level);
    const salve = bestSalveBy(input.shops, setBattle.level, catalog);
    const setups: TeamSetup[] = [
      {
        label: TEAM_LABEL,
        plan: { leads: starters, partners: TEAM_SIZE - 1, partnerPool: pool },
        bag: salve === null ? {} : { [salve]: SALVES_CARRIED },
      },
      ...starters.map((starter) => ({
        label: `${catalog.species(starter).name} alone`,
        plan: { leads: [starter], partners: 0, partnerPool: [] },
        bag: {},
      })),
    ];
    const targetTypes = catalog.species(setBattle.speciesId).types;
    const counters = new Set(
      pool
        .map((slot) => catalog.species(slot.speciesId))
        .filter((species) => species.types.some((type) => effectiveness(type, targetTypes) >= 2))
        .map((species) => species.id),
    ).size;
    return {
      setBattle,
      mapId: world.setBattleMap(setBattle.id) ?? null,
      counters,
      curves: setups.map((setup) =>
        summarize(setup.label, setBattleCurve(setBattle, setup, settings.runs, catalog, rng)),
      ),
    };
  });

  const teamCurve = (setBattle: SetBattle): CurveSummary => {
    const found = setBattles.find((entry) => entry.setBattle.id === setBattle.id)?.curves[0];
    if (found === undefined) throw new Error(`No odds for set battle ${setBattle.id}`);
    return found;
  };
  const wildTurns = new Map(wild.map((entry) => [entry.mapId, entry.stats.averageTurns]));
  const story = (scope: "story" | "all", train: boolean) =>
    progressStory({
      world,
      route: questRoute(input.chains, scope),
      starterLevel: input.rules.starterLevel,
      startingMoney: input.rules.startingMoney,
      dialogue: (questId) => [...input.script.offer(questId), ...input.script.complete(questId)],
      targetLevel: (setBattle) => (train ? teamCurve(setBattle).comfortableLevel : null),
      wildTurns: (mapId) => wildTurns.get(mapId) ?? 0,
      setBattleTurns: (setBattle, level) => turnsAt(teamCurve(setBattle).curve, level),
      time: input.time,
    });

  return {
    settings,
    regions: regionFacts(world),
    wild,
    setBattles,
    storyUntrained: story("story", false),
    storyTrained: story("story", true),
    everythingUntrained: story("all", false),
    everythingTrained: story("all", true),
    playthroughs: playthroughs(input, settings),
  };
}

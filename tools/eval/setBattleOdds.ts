import { startSetBattle } from "@/domain/battle/battle";
import type { SetBattle } from "@/domain/battle/setBattle";
import type { Catalog } from "@/domain/catalog";
import { MAX_LEVEL } from "@/domain/creature/stats";
import type { Rng } from "@/domain/shared/random";
import { FIGHTER, leadWith } from "./battlePolicy";
import { fight } from "./fight";
import { drawTeam, makeCreature, type TeamPlan } from "./teams";

/** Levels tried below and above the set battle creature's own. */
const LEVELS_BELOW = 10;
const LEVELS_ABOVE = 8;

export interface WinPoint {
  readonly level: number;
  readonly winRate: number;
  readonly averageTurns: number;
}

/** Win rates over a range of team levels, lowest level first. */
export type WinCurve = readonly WinPoint[];

export interface TeamSetup {
  readonly label: string;
  readonly plan: TeamPlan;
  /** Carried into the battle; the bot heals with them. */
  readonly bag: Readonly<Record<string, number>>;
}

export interface SetBattleOdds {
  readonly setBattle: SetBattle;
  readonly curves: readonly { readonly label: string; readonly curve: WinCurve }[];
}

/** The lowest level at which the team wins at least this often, or `null` if never within the curve. */
export function levelForWinRate(curve: WinCurve, rate: number): number | null {
  return curve.find((point) => point.winRate >= rate)?.level ?? null;
}

export function winRateAt(curve: WinCurve, level: number): number | null {
  const first = curve[0];
  const last = curve.at(-1);
  if (first === undefined || last === undefined) return null;
  if (level < first.level) return 0;
  if (level > last.level) return 1;
  return curve.find((point) => point.level === level)?.winRate ?? null;
}

/** Fights the set battle `runs` times at each level, drawing a fresh team every time. */
export function setBattleCurve(
  setBattle: SetBattle,
  setup: TeamSetup,
  runs: number,
  catalog: Catalog,
  rng: Rng,
): WinCurve {
  const points: WinPoint[] = [];
  const lowest = Math.max(1, setBattle.level - LEVELS_BELOW);
  const highest = Math.min(MAX_LEVEL, setBattle.level + LEVELS_ABOVE);
  for (let level = lowest; level <= highest; level += 1) {
    let wins = 0;
    let turns = 0;
    for (let run = 0; run < runs; run += 1) {
      const wild = makeCreature(setBattle.speciesId, setBattle.level, catalog, "set");
      const party = leadWith(drawTeam(setup.plan, level, catalog, rng), wild, catalog);
      const start = startSetBattle(
        { trainerId: "eval-player", party, inventory: setup.bag, wild },
        setBattle.id,
      );
      const result = fight(start, catalog, rng, FIGHTER);
      if (result.outcome === "won") wins += 1;
      turns += result.turns;
    }
    points.push({ level, winRate: wins / runs, averageTurns: turns / runs });
  }
  return points;
}

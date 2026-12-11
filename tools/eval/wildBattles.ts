import { startWildBattle } from "@/domain/battle/battle";
import type { Catalog } from "@/domain/catalog";
import { statsOf, type Creature } from "@/domain/creature/creature";
import type { Rng } from "@/domain/shared/random";
import { allSlots, levelRange, type EncounterTable } from "@/domain/world/encounter";
import { FIGHTER, leadWith } from "./battlePolicy";
import { fight } from "./fight";
import { drawTeam, drawWild, type TeamPlan } from "./teams";

/** A team below this share of its total HP goes back to rest. */
export const REST_BELOW = 1 / 3;
/** Stops a streak against wildlife too weak to ever wear the team down. */
const MAX_STREAK = 50;

export interface WildBattleStats {
  /** The level the team is set at: the lowest level the wildlife here comes at. */
  readonly teamLevel: number;
  readonly winRate: number;
  readonly averageTurns: number;
  /** Share of the team's total HP lost per battle, on average. */
  readonly hpLostPerBattle: number;
  /** Battles fought before the team has to go back and rest, on average. */
  readonly battlesPerRest: number;
}

const teamHp = (team: readonly Creature[]): number =>
  team.reduce((sum, creature) => sum + creature.hp, 0);

const teamMaxHp = (team: readonly Creature[], catalog: Catalog): number =>
  team.reduce(
    (sum, creature) => sum + statsOf(creature, catalog.species(creature.speciesId)).hp,
    0,
  );

/** Stamina only lasts a battle: it refills afterwards, HP does not. */
const restedStamina = (creature: Creature, catalog: Catalog): Creature => ({
  ...creature,
  stamina: statsOf(creature, catalog.species(creature.speciesId)).stamina,
});

/**
 * Sends a team at the table's lowest level out with no items, battle after battle, until it has to
 * rest; repeats this `runs` times.
 */
export function wildBattleStats(
  table: EncounterTable,
  plan: TeamPlan,
  runs: number,
  catalog: Catalog,
  rng: Rng,
): WildBattleStats | null {
  const range = levelRange(table);
  if (range === null) return null;
  const slots = allSlots(table);
  let battles = 0;
  let wins = 0;
  let turns = 0;
  let hpLost = 0;
  for (let run = 0; run < runs; run += 1) {
    let team = drawTeam(plan, range.min, catalog, rng);
    const maxHp = teamMaxHp(team, catalog);
    for (let streak = 0; streak < MAX_STREAK; streak += 1) {
      const wild = drawWild(slots, catalog, rng, `wild-${streak}`);
      const party = leadWith(team, wild, catalog);
      const before = teamHp(party);
      const result = fight(
        startWildBattle({ trainerId: "eval-player", party, inventory: {}, wild }),
        catalog,
        rng,
        FIGHTER,
      );
      team = result.state.party.map((creature) => restedStamina(creature, catalog));
      battles += 1;
      turns += result.turns;
      hpLost += (before - teamHp(team)) / maxHp;
      if (result.outcome === "won") wins += 1;
      if (result.outcome === "lost" || teamHp(team) < maxHp * REST_BELOW) break;
    }
  }
  return {
    teamLevel: range.min,
    winRate: wins / battles,
    averageTurns: turns / battles,
    hpLostPerBattle: hpLost / battles,
    battlesPerRest: battles / runs,
  };
}

import { pickWeighted, randomInt, chance, type Rng } from "../shared/random";

export interface EncounterSlot {
  readonly speciesId: string;
  readonly minLevel: number;
  readonly maxLevel: number;
  readonly weight: number;
}

export interface EncounterTable {
  /** Probability of an encounter per step taken in encounter terrain. */
  readonly rate: number;
  readonly slots: readonly EncounterSlot[];
}

export interface WildEncounter {
  readonly speciesId: string;
  readonly level: number;
}

/** The lowest and highest level a wild creature can have here, or `null` if nothing lives here. */
export function levelRange(
  table: EncounterTable,
): { readonly min: number; readonly max: number } | null {
  if (table.slots.length === 0) return null;
  return {
    min: Math.min(...table.slots.map((slot) => slot.minLevel)),
    max: Math.max(...table.slots.map((slot) => slot.maxLevel)),
  };
}

export function rollEncounter(table: EncounterTable, rng: Rng): WildEncounter | null {
  if (table.slots.length === 0 || !chance(rng, table.rate)) return null;
  const slot = pickWeighted(rng, table.slots);
  return { speciesId: slot.speciesId, level: randomInt(rng, slot.minLevel, slot.maxLevel) };
}

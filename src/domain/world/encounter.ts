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
  /** Who lives in the map's grass outside its habitats. */
  readonly slots: readonly EncounterSlot[];
  /** Named areas of the map with wildlife of their own, such as a lake shore. */
  readonly habitats?: Readonly<Record<string, readonly EncounterSlot[]>>;
}

/** Every creature the table can turn up, wherever it lives on the map. */
export function allSlots(table: EncounterTable): readonly EncounterSlot[] {
  return [...table.slots, ...Object.values(table.habitats ?? {}).flat()];
}

/** Who lives in the grass of an area, `null` meaning outside every named area. */
export function slotsIn(table: EncounterTable, area: string | null): readonly EncounterSlot[] {
  const habitat = area === null ? undefined : table.habitats?.[area];
  return habitat ?? table.slots;
}

export interface WildEncounter {
  readonly speciesId: string;
  readonly level: number;
}

/** The lowest and highest level a wild creature can have here, or `null` if nothing lives here. */
export function levelRange(
  table: EncounterTable,
): { readonly min: number; readonly max: number } | null {
  const slots = allSlots(table);
  if (slots.length === 0) return null;
  return {
    min: Math.min(...slots.map((slot) => slot.minLevel)),
    max: Math.max(...slots.map((slot) => slot.maxLevel)),
  };
}

export function rollEncounter(
  table: EncounterTable,
  area: string | null,
  rng: Rng,
): WildEncounter | null {
  const slots = slotsIn(table, area);
  if (slots.length === 0 || !chance(rng, table.rate)) return null;
  const slot = pickWeighted(rng, slots);
  return { speciesId: slot.speciesId, level: randomInt(rng, slot.minLevel, slot.maxLevel) };
}

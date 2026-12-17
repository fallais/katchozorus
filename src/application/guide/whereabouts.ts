import type { SetBattle } from "@/domain/battle/setBattle";
import type { GatherNode } from "@/domain/profession/gathering";
import type { EncounterSlot, EncounterTable } from "@/domain/world/encounter";

/** Where a species turns up on one map: in its open grass (`area` null) or in a named habitat. */
export interface Sighting {
  readonly mapId: string;
  readonly area: string | null;
  readonly minLevel: number;
  readonly maxLevel: number;
  /** Its share of the creatures met there, from 0 to 1. */
  readonly share: number;
}

export interface DigFind {
  readonly nodeId: string;
  /** Its share of what a dig there turns up, from 0 to 1. */
  readonly share: number;
}

export interface Whereabouts {
  readonly wild: readonly Sighting[];
  readonly setBattles: readonly SetBattle[];
  readonly digs: readonly DigFind[];
}

export interface WhereaboutsSources {
  /** Encounter tables by the map they belong to. */
  readonly tables: Readonly<Record<string, EncounterTable>>;
  readonly setBattles: readonly SetBattle[];
  readonly gatherNodes: readonly GatherNode[];
}

/** A table's open grass first, then each of its habitats. */
const areasOf = (
  table: EncounterTable,
): readonly (readonly [string | null, readonly EncounterSlot[]])[] => [
  [null, table.slots],
  ...Object.entries(table.habitats ?? {}),
];

const totalWeight = (slots: readonly { readonly weight: number }[]): number =>
  slots.reduce((sum, slot) => sum + slot.weight, 0);

/** Every way the player can meet a species: in the wild, in a set battle, or dug out of the rock. */
export function whereaboutsOf(sources: WhereaboutsSources, speciesId: string): Whereabouts {
  const wild: Sighting[] = [];
  for (const [mapId, table] of Object.entries(sources.tables)) {
    for (const [area, slots] of areasOf(table)) {
      const own = slots.filter((slot) => slot.speciesId === speciesId);
      const total = totalWeight(slots);
      if (own.length === 0 || total === 0) continue;
      wild.push({
        mapId,
        area,
        minLevel: Math.min(...own.map((slot) => slot.minLevel)),
        maxLevel: Math.max(...own.map((slot) => slot.maxLevel)),
        share: totalWeight(own) / total,
      });
    }
  }
  const digs: DigFind[] = [];
  for (const node of sources.gatherNodes) {
    const total = totalWeight(node.finds);
    const own = node.finds.filter((find) => find.speciesId === speciesId);
    if (own.length > 0 && total > 0)
      digs.push({ nodeId: node.id, share: totalWeight(own) / total });
  }
  return {
    wild,
    setBattles: sources.setBattles.filter((battle) => battle.speciesId === speciesId),
    digs,
  };
}

/** A species living on a map, over all the areas it lives in there. */
export interface Resident {
  readonly speciesId: string;
  readonly minLevel: number;
  readonly maxLevel: number;
  /** The areas it lives in, `null` being the open grass, in the table's order. */
  readonly areas: readonly (string | null)[];
}

/** Who lives on a map, in the order the table first lists them. */
export function residentsOf(table: EncounterTable): readonly Resident[] {
  const residents = new Map<
    string,
    { minLevel: number; maxLevel: number; areas: (string | null)[] }
  >();
  for (const [area, slots] of areasOf(table)) {
    for (const slot of slots) {
      const known = residents.get(slot.speciesId);
      if (known === undefined) {
        residents.set(slot.speciesId, {
          minLevel: slot.minLevel,
          maxLevel: slot.maxLevel,
          areas: [area],
        });
        continue;
      }
      known.minLevel = Math.min(known.minLevel, slot.minLevel);
      known.maxLevel = Math.max(known.maxLevel, slot.maxLevel);
      if (!known.areas.includes(area)) known.areas.push(area);
    }
  }
  return [...residents].map(([speciesId, resident]) => ({ speciesId, ...resident }));
}

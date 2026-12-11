import type { Catalog } from "@/domain/catalog";
import { xpForLevel } from "@/domain/creature/experience";
import { allSlots, levelRange } from "@/domain/world/encounter";
import { averageXp, expectedLures } from "./wildlife";
import type { EvalWorld } from "./world";

export interface RegionFacts {
  readonly mapId: string;
  readonly name: string;
  readonly minLevel: number;
  readonly maxLevel: number;
  readonly encounterRate: number;
  readonly speciesCount: number;
  readonly xpPerBattle: number;
  /** Battles a creature at the region's lowest level needs to gain one level. */
  readonly battlesPerLevel: number;
  readonly hardestCatch: { readonly speciesId: string; readonly lures: number };
}

/** What each map's wildlife offers, lowest levels first. */
export function regionFacts(world: EvalWorld): readonly RegionFacts[] {
  const facts: RegionFacts[] = [];
  for (const map of world.maps.values()) {
    const table = world.tableOf(map.id);
    const range = table === undefined ? null : levelRange(table);
    if (table === undefined || range === null) continue;
    const slots = allSlots(table);
    const xpPerBattle = averageXp(slots, world.catalog, range.min);
    facts.push({
      mapId: map.id,
      name: map.name,
      minLevel: range.min,
      maxLevel: range.max,
      encounterRate: table.rate,
      speciesCount: new Set(slots.map((slot) => slot.speciesId)).size,
      xpPerBattle,
      battlesPerLevel: (xpForLevel(range.min + 1) - xpForLevel(range.min)) / xpPerBattle,
      hardestCatch: hardestCatch(
        slots.map((slot) => slot.speciesId),
        world.catalog,
      ),
    });
  }
  return facts.sort((a, b) => a.minLevel - b.minLevel || a.maxLevel - b.maxLevel);
}

function hardestCatch(
  speciesIds: readonly string[],
  catalog: Catalog,
): { readonly speciesId: string; readonly lures: number } {
  let hardest = { speciesId: "", lures: 0 };
  for (const speciesId of speciesIds) {
    const lures = expectedLures(catalog.species(speciesId).catchRate);
    if (lures > hardest.lures) hardest = { speciesId, lures };
  }
  return hardest;
}

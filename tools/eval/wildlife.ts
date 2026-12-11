import { catchProbability } from "@/domain/battle/catching";
import type { Catalog } from "@/domain/catalog";
import { xpReward } from "@/domain/creature/experience";
import type { EncounterSlot, EncounterTable } from "@/domain/world/encounter";

/** The HP share a player wears a creature down to before throwing lures. */
export const TAMING_HP_SHARE = 1 / 4;

const totalWeight = (slots: readonly EncounterSlot[]): number =>
  slots.reduce((sum, slot) => sum + slot.weight, 0);

/** Average experience for beating one creature drawn from these slots. */
export function averageXp(slots: readonly EncounterSlot[], catalog: Catalog): number {
  const total = totalWeight(slots);
  if (total === 0) return 0;
  let sum = 0;
  for (const slot of slots) {
    const species = catalog.species(slot.speciesId);
    let levels = 0;
    for (let level = slot.minLevel; level <= slot.maxLevel; level += 1) {
      levels += xpReward(species, level);
    }
    sum += (slot.weight * levels) / (slot.maxLevel - slot.minLevel + 1);
  }
  return sum / total;
}

/** Share of the encounters in these slots that are of the species. */
export function shareOf(slots: readonly EncounterSlot[], speciesId: string): number {
  const total = totalWeight(slots);
  if (total === 0) return 0;
  const matching = slots
    .filter((slot) => slot.speciesId === speciesId)
    .reduce((sum, slot) => sum + slot.weight, 0);
  return matching / total;
}

/** The part of a table, its open grass or one habitat, where a species is met most often. */
export function bestGroundFor(
  table: EncounterTable,
  speciesId: string,
): readonly EncounterSlot[] | null {
  const grounds = [table.slots, ...Object.values(table.habitats ?? {})];
  let best: readonly EncounterSlot[] | null = null;
  let bestShare = 0;
  for (const ground of grounds) {
    const share = shareOf(ground, speciesId);
    if (share > bestShare) {
      best = ground;
      bestShare = share;
    }
  }
  return best;
}

/** Standard lures a player should expect to throw, wearing the creature down first. */
export function expectedLures(catchRate: number): number {
  const probability = catchProbability({
    catchRate,
    hp: TAMING_HP_SHARE,
    maxHp: 1,
    lureBonus: 1,
  });
  return probability > 0 ? 1 / probability : Number.POSITIVE_INFINITY;
}

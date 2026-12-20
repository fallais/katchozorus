import { catchProbability } from "@/domain/battle/catching";
import { battlePrize } from "@/domain/battle/prize";
import type { Catalog } from "@/domain/catalog";
import { scaledXp, xpReward } from "@/domain/creature/experience";
import type { EncounterSlot, EncounterTable } from "@/domain/world/encounter";

/** The HP share a player wears a creature down to before throwing lures. */
export const TAMING_HP_SHARE = 1 / 4;

const totalWeight = (slots: readonly EncounterSlot[]): number =>
  slots.reduce((sum, slot) => sum + slot.weight, 0);

/** Average experience a creature of `earnerLevel` gets for beating one drawn from these slots. */
export function averageXp(
  slots: readonly EncounterSlot[],
  catalog: Catalog,
  earnerLevel: number,
): number {
  const total = totalWeight(slots);
  if (total === 0) return 0;
  let sum = 0;
  for (const slot of slots) {
    const species = catalog.species(slot.speciesId);
    let levels = 0;
    for (let level = slot.minLevel; level <= slot.maxLevel; level += 1) {
      levels += scaledXp(xpReward(species, level), level, earnerLevel);
    }
    sum += (slot.weight * levels) / (slot.maxLevel - slot.minLevel + 1);
  }
  return sum / total;
}

/** Average money beating a creature drawn from these slots pays. */
export function averagePrize(slots: readonly EncounterSlot[]): number {
  const total = totalWeight(slots);
  if (total === 0) return 0;
  let sum = 0;
  for (const slot of slots) {
    let levels = 0;
    for (let level = slot.minLevel; level <= slot.maxLevel; level += 1) {
      levels += battlePrize(level);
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

/** A part of a map's wildlife: its open grass (`area` is `null`) or one named habitat. */
export interface Ground {
  readonly area: string | null;
  readonly slots: readonly EncounterSlot[];
}

/** The part of a table where a species is met most often, or `null` if it lives nowhere in it. */
export function bestGroundFor(table: EncounterTable, speciesId: string): Ground | null {
  const grounds: Ground[] = [
    { area: null, slots: table.slots },
    ...Object.entries(table.habitats ?? {}).map(([area, slots]) => ({ area, slots })),
  ];
  let best: Ground | null = null;
  let bestShare = 0;
  for (const ground of grounds) {
    const share = shareOf(ground.slots, speciesId);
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

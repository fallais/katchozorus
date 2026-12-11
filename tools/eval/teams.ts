import type { Catalog } from "@/domain/catalog";
import { createCreature, type Creature } from "@/domain/creature/creature";
import { isCompleted } from "@/domain/quest/quest";
import type { Shop } from "@/domain/item/shop";
import { pickWeighted, randomInt, type Rng } from "@/domain/shared/random";
import {
  allSlots,
  levelRange,
  type EncounterSlot,
  type EncounterTable,
} from "@/domain/world/encounter";

const PLAYER_ID = "eval-player";

/** Every wild slot a player could have met by the time their creatures reach this level. */
export function slotsReachableBy(
  tables: readonly EncounterTable[],
  level: number,
): readonly EncounterSlot[] {
  return tables.flatMap((table) => {
    const range = levelRange(table);
    return range !== null && range.min <= level ? allSlots(table) : [];
  });
}

export function makeCreature(
  speciesId: string,
  level: number,
  catalog: Catalog,
  uid: string,
): Creature {
  return createCreature({
    uid,
    species: catalog.species(speciesId),
    level,
    originalTrainerId: PLAYER_ID,
  });
}

export interface TeamPlan {
  /** One of them leads, drawn at random for each battle. */
  readonly leads: readonly string[];
  /** Slots to draw partners from, weighted by how often they turn up in the wild. */
  readonly partnerPool: readonly EncounterSlot[];
  readonly partners: number;
}

/** A team of the lead and wild-caught partners, all at the same level. */
export function drawTeam(plan: TeamPlan, level: number, catalog: Catalog, rng: Rng): Creature[] {
  if (plan.leads.length === 0) throw new Error("A team needs someone to lead it");
  const lead = plan.leads[randomInt(rng, 0, plan.leads.length - 1)] ?? "";
  const team = [makeCreature(lead, level, catalog, "lead")];
  if (plan.partnerPool.length === 0) return team;
  for (let i = 0; i < plan.partners; i += 1) {
    const slot = pickWeighted(rng, plan.partnerPool);
    team.push(makeCreature(slot.speciesId, level, catalog, `partner-${i}`));
  }
  return team;
}

/** A wild creature as the table would roll it, ignoring the per-step encounter chance. */
export function drawWild(
  slots: readonly EncounterSlot[],
  catalog: Catalog,
  rng: Rng,
  uid: string,
): Creature {
  const slot = pickWeighted(rng, slots);
  return makeCreature(slot.speciesId, randomInt(rng, slot.minLevel, slot.maxLevel), catalog, uid);
}

/**
 * The strongest HP-restoring item a trader sells once every quest up to this guidance level is
 * done, or `null` if none is sold by then.
 */
export function bestSalveBy(
  shops: readonly Shop[],
  level: number,
  catalog: Catalog,
): string | null {
  const done = Object.fromEntries(
    catalog.allQuests
      .filter((quest) => quest.level <= level)
      .map((quest) => [quest.id, { state: "completed" as const }]),
  );
  let best: string | null = null;
  let bestAmount = 0;
  for (const shelf of shops.flatMap((shop) => shop.stock)) {
    if (shelf.afterQuest !== null && !isCompleted(done, shelf.afterQuest)) continue;
    const { effect } = catalog.item(shelf.itemId);
    if (effect.kind === "restoreHp" && effect.amount > bestAmount) {
      best = shelf.itemId;
      bestAmount = effect.amount;
    }
  }
  return best;
}

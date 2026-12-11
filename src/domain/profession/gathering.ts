import { addItems, roomFor } from "../item/inventory";
import type { SaveData } from "../save/saveData";
import { recordFossil } from "../save/fossils";
import { chance, pickWeighted, randomInt, type Rng } from "../shared/random";
import { err, ok, type Result } from "../shared/result";
import { gainProfessionXp, professionLevel, workXp, type ProfessionId } from "./profession";

/** A kind of place to gather from, such as a fern patch or a flint nodule. */
export interface GatherNode {
  readonly id: string;
  readonly profession: ProfessionId;
  /** The profession level needed to gather here. */
  readonly level: number;
  readonly xp: number;
  /** Playtime before a spot of this kind can be gathered again. */
  readonly regrowMs: number;
  readonly yield: { readonly itemId: string; readonly min: number; readonly max: number };
  /** Sometimes found alongside the main yield. */
  readonly bonus: { readonly itemId: string; readonly chance: number } | null;
  /** For dig sites: the creatures whose fossils the rock holds, one of which each dig turns up. */
  readonly finds: readonly FossilFind[];
}

export interface FossilFind {
  readonly speciesId: string;
  readonly weight: number;
}

/** When each spot was last gathered, in playtime milliseconds, keyed by `spotKey`. */
export type GatheredSpots = Readonly<Record<string, number>>;

/** Identifies one spot in the world; spot ids are only unique within their map. */
export const spotKey = (mapId: string, spotId: string): string => `${mapId}/${spotId}`;

export function isSpotReady(
  gathered: GatheredSpots,
  key: string,
  node: GatherNode,
  playtimeMs: number,
): boolean {
  const last = gathered[key];
  return last === undefined || playtimeMs - last >= node.regrowMs;
}

export type GatherError = "regrowing" | "skillTooLow" | "bagFull";

export interface Gathered {
  readonly data: SaveData;
  /** What went into the bag, by item id. */
  readonly items: Readonly<Record<string, number>>;
  readonly xp: number;
  readonly levelBefore: number;
  readonly levelAfter: number;
  /** The profession has reached a cap that only a master can lift. */
  readonly needsMaster: boolean;
  /** The creature a dig turned up kept in stone, if the spot is a dig site. */
  readonly fossil: { readonly speciesId: string; readonly isNew: boolean } | null;
}

/**
 * Takes what a spot offers and leaves it to regrow. Nothing happens when the main yield has no room
 * in the bag, so a full stack never wastes a spot.
 */
export function gather(
  data: SaveData,
  key: string,
  node: GatherNode,
  playtimeMs: number,
  rng: Rng,
): Result<Gathered, GatherError> {
  if (!isSpotReady(data.gathered, key, node, playtimeMs)) return err("regrowing");
  const skill = professionLevel(data.professions[node.profession]);
  if (skill < node.level) return err("skillTooLow");
  if (roomFor(data.inventory, node.yield.itemId) === 0) return err("bagFull");

  let inventory = data.inventory;
  const items: Record<string, number> = {};
  const take = (itemId: string, amount: number) => {
    const added = addItems(inventory, itemId, amount);
    inventory = added.inventory;
    if (added.added > 0) items[itemId] = (items[itemId] ?? 0) + added.added;
  };
  take(node.yield.itemId, randomInt(rng, node.yield.min, node.yield.max));
  if (node.bonus !== null && chance(rng, node.bonus.chance)) take(node.bonus.itemId, 1);
  const found = node.finds.length === 0 ? null : pickWeighted(rng, node.finds).speciesId;
  const dex = found === null ? data.dex : recordFossil(data.dex, found);

  const growth = gainProfessionXp(
    data.professions,
    data.professionCaps,
    node.profession,
    workXp(node.xp, node.level, skill),
  );
  return ok({
    data: {
      ...data,
      inventory,
      dex,
      professions: growth.professions,
      gathered: { ...data.gathered, [key]: playtimeMs },
    },
    items,
    xp: growth.xp,
    levelBefore: growth.levelBefore,
    levelAfter: growth.levelAfter,
    needsMaster: growth.needsMaster,
    fossil: found === null ? null : { speciesId: found, isNew: dex !== data.dex },
  });
}

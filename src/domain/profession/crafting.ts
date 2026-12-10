import { addItems, countOf, removeItems, roomFor, type Inventory } from "../item/inventory";
import type { SaveData } from "../save/saveData";
import { err, ok, type Result } from "../shared/result";
import { gainProfessionXp, professionLevel, workXp, type ProfessionId } from "./profession";

/** Turns gathered materials into something useful. */
export interface Recipe {
  readonly id: string;
  readonly profession: ProfessionId;
  /** The profession level needed to make it. */
  readonly level: number;
  readonly xp: number;
  /** Item ids and how many of each one make uses up. */
  readonly ingredients: Readonly<Record<string, number>>;
  readonly output: { readonly itemId: string; readonly count: number };
}

export type CraftError = "skillTooLow" | "missingIngredients" | "bagFull";

export interface Crafted {
  readonly data: SaveData;
  readonly xp: number;
  readonly levelBefore: number;
  readonly levelAfter: number;
  /** The profession has reached a cap that only a master can lift. */
  readonly needsMaster: boolean;
}

/** How many times the bag's contents allow the recipe to be made. */
export function timesCraftable(inventory: Inventory, recipe: Recipe): number {
  let times = Infinity;
  for (const [itemId, needed] of Object.entries(recipe.ingredients)) {
    times = Math.min(times, Math.floor(countOf(inventory, itemId) / needed));
  }
  return Number.isFinite(times) ? times : 0;
}

/** Why the recipe cannot be made right now, or `null` when it can. */
export function craftError(data: SaveData, recipe: Recipe): CraftError | null {
  if (professionLevel(data.professions[recipe.profession]) < recipe.level) return "skillTooLow";
  if (timesCraftable(data.inventory, recipe) < 1) return "missingIngredients";
  // Ingredients leave the bag first, which can free the stack the result goes into.
  const spent = spend(data.inventory, recipe);
  if (roomFor(spent, recipe.output.itemId) < recipe.output.count) return "bagFull";
  return null;
}

/** Makes the recipe once. */
export function craft(data: SaveData, recipe: Recipe): Result<Crafted, CraftError> {
  const error = craftError(data, recipe);
  if (error !== null) return err(error);
  const inventory = addItems(
    spend(data.inventory, recipe),
    recipe.output.itemId,
    recipe.output.count,
  ).inventory;
  const skill = professionLevel(data.professions[recipe.profession]);
  const growth = gainProfessionXp(
    data.professions,
    data.professionCaps,
    recipe.profession,
    workXp(recipe.xp, recipe.level, skill),
  );
  return ok({
    data: { ...data, inventory, professions: growth.professions },
    xp: growth.xp,
    levelBefore: growth.levelBefore,
    levelAfter: growth.levelAfter,
    needsMaster: growth.needsMaster,
  });
}

function spend(inventory: Inventory, recipe: Recipe): Inventory {
  let next = inventory;
  for (const [itemId, needed] of Object.entries(recipe.ingredients)) {
    next = removeItems(next, itemId, needed);
  }
  return next;
}

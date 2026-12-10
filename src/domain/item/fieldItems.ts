import type { Catalog } from "../catalog";
import type { SaveData } from "../save/saveData";
import { err, ok, type Result } from "../shared/result";
import { consumeItem, countOf } from "./inventory";
import { isTending } from "./item";
import { applyRestore } from "./restore";

export type FieldItemError =
  "notOwned" | "notUsableHere" | "invalidTarget" | "collapsed" | "noEffect";

export interface FieldItemUse {
  readonly data: SaveData;
  readonly amount: number;
}

/**
 * Uses an item from the bag outside of battle. Lures only make sense against a wild creature, and
 * materials only in recipes.
 */
export function applyFieldItem(
  data: SaveData,
  itemId: string,
  partyIndex: number,
  catalog: Catalog,
): Result<FieldItemUse, FieldItemError> {
  if (countOf(data.inventory, itemId) <= 0) return err("notOwned");
  const { effect } = catalog.item(itemId);
  if (!isTending(effect)) return err("notUsableHere");
  const target = data.party[partyIndex];
  if (target === undefined) return err("invalidTarget");

  const restored = applyRestore(target, catalog.species(target.speciesId), effect);
  if (!restored.ok) return restored;
  return ok({
    data: {
      ...data,
      inventory: consumeItem(data.inventory, itemId),
      party: data.party.map((creature, i) =>
        i === partyIndex ? restored.value.creature : creature,
      ),
    },
    amount: restored.value.amount,
  });
}

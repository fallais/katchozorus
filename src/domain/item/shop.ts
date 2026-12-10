import type { SaveData } from "../save/saveData";
import { err, ok, type Result } from "../shared/result";
import { addItems, roomFor } from "./inventory";
import type { Item } from "./item";

/** What a trader sells, at each item's price. Traders only sell: they never buy. */
export interface Shop {
  /** The character who keeps the shop. */
  readonly keeperId: string;
  /** Item ids, in the order they are shown. */
  readonly stock: readonly string[];
}

export type BuyError = "notInStock" | "cannotAfford" | "bagFull";

export interface Purchase {
  readonly data: SaveData;
  readonly cost: number;
}

/** The most of an item the player can buy now: limited by their purse and by room in the bag. */
export function mostAffordable(data: SaveData, item: Item): number {
  const room = roomFor(data.inventory, item.id);
  return item.price === 0 ? room : Math.min(room, Math.floor(data.money / item.price));
}

export function buy(
  data: SaveData,
  shop: Shop,
  item: Item,
  count: number,
): Result<Purchase, BuyError> {
  if (!Number.isInteger(count) || count < 1) throw new RangeError(`Invalid count: ${count}`);
  if (!shop.stock.includes(item.id)) return err("notInStock");
  const cost = item.price * count;
  if (cost > data.money) return err("cannotAfford");
  if (roomFor(data.inventory, item.id) < count) return err("bagFull");
  return ok({
    data: {
      ...data,
      money: data.money - cost,
      inventory: addItems(data.inventory, item.id, count).inventory,
    },
    cost,
  });
}

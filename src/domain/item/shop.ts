import { isCompleted, type QuestLog } from "../quest/quest";
import type { SaveData } from "../save/saveData";
import { err, ok, type Result } from "../shared/result";
import { addItems, roomFor } from "./inventory";
import type { Item } from "./item";

/** An item a trader can sell, once the camp trusts the player enough. */
export interface ShopShelf {
  readonly itemId: string;
  /** The quest whose completion puts it on sale; `null` if it is sold from the start. */
  readonly afterQuest: string | null;
}

/** What a trader sells, at each item's price. Traders only sell: they never buy. */
export interface Shop {
  /** The character who keeps the shop. */
  readonly keeperId: string;
  /** In the order they are shown. */
  readonly stock: readonly ShopShelf[];
}

/** A trader's goods as the player finds them now. */
export interface ShopFront {
  readonly keeperId: string;
  /** Item ids on sale, in the order they are shown. */
  readonly wares: readonly string[];
}

export function shopFront(shop: Shop, quests: QuestLog): ShopFront {
  return {
    keeperId: shop.keeperId,
    wares: shop.stock
      .filter((shelf) => shelf.afterQuest === null || isCompleted(quests, shelf.afterQuest))
      .map((shelf) => shelf.itemId),
  };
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
  if (!shopFront(shop, data.quests).wares.includes(item.id)) return err("notInStock");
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

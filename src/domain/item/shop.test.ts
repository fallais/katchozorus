import { describe, expect, it } from "vitest";
import { makeSave } from "../testing/fixtures";
import { MAX_ITEM_STACK, type Item } from "./item";
import { buy, mostAffordable, shopFront, type Shop } from "./shop";

const salve: Item = { id: "salve", price: 30, effect: { kind: "restoreHp", amount: 20 } };
const gift: Item = { id: "gift", price: 0, effect: { kind: "material" } };
const lure: Item = { id: "lure", price: 50, effect: { kind: "lure", bonus: 1 } };
const shop: Shop = {
  keeperId: "trader",
  stock: [
    { itemId: "salve", afterQuest: null },
    { itemId: "gift", afterQuest: null },
    { itemId: "lure", afterQuest: "trust" },
  ],
};

describe("shopFront", () => {
  it("puts an item on sale once the quest that earns the camp's trust is completed", () => {
    expect(shopFront(shop, {}).wares).toEqual(["salve", "gift"]);
    expect(shopFront(shop, { trust: { state: "active", progress: [] } }).wares).toEqual([
      "salve",
      "gift",
    ]);
    expect(shopFront(shop, { trust: { state: "completed" } }).wares).toEqual([
      "salve",
      "gift",
      "lure",
    ]);
  });
});

describe("mostAffordable", () => {
  it("is limited by the purse", () => {
    expect(mostAffordable(makeSave({ money: 100 }), salve)).toBe(3);
    expect(mostAffordable(makeSave({ money: 29 }), salve)).toBe(0);
  });

  it("is limited by room in the bag, even for free items", () => {
    const full = makeSave({ money: 10_000, inventory: { salve: MAX_ITEM_STACK - 2 } });
    expect(mostAffordable(full, salve)).toBe(2);
    expect(mostAffordable(makeSave({ money: 0 }), gift)).toBe(MAX_ITEM_STACK);
  });
});

describe("buy", () => {
  it("takes the price from the purse and puts the items in the bag", () => {
    const bought = buy(makeSave({ money: 100, inventory: { salve: 1 } }), shop, salve, 3);
    expect(bought.ok).toBe(true);
    if (!bought.ok) return;
    expect(bought.value.cost).toBe(90);
    expect(bought.value.data.money).toBe(10);
    expect(bought.value.data.inventory).toEqual({ salve: 4 });
  });

  it("refuses what the shop does not sell, what the player cannot pay for, and what will not fit", () => {
    const trusted = makeSave({ money: 1000, quests: { trust: { state: "completed" } } });
    expect(buy(trusted, shop, lure, 1).ok).toBe(true);
    expect(buy(makeSave({ money: 1000 }), shop, lure, 1)).toEqual({
      ok: false,
      error: "notInStock",
    });
    expect(buy(makeSave({ money: 89 }), shop, salve, 3)).toEqual({
      ok: false,
      error: "cannotAfford",
    });
    const full = makeSave({ money: 1000, inventory: { salve: MAX_ITEM_STACK } });
    expect(buy(full, shop, salve, 1)).toEqual({ ok: false, error: "bagFull" });
  });

  it("rejects counts that are not a positive whole number", () => {
    expect(() => buy(makeSave({ money: 100 }), shop, salve, 0)).toThrow(RangeError);
    expect(() => buy(makeSave({ money: 100 }), shop, salve, 1.5)).toThrow(RangeError);
  });
});

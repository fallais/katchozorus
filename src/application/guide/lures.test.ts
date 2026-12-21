import { describe, expect, it } from "vitest";
import type { Item } from "@/domain/item/item";
import { lureGuide } from "./lures";

const lure = (id: string, bonus: number, price: number): Item => ({
  id,
  price,
  effect: { kind: "lure", bonus },
});

const items: readonly Item[] = [
  lure("stone", 2, 900),
  lure("amber", 1, 200),
  { id: "salve", price: 300, effect: { kind: "restoreHp", amount: 25 } },
  lure("bone", 1.2, 350),
];

describe("lureGuide", () => {
  const guide = lureGuide({
    items,
    recipes: [
      {
        id: "make-bone",
        profession: "digging",
        level: 3,
        xp: 10,
        ingredients: { shard: 2, flint: 1 },
        output: { itemId: "bone", count: 1 },
      },
    ],
    shops: [
      {
        keeperId: "a",
        stock: [
          { itemId: "amber", afterQuest: null },
          { itemId: "stone", afterQuest: "q" },
        ],
      },
      { keeperId: "b", stock: [{ itemId: "amber", afterQuest: null }] },
    ],
  });

  it("lists only lures, weakest first", () => {
    expect(guide.map((entry) => entry.itemId)).toEqual(["amber", "bone", "stone"]);
  });

  it("tells what is sold from the start, later, or never", () => {
    expect(guide.map((entry) => [entry.sale, entry.soldEverywhere])).toEqual([
      ["always", true],
      ["never", false],
      ["later", false],
    ]);
  });

  it("gives the recipe of what is crafted", () => {
    expect(guide[1]?.recipe).toEqual({
      profession: "digging",
      level: 3,
      ingredients: [
        { itemId: "shard", count: 2 },
        { itemId: "flint", count: 1 },
      ],
    });
    expect(guide[0]?.recipe).toBeNull();
  });
});

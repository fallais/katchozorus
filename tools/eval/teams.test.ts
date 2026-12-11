import { describe, expect, it } from "vitest";
import type { Item } from "@/domain/item/item";
import { createSeededRng } from "@/domain/shared/random";
import { makeCatalog, makeSpecies } from "@/domain/testing/fixtures";
import { bestSalveBy, drawTeam, slotsReachableBy } from "./teams";

const early = { rate: 0.1, slots: [{ speciesId: "a", minLevel: 2, maxLevel: 4, weight: 1 }] };
const late = {
  rate: 0.1,
  slots: [{ speciesId: "b", minLevel: 20, maxLevel: 24, weight: 1 }],
  habitats: { Cave: [{ speciesId: "c", minLevel: 21, maxLevel: 22, weight: 1 }] },
};

describe("slotsReachableBy", () => {
  it("keeps the wildlife of regions whose lowest level the team has reached", () => {
    expect(slotsReachableBy([early, late], 10).map((slot) => slot.speciesId)).toEqual(["a"]);
    expect(slotsReachableBy([early, late], 20).map((slot) => slot.speciesId)).toEqual([
      "a",
      "b",
      "c",
    ]);
  });
});

describe("drawTeam", () => {
  const catalog = makeCatalog({
    species: [makeSpecies({ id: "lead" }), makeSpecies({ id: "a" })],
  });

  it("draws a lead and partners at the same level", () => {
    const team = drawTeam(
      { leads: ["lead"], partners: 2, partnerPool: early.slots },
      7,
      catalog,
      createSeededRng(1),
    );
    expect(team.map((member) => [member.speciesId, member.level])).toEqual([
      ["lead", 7],
      ["a", 7],
      ["a", 7],
    ]);
    expect(new Set(team.map((member) => member.uid)).size).toBe(3);
  });

  it("needs someone to lead", () => {
    const plan = { leads: [], partners: 0, partnerPool: [] };
    expect(() => drawTeam(plan, 7, catalog, createSeededRng(1))).toThrow();
  });
});

describe("bestSalveBy", () => {
  const salve: Item = { id: "salve", price: 1, effect: { kind: "restoreHp", amount: 20 } };
  const poultice: Item = { id: "poultice", price: 1, effect: { kind: "restoreHp", amount: 70 } };
  const catalog = makeCatalog({
    items: [salve, poultice],
    quests: [
      {
        id: "trust",
        giverId: "g",
        turnInId: "g",
        requires: [],
        level: 15,
        objectives: [],
        reward: { xp: 0, money: 0, items: {} },
      },
    ],
  });
  const shops = [
    {
      keeperId: "trader",
      stock: [
        { itemId: "salve", afterQuest: null },
        { itemId: "poultice", afterQuest: "trust" },
      ],
    },
  ];

  it("offers the strongest salve on sale once the quests up to that level are done", () => {
    expect(bestSalveBy(shops, 10, catalog)).toBe("salve");
    expect(bestSalveBy(shops, 15, catalog)).toBe("poultice");
    expect(bestSalveBy([], 15, catalog)).toBeNull();
  });
});

import { describe, expect, it } from "vitest";
import { xpReward } from "@/domain/creature/experience";
import { makeCatalog, makeSpecies } from "@/domain/testing/fixtures";
import { averageXp, bestGroundFor, expectedLures, shareOf } from "./wildlife";

const small = makeSpecies({ id: "small", xpYield: 50 });
const big = makeSpecies({ id: "big", xpYield: 100 });
const catalog = makeCatalog({ species: [small, big] });

describe("averageXp", () => {
  it("weights each slot and averages over its levels", () => {
    const slots = [
      { speciesId: "small", minLevel: 5, maxLevel: 5, weight: 3 },
      { speciesId: "big", minLevel: 4, maxLevel: 6, weight: 1 },
    ];
    const bigAverage = (xpReward(big, 4) + xpReward(big, 5) + xpReward(big, 6)) / 3;
    expect(averageXp(slots, catalog)).toBeCloseTo((3 * xpReward(small, 5) + bigAverage) / 4);
  });

  it("is zero with no wildlife", () => {
    expect(averageXp([], catalog)).toBe(0);
  });
});

describe("shareOf and bestGroundFor", () => {
  const table = {
    rate: 0.1,
    slots: [
      { speciesId: "small", minLevel: 1, maxLevel: 2, weight: 9 },
      { speciesId: "big", minLevel: 1, maxLevel: 2, weight: 1 },
    ],
    habitats: {
      Shore: [
        { speciesId: "big", minLevel: 1, maxLevel: 2, weight: 1 },
        { speciesId: "small", minLevel: 1, maxLevel: 2, weight: 1 },
      ],
    },
  };

  it("measures how often a species turns up", () => {
    expect(shareOf(table.slots, "big")).toBeCloseTo(0.1);
    expect(shareOf(table.slots, "nobody")).toBe(0);
  });

  it("finds where a species is met most often", () => {
    expect(bestGroundFor(table, "big")).toEqual({ area: "Shore", slots: table.habitats.Shore });
    expect(bestGroundFor(table, "small")).toEqual({ area: null, slots: table.slots });
    expect(bestGroundFor(table, "nobody")).toBeNull();
  });
});

describe("expectedLures", () => {
  it("is the inverse of the catch chance at a quarter of the creature's HP", () => {
    expect(expectedLures(0.5)).toBeCloseTo(1 / (0.5 * (1 - (2 / 3) * 0.25)));
    expect(expectedLures(0)).toBe(Number.POSITIVE_INFINITY);
  });
});

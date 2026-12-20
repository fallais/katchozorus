import { describe, expect, it } from "vitest";
import { battlePrize } from "@/domain/battle/prize";
import { levelGapFactor, scaledXp, xpReward } from "@/domain/creature/experience";
import { makeCatalog, makeSpecies } from "@/domain/testing/fixtures";
import { averagePrize, averageXp, bestGroundFor, expectedLures, shareOf } from "./wildlife";

const small = makeSpecies({ id: "small", xpYield: 50 });
const big = makeSpecies({ id: "big", xpYield: 100 });
const catalog = makeCatalog({ species: [small, big] });

describe("averagePrize", () => {
  it("weights each slot and averages over its levels", () => {
    const slots = [
      { speciesId: "small", minLevel: 5, maxLevel: 5, weight: 3 },
      { speciesId: "big", minLevel: 4, maxLevel: 6, weight: 1 },
    ];
    expect(averagePrize(slots)).toBeCloseTo((3 * battlePrize(5) + battlePrize(5)) / 4);
    expect(averagePrize([])).toBe(0);
  });
});

describe("averageXp", () => {
  it("weights each slot and averages over its levels", () => {
    const slots = [
      { speciesId: "small", minLevel: 5, maxLevel: 5, weight: 3 },
      { speciesId: "big", minLevel: 4, maxLevel: 6, weight: 1 },
    ];
    const bigAt = (level: number) => scaledXp(xpReward(big, level), level, 5);
    const bigAverage = (bigAt(4) + bigAt(5) + bigAt(6)) / 3;
    expect(averageXp(slots, catalog, 5)).toBeCloseTo((3 * xpReward(small, 5) + bigAverage) / 4);
  });

  it("teaches less to a creature that has outgrown the wildlife", () => {
    const slots = [{ speciesId: "small", minLevel: 5, maxLevel: 5, weight: 1 }];
    expect(averageXp(slots, catalog, 7)).toBe(
      Math.floor(xpReward(small, 5) * levelGapFactor(5, 7)),
    );
  });

  it("is zero with no wildlife", () => {
    expect(averageXp([], catalog, 5)).toBe(0);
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

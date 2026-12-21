import { describe, expect, it } from "vitest";
import { CREATURE_TYPES, typeMultiplier } from "@/domain/creature/creatureType";
import { lureGuide, starterLoop, typeGuide } from "./guide";

describe("the guide's data", () => {
  it("shows every type with creatures that live in the wild", () => {
    const guide = typeGuide();
    expect(guide.map((entry) => entry.type)).toEqual(CREATURE_TYPES);
    for (const entry of guide) expect(entry.firstMet.length, entry.type).toBeGreaterThan(0);
  });

  it("orders the starters' types so each hits the next hard, and the last the first", () => {
    const loop = starterLoop();
    loop.forEach((type, index) => {
      const next = loop[(index + 1) % loop.length];
      expect(next === undefined ? 0 : typeMultiplier(type, next)).toBe(2);
    });
  });

  it("lists every lure weakest first, the amber one sold by every trader", () => {
    const lures = lureGuide();
    expect(lures.map((lure) => lure.bonus)).toEqual(
      [...lures].map((lure) => lure.bonus).sort((a, b) => a - b),
    );
    expect(lures[0]).toMatchObject({ itemId: "amber-lure", sale: "always", soldEverywhere: true });
    expect(lures.find((lure) => lure.itemId === "bone-lure")).toMatchObject({
      sale: "never",
      recipe: { profession: "digging" },
    });
  });
});

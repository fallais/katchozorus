import { describe, expect, it } from "vitest";
import { CREATURE_TYPES, typeMultiplier } from "@/domain/creature/creatureType";
import { latestMovesAt } from "@/domain/creature/creature";
import { MAX_LEVEL } from "@/domain/creature/stats";
import { findSpecies } from "./catalog";
import { ENCOUNTER_TABLES } from "./encounters";
import { ITEMS } from "./items";
import { EXHAUSTED_MOVE_ID, MOVES } from "./moves";
import { SPECIES, STARTER_SPECIES_IDS } from "./species";

const unique = (values: readonly unknown[]) => new Set(values).size === values.length;

describe("species", () => {
  it("have unique ids and contiguous dex numbers", () => {
    expect(unique(SPECIES.map((s) => s.id))).toBe(true);
    expect(SPECIES.map((s) => s.dexNumber)).toEqual(SPECIES.map((_, index) => index + 1));
  });

  it.each(SPECIES)("$name has ordered growth stages", (species) => {
    const [hatchling, juvenile, adult] = species.stages;
    expect(hatchling.minLevel).toBe(1);
    expect(juvenile.minLevel).toBeGreaterThan(hatchling.minLevel);
    expect(adult.minLevel).toBeGreaterThan(juvenile.minLevel);
    expect(adult.minLevel).toBeLessThanOrEqual(MAX_LEVEL);
  });

  it.each(SPECIES)("$name has a sorted learnset with a move at level 1", (species) => {
    const levels = species.learnset.map((entry) => entry.level);
    expect(levels).toEqual([...levels].sort((a, b) => a - b));
    expect(latestMovesAt(species, 1).length).toBeGreaterThan(0);
    expect(unique(species.learnset.map((entry) => entry.moveId))).toBe(true);
  });

  it.each(SPECIES)("$name has sane catch rate, XP yield and types", (species) => {
    expect(species.catchRate).toBeGreaterThan(0);
    expect(species.catchRate).toBeLessThanOrEqual(1);
    expect(species.xpYield).toBeGreaterThan(0);
    expect(unique(species.types)).toBe(true);
  });

  it("covers every creature type", () => {
    const used = new Set(SPECIES.flatMap((s) => s.types));
    expect([...used].sort()).toEqual([...CREATURE_TYPES].sort());
  });

  it("gives the starters a rock-paper-scissors primary type loop", () => {
    const primaries = STARTER_SPECIES_IDS.map((id) => findSpecies(id)?.types[0]);
    expect(primaries).toEqual(["volcanic", "aquatic", "swamp"]);
    expect(typeMultiplier("aquatic", "volcanic")).toBe(2);
    expect(typeMultiplier("volcanic", "swamp")).toBe(2);
    expect(typeMultiplier("swamp", "aquatic")).toBe(2);
  });
});

describe("moves", () => {
  it("have unique ids and names", () => {
    expect(unique(MOVES.map((m) => m.id))).toBe(true);
    expect(unique(MOVES.map((m) => m.name))).toBe(true);
  });

  it.each(MOVES)("$name has valid accuracy, power and cost", (move) => {
    expect(move.accuracy).toBeGreaterThanOrEqual(1);
    expect(move.accuracy).toBeLessThanOrEqual(100);
    expect(move.power).toBeGreaterThanOrEqual(0);
    expect(move.staminaCost).toBeGreaterThanOrEqual(0);
  });

  it("has a free fallback move for exhausted creatures", () => {
    expect(MOVES.find((m) => m.id === EXHAUSTED_MOVE_ID)?.staminaCost).toBe(0);
  });
});

describe("items", () => {
  it("have unique ids and non-negative prices", () => {
    expect(unique(ITEMS.map((i) => i.id))).toBe(true);
    for (const item of ITEMS) expect(item.price).toBeGreaterThanOrEqual(0);
  });
});

describe("encounter tables", () => {
  it.each(Object.entries(ENCOUNTER_TABLES))("%s has valid slots", (_, table) => {
    expect(table.rate).toBeGreaterThan(0);
    expect(table.rate).toBeLessThanOrEqual(1);
    for (const slot of table.slots) {
      expect(slot.minLevel).toBeGreaterThanOrEqual(1);
      expect(slot.maxLevel).toBeGreaterThanOrEqual(slot.minLevel);
      expect(slot.weight).toBeGreaterThan(0);
    }
  });
});

import { describe, expect, it } from "vitest";
import { CREATURE_TYPES, typeMultiplier } from "@/domain/creature/creatureType";
import { typeLoop, typeMatchups } from "./typeChart";

describe("typeMatchups", () => {
  const matchups = typeMatchups(CREATURE_TYPES);

  it("lists every type once, in the order given", () => {
    expect(matchups.map((matchup) => matchup.type)).toEqual(CREATURE_TYPES);
  });

  it("reads each side of a hit from the type chart", () => {
    for (const { type, strongAgainst, weakAgainst, hurtMostBy, shrugsOff } of matchups) {
      for (const other of strongAgainst) expect(typeMultiplier(type, other)).toBe(2);
      for (const other of weakAgainst) expect(typeMultiplier(type, other)).toBe(0.5);
      for (const other of hurtMostBy) expect(typeMultiplier(other, type)).toBe(2);
      for (const other of shrugsOff) expect(typeMultiplier(other, type)).toBe(0.5);
    }
  });

  it("mirrors attack and defence: a strong hit on one is a weakness of the other", () => {
    const of = (type: string) => matchups.find((matchup) => matchup.type === type);
    for (const { type, strongAgainst } of matchups) {
      for (const other of strongAgainst) expect(of(other)?.hurtMostBy).toContain(type);
    }
  });

  it("knows the predator's place in the chart", () => {
    expect(typeMatchups(["predator", "herbivore", "armored"])).toEqual([
      {
        type: "predator",
        strongAgainst: ["herbivore"],
        weakAgainst: ["armored"],
        hurtMostBy: ["herbivore", "armored"],
        shrugsOff: [],
      },
      {
        type: "herbivore",
        strongAgainst: ["predator"],
        weakAgainst: ["armored"],
        hurtMostBy: ["predator"],
        shrugsOff: [],
      },
      {
        type: "armored",
        strongAgainst: ["predator"],
        weakAgainst: ["armored"],
        hurtMostBy: [],
        shrugsOff: ["predator", "herbivore", "armored"],
      },
    ]);
  });
});

describe("typeLoop", () => {
  it("orders types so each hits the next hard, and the last the first", () => {
    expect(typeLoop(["volcanic", "aquatic", "swamp"])).toEqual(["volcanic", "swamp", "aquatic"]);
  });

  it("refuses types that do not close a loop", () => {
    expect(() => typeLoop(["predator", "herbivore", "sky"])).toThrow();
  });
});

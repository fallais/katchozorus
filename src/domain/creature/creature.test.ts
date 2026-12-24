import { describe, expect, it } from "vitest";
import { makeSpecies } from "../testing/fixtures";
import {
  createCreature,
  forgottenMoves,
  gainExperience,
  latestMovesAt,
  recallMove,
  replaceMove,
  statsOf,
} from "./creature";
import {
  LEVEL_GAP_STEP,
  MAX_LEVEL_GAP_FACTOR,
  MAX_XP,
  MIN_LEVEL_GAP_FACTOR,
  levelForXp,
  levelGapFactor,
  scaledXp,
  xpForLevel,
} from "./experience";
import { computeStats } from "./stats";

const species = makeSpecies();
const create = (level: number) =>
  createCreature({ uid: "c1", species, level, originalTrainerId: "t1" });

describe("computeStats", () => {
  it("grows with level", () => {
    const base = { hp: 80, attack: 80, defense: 80, speed: 80, stamina: 80 };
    const low = computeStats(base, 5);
    const high = computeStats(base, 50);
    expect(high.hp).toBeGreaterThan(low.hp);
    expect(high.attack).toBeGreaterThan(low.attack);
  });
});

describe("createCreature", () => {
  it("starts at full health and stamina with the XP floor of its level", () => {
    const creature = create(6);
    const stats = statsOf(creature, species);
    expect(creature.hp).toBe(stats.hp);
    expect(creature.stamina).toBe(stats.stamina);
    expect(creature.xp).toBe(xpForLevel(6));
    expect(creature.moves).toEqual(["a", "b", "c"]);
  });

  it("keeps only the four most recent moves", () => {
    expect(latestMovesAt(species, 15)).toEqual(["b", "c", "d", "e"]);
  });

  it("rejects out-of-range levels", () => {
    expect(() => create(0)).toThrow(RangeError);
    expect(() => create(101)).toThrow(RangeError);
  });
});

describe("experience curve", () => {
  it("round-trips level and XP", () => {
    for (const level of [1, 2, 10, 57, 100]) expect(levelForXp(xpForLevel(level))).toBe(level);
    expect(levelForXp(xpForLevel(10) - 1)).toBe(9);
    expect(levelForXp(MAX_XP * 2)).toBe(100);
  });
});

describe("levelGapFactor", () => {
  it("is neutral at the challenge's level and moves a step per level of difference", () => {
    expect(levelGapFactor(20, 20)).toBe(1);
    expect(levelGapFactor(20, 22)).toBeCloseTo(1 - 2 * LEVEL_GAP_STEP);
    expect(levelGapFactor(20, 19)).toBeCloseTo(1 + LEVEL_GAP_STEP);
  });

  it("is bounded both ways", () => {
    expect(levelGapFactor(5, 60)).toBe(MIN_LEVEL_GAP_FACTOR);
    expect(levelGapFactor(60, 5)).toBe(MAX_LEVEL_GAP_FACTOR);
  });
});

describe("scaledXp", () => {
  it("scales and rounds down, but always teaches something", () => {
    expect(scaledXp(100, 20, 22)).toBe(Math.floor(100 * levelGapFactor(20, 22)));
    expect(scaledXp(3, 5, 60)).toBe(1);
    expect(scaledXp(0, 20, 20)).toBe(0);
  });
});

describe("gainExperience", () => {
  it("levels up multiple times, keeps damage taken and learns new moves", () => {
    const hurt = { ...create(4), hp: 5 };
    const before = statsOf(hurt, species);
    const { creature, events } = gainExperience(hurt, species, xpForLevel(6) - hurt.xp);
    const after = statsOf(creature, species);

    expect(creature.level).toBe(6);
    expect(creature.hp).toBe(5 + after.hp - before.hp);
    expect(creature.moves).toEqual(["a", "b", "c"]);
    expect(events).toEqual([
      { kind: "levelUp", level: 5 },
      { kind: "moveLearned", moveId: "c" },
      { kind: "levelUp", level: 6 },
    ]);
  });

  it("reports growth stage changes", () => {
    const { events } = gainExperience(create(9), species, xpForLevel(10) - xpForLevel(9));
    expect(events).toContainEqual({ kind: "stageChanged", stage: "juvenile" });
  });

  it("offers instead of learning when all slots are full", () => {
    const full = { ...create(11), moves: ["a", "b", "c", "d"] };
    const { creature, events } = gainExperience(full, species, xpForLevel(12) - full.xp);
    expect(creature.moves).toEqual(["a", "b", "c", "d"]);
    expect(events).toContainEqual({ kind: "moveOffered", moveId: "e" });
  });

  it("caps at the maximum level", () => {
    const { creature } = gainExperience(create(99), species, MAX_XP);
    expect(creature.level).toBe(100);
    expect(creature.xp).toBe(MAX_XP);
  });

  it("rejects negative or fractional amounts", () => {
    expect(() => gainExperience(create(5), species, -1)).toThrow(RangeError);
    expect(() => gainExperience(create(5), species, 1.5)).toThrow(RangeError);
  });
});

describe("replaceMove", () => {
  it("swaps the move in the chosen slot", () => {
    const creature = { ...create(11), moves: ["a", "b", "c", "d"] };
    expect(replaceMove(creature, 1, "e").moves).toEqual(["a", "e", "c", "d"]);
  });

  it("rejects invalid slots and already-known moves", () => {
    const creature = create(6);
    expect(() => replaceMove(creature, 5, "e")).toThrow(RangeError);
    expect(() => replaceMove(creature, 0, "b")).toThrow();
  });
});

describe("forgottenMoves", () => {
  it("lists the moves a creature was old enough to learn and does not know", () => {
    expect(forgottenMoves(create(12), species)).toEqual(["a"]);
    expect(forgottenMoves(create(5), species)).toEqual([]);
    expect(forgottenMoves({ ...create(8), moves: ["d"] }, species)).toEqual(["a", "b", "c"]);
  });
});

describe("recallMove", () => {
  it("takes a forgotten move up again in a free slot or in place of another", () => {
    expect(recallMove({ ...create(8), moves: ["c", "d"] }, species, "a", null).moves).toEqual([
      "c",
      "d",
      "a",
    ]);
    expect(recallMove(create(12), species, "a", 3).moves).toEqual(["b", "c", "d", "a"]);
  });

  it("refuses moves the creature never met, and a free slot when there is none", () => {
    expect(() => recallMove(create(8), species, "e", 0)).toThrow();
    expect(() => recallMove(create(12), species, "a", null)).toThrow();
  });
});

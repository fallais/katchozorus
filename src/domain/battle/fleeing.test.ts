import { describe, expect, it } from "vitest";
import { BASE_FLEE_CHANCE, fleeChance } from "./fleeing";

describe("fleeChance", () => {
  it("is even odds between equally fast creatures", () => {
    expect(fleeChance(30, 30, 0)).toBe(BASE_FLEE_CHANCE);
  });

  it("scales with relative speed and is certain at double speed", () => {
    expect(fleeChance(15, 30, 0)).toBeCloseTo(0.25);
    expect(fleeChance(60, 30, 0)).toBe(1);
  });

  it("improves after every failed attempt", () => {
    expect(fleeChance(15, 30, 1)).toBeCloseTo(0.5);
    expect(fleeChance(30, 30, 2)).toBe(1);
  });
});

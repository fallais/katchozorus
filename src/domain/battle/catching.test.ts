import { describe, expect, it } from "vitest";
import { createSeededRng } from "../shared/random";
import { constantRng, sequenceRng } from "../testing/fixtures";
import { attemptCatch, catchProbability, FULL_HEALTH_FACTOR, type CatchInput } from "./catching";

const input: CatchInput = { catchRate: 0.6, hp: 30, maxHp: 30, lureBonus: 1 };

describe("catchProbability", () => {
  it("is reduced at full health", () => {
    expect(catchProbability(input)).toBeCloseTo(0.6 * FULL_HEALTH_FACTOR);
  });

  it("reaches the base rate at zero health", () => {
    expect(catchProbability({ ...input, hp: 0 })).toBeCloseTo(0.6);
  });

  it("increases as health drops", () => {
    const half = catchProbability({ ...input, hp: 15 });
    expect(half).toBeGreaterThan(catchProbability(input));
    expect(half).toBeLessThan(catchProbability({ ...input, hp: 0 }));
  });

  it("scales with the lure bonus and caps at 1", () => {
    expect(catchProbability({ ...input, lureBonus: 2 })).toBeCloseTo(0.4);
    expect(catchProbability({ ...input, hp: 0, lureBonus: 10 })).toBe(1);
  });

  it("rejects a non-positive max HP", () => {
    expect(() => catchProbability({ ...input, maxHp: 0 })).toThrow(RangeError);
  });
});

describe("attemptCatch", () => {
  it("catches when all three checks pass", () => {
    expect(attemptCatch(input, constantRng(0))).toEqual({ caught: true, wobbles: 3 });
  });

  it("reports how many wobbles happened before escaping", () => {
    expect(attemptCatch(input, sequenceRng(0, 0, 0.999))).toEqual({ caught: false, wobbles: 2 });
    expect(attemptCatch(input, sequenceRng(0.999))).toEqual({ caught: false, wobbles: 0 });
  });

  it("matches the advertised probability over many attempts", () => {
    const rng = createSeededRng(1234);
    const trials = 20_000;
    let caught = 0;
    for (let i = 0; i < trials; i += 1) if (attemptCatch(input, rng).caught) caught += 1;
    expect(caught / trials).toBeCloseTo(catchProbability(input), 2);
  });
});

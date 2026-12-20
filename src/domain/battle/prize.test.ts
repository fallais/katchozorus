import { describe, expect, it } from "vitest";
import { battlePrize, PRIZE_BASE, PRIZE_PER_LEVEL } from "./prize";

describe("battlePrize", () => {
  it("grows with the beaten creature's level", () => {
    expect(battlePrize(1)).toBe(PRIZE_BASE + PRIZE_PER_LEVEL);
    expect(battlePrize(5)).toBe(PRIZE_BASE + 5 * PRIZE_PER_LEVEL);
    expect(battlePrize(40)).toBeGreaterThan(battlePrize(5));
  });

  it("refuses a level no creature can have", () => {
    expect(() => battlePrize(0)).toThrow(RangeError);
    expect(() => battlePrize(2.5)).toThrow(RangeError);
  });
});

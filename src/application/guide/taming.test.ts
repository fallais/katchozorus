import { describe, expect, it } from "vitest";
import { FULL_HEALTH_FACTOR } from "@/domain/battle/catching";
import { tamingOdds } from "./taming";

describe("tamingOdds", () => {
  it("is hardest at full health and grows as the creature tires", () => {
    const [full, half, sliver] = tamingOdds(0.45, 1, [1, 0.5, 0.05]);
    expect(full).toBeCloseTo(0.45 * FULL_HEALTH_FACTOR);
    expect(half).toBeCloseTo(0.3);
    expect(sliver).toBeCloseTo(0.435);
  });

  it("scales with the lure, and never passes certainty", () => {
    expect(tamingOdds(0.2, 1.5, [1])[0]).toBeCloseTo(0.1);
    expect(tamingOdds(0.6, 3.4, [0.05])).toEqual([1]);
  });

  it("refuses a health share outside (0, 1]", () => {
    expect(() => tamingOdds(0.5, 1, [0])).toThrow(RangeError);
    expect(() => tamingOdds(0.5, 1, [1.5])).toThrow(RangeError);
  });
});

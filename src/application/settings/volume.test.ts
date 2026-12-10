import { describe, expect, it } from "vitest";
import { nextVolumeStep, VOLUME_STEPS, volumeOfStep } from "./volume";

describe("volume steps", () => {
  it("cycle up to full, then back to off", () => {
    const seen = [0];
    for (let i = 0; i < VOLUME_STEPS + 1; i += 1) seen.push(nextVolumeStep(seen.at(-1) ?? 0));
    expect(seen).toEqual([0, 1, 2, 3, 4, 5, 0]);
  });

  it("map to a share of full volume, clamped to the valid range", () => {
    expect(volumeOfStep(0)).toBe(0);
    expect(volumeOfStep(4)).toBe(0.8);
    expect(volumeOfStep(VOLUME_STEPS)).toBe(1);
    expect(volumeOfStep(9)).toBe(1);
    expect(volumeOfStep(-2)).toBe(0);
  });
});

import { describe, expect, it } from "vitest";
import { integerZoom, SCREEN_HEIGHT, SCREEN_WIDTH } from "./display";

describe("integerZoom", () => {
  it("picks the largest whole multiple that fits", () => {
    expect(integerZoom(SCREEN_WIDTH * 3 + 10, SCREEN_HEIGHT * 4, 1)).toBe(3);
  });

  it("is limited by the tighter axis", () => {
    expect(integerZoom(SCREEN_WIDTH * 10, SCREEN_HEIGHT * 2 + 5, 1)).toBe(2);
  });

  it("produces whole device pixels on fractional pixel ratios", () => {
    const ratio = 1.5;
    const zoom = integerZoom(1000, 600, ratio);
    expect((SCREEN_WIDTH * zoom * ratio) % SCREEN_WIDTH).toBe(0);
    expect(SCREEN_HEIGHT * zoom).toBeLessThanOrEqual(600);
  });

  it("never goes below one device pixel per game pixel", () => {
    expect(integerZoom(150, 80, 2)).toBe(0.5);
    expect(integerZoom(0, 0, 0)).toBe(1);
  });
});

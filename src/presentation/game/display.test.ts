import { describe, expect, it } from "vitest";
import { fitViewport, MAX_VIEW_SCALE, SCREEN_HEIGHT, SCREEN_WIDTH, stageOrigin } from "./display";

describe("fitViewport", () => {
  it("zooms by the largest whole multiple of the stage that fits", () => {
    expect(fitViewport(SCREEN_WIDTH * 3 + 10, SCREEN_HEIGHT * 4, 1).zoom).toBe(3);
    expect(fitViewport(SCREEN_WIDTH * 10, SCREEN_HEIGHT * 2 + 5, 1).zoom).toBe(2);
  });

  it("widens the view to fill the window instead of leaving bars", () => {
    // A 1920×950 browser window: zoom 2 fits the stage, and the view grows to use the rest.
    expect(fitViewport(1920, 950, 1)).toEqual({ width: 960, height: 475, zoom: 2 });
  });

  it("matches the stage exactly on displays that are whole multiples of it", () => {
    expect(fitViewport(1920, 1080, 1)).toEqual({
      width: SCREEN_WIDTH,
      height: SCREEN_HEIGHT,
      zoom: 3,
    });
  });

  it("keeps every game pixel on whole device pixels once a 2x zoom fits", () => {
    const ratio = 1.5;
    const view = fitViewport(1000, 600, ratio);
    expect(Number.isInteger(view.zoom * ratio)).toBe(true);
    expect(view.width * view.zoom).toBeLessThanOrEqual(1000);
    expect(view.height * view.zoom).toBeLessThanOrEqual(600);
  });

  it("scales small windows by a fraction so text stays readable", () => {
    // A 1366×650 laptop window: a whole 2x zoom does not fit, so the stage fills the height.
    const view = fitViewport(1366, 650, 1);
    expect(view.zoom).toBeCloseTo(650 / SCREEN_HEIGHT);
    expect(view.height).toBe(SCREEN_HEIGHT);
    expect(view.width * view.zoom).toBeLessThanOrEqual(1366);
    expect(view.width).toBeGreaterThan(SCREEN_WIDTH);
  });

  it("stops growing the view past the largest supported size", () => {
    const view = fitViewport(5000, 800, 1);
    expect(view.zoom).toBe(2);
    expect(view.width).toBe(SCREEN_WIDTH * MAX_VIEW_SCALE);
    expect(view.height).toBe(400);
  });

  it("never shrinks below the stage or one device pixel per game pixel", () => {
    expect(fitViewport(150, 80, 2)).toEqual({
      width: SCREEN_WIDTH,
      height: SCREEN_HEIGHT,
      zoom: 0.5,
    });
    expect(fitViewport(0, 0, 0)).toEqual({ width: SCREEN_WIDTH, height: SCREEN_HEIGHT, zoom: 1 });
  });
});

describe("stageOrigin", () => {
  it("centres the stage in the view", () => {
    expect(stageOrigin(960, 480)).toEqual({ x: 160, y: 60 });
    expect(stageOrigin(SCREEN_WIDTH, SCREEN_HEIGHT)).toEqual({ x: 0, y: 0 });
  });

  it("stays on whole pixels when the view's spare space is odd", () => {
    // A 1920×950 window gives a 960×475 view: centring exactly would put the stage at y = 57.5.
    const view = fitViewport(1920, 950, 1);
    const origin = stageOrigin(view.width, view.height);
    expect(Number.isInteger(origin.x)).toBe(true);
    expect(Number.isInteger(origin.y)).toBe(true);
    expect(stageOrigin(961, 465)).toEqual({ x: 160, y: 52 });
  });
});

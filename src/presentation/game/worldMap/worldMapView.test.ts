import { describe, expect, it } from "vitest";
import { clampScroll, scrollToShow, worldMapViewport } from "./worldMapView";

const area = { x: 10, y: 20, width: 600, height: 280 };

describe("worldMapViewport", () => {
  it("zooms by the largest whole number at which the continent's height fits", () => {
    const viewport = worldMapViewport({ width: 440, height: 132 }, area, 4);
    expect(viewport.scale).toBe(2);
    expect([viewport.columns, viewport.rows]).toEqual([300, 132]);
    expect([viewport.x, viewport.y]).toEqual([10, 28]);
  });

  it("shows a continent that fits whole, centred", () => {
    const viewport = worldMapViewport({ width: 100, height: 50 }, area, 4);
    expect(viewport.scale).toBe(4);
    expect([viewport.columns, viewport.rows]).toEqual([100, 50]);
    expect([viewport.x, viewport.y]).toEqual([110, 60]);
  });

  it("never zooms past the limit, nor below ×1", () => {
    expect(worldMapViewport({ width: 10, height: 10 }, area, 3).scale).toBe(3);
    expect(worldMapViewport({ width: 900, height: 900 }, area, 3).scale).toBe(1);
  });
});

describe("scrolling", () => {
  const continent = { width: 440, height: 132 };
  const viewport = worldMapViewport(continent, area, 2);

  it("centres the view on a spot, stopping at the continent's edges", () => {
    expect(scrollToShow({ x: 220, y: 60 }, viewport, continent)).toEqual({ x: 70, y: 0 });
    expect(scrollToShow({ x: 5, y: 60 }, viewport, continent)).toEqual({ x: 0, y: 0 });
    expect(scrollToShow({ x: 439, y: 60 }, viewport, continent)).toEqual({ x: 140, y: 0 });
  });

  it("keeps a scroll on whole tiles inside the continent", () => {
    expect(clampScroll({ x: -3, y: 9 }, viewport, continent)).toEqual({ x: 0, y: 0 });
    expect(clampScroll({ x: 70.6, y: 0 }, viewport, continent)).toEqual({ x: 71, y: 0 });
  });
});

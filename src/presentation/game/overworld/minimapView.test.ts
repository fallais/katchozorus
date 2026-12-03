import { describe, expect, it } from "vitest";
import { minimapOrigin } from "./minimapView";

const view = { width: 10, height: 6 };
const region = { x: 100, y: 50, width: 40, height: 30 };

describe("minimapOrigin", () => {
  it("centres the view on the player, in continent tiles", () => {
    expect(minimapOrigin(region, { x: 20, y: 15 }, view)).toEqual({ x: 115, y: 62 });
  });

  it("stops at the region's edges", () => {
    expect(minimapOrigin(region, { x: 1, y: 0 }, view)).toEqual({ x: 100, y: 50 });
    expect(minimapOrigin(region, { x: 39, y: 29 }, view)).toEqual({ x: 130, y: 74 });
  });

  it("centres a region smaller than the view", () => {
    const small = { x: 10, y: 10, width: 6, height: 6 };
    expect(minimapOrigin(small, { x: 5, y: 5 }, view)).toEqual({ x: 8, y: 10 });
  });
});

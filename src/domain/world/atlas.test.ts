import { describe, expect, it } from "vitest";
import { atlasZone, createAtlas, onAtlas, type AtlasZone } from "./atlas";

const zone = (mapId: string, x: number, y: number, width = 10, height = 8): AtlasZone => ({
  mapId,
  name: mapId,
  x,
  y,
  width,
  height,
});

describe("createAtlas", () => {
  it("sizes the continent to its outermost zones", () => {
    const atlas = createAtlas([zone("a", 0, 2), zone("b", 10, 0, 6, 12)]);
    expect(atlas.width).toBe(16);
    expect(atlas.height).toBe(12);
  });

  it("rejects overlapping zones", () => {
    expect(() => createAtlas([zone("a", 0, 0), zone("b", 9, 7)])).toThrow(/overlap/);
  });

  it("accepts zones that only touch", () => {
    expect(() => createAtlas([zone("a", 0, 0), zone("b", 10, 0), zone("c", 0, 8)])).not.toThrow();
  });

  it("rejects duplicates, negative positions and empty sizes", () => {
    expect(() => createAtlas([zone("a", 0, 0), zone("a", 20, 0)])).toThrow(/twice/);
    expect(() => createAtlas([zone("a", -1, 0)])).toThrow(/invalid/);
    expect(() => createAtlas([zone("a", 0, 0, 0, 4)])).toThrow(/invalid/);
  });
});

describe("onAtlas", () => {
  const atlas = createAtlas([zone("a", 0, 0), zone("b", 10, 3)]);

  it("offsets a map tile by where its map sits", () => {
    expect(onAtlas(atlas, "b", { x: 2, y: 1 })).toEqual({ x: 12, y: 4 });
    expect(atlasZone(atlas, "b")?.x).toBe(10);
  });

  it("returns null for maps that are not on the continent", () => {
    expect(onAtlas(atlas, "elsewhere", { x: 0, y: 0 })).toBeNull();
    expect(atlasZone(atlas, "elsewhere")).toBeUndefined();
  });
});

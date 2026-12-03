import { describe, expect, it } from "vitest";
import {
  continentOf,
  createContinent,
  createWorld,
  findRegion,
  isInterior,
  onContinent,
  regionOf,
  type Continent,
  type Region,
} from "./continent";

const region = (
  mapId: string,
  x: number,
  y: number,
  width = 10,
  height = 8,
  interiors: Region["interiors"] = [],
): Region => ({ mapId, name: mapId, x, y, width, height, theme: "jungle", interiors });

const cave = (mapId: string, x: number, y: number) => ({ mapId, entrance: { x, y } });

const continent = (
  id: string,
  regions: readonly Region[],
  period: Continent["period"] = "jurassic",
): Continent => createContinent({ id, name: id, period, regions });

describe("createContinent", () => {
  it("sizes the continent to its outermost regions", () => {
    const land = continent("land", [region("a", 0, 2), region("b", 10, 0, 6, 12)]);
    expect(land.width).toBe(16);
    expect(land.height).toBe(12);
  });

  it("rejects overlapping regions", () => {
    expect(() => continent("land", [region("a", 0, 0), region("b", 9, 7)])).toThrow(/overlap/);
  });

  it("accepts regions that only touch", () => {
    expect(() =>
      continent("land", [region("a", 0, 0), region("b", 10, 0), region("c", 0, 8)]),
    ).not.toThrow();
  });

  it("rejects duplicates, negative positions, empty sizes and empty continents", () => {
    expect(() => continent("land", [region("a", 0, 0), region("a", 20, 0)])).toThrow(/twice/);
    expect(() => continent("land", [region("a", -1, 0)])).toThrow(/invalid/);
    expect(() => continent("land", [region("a", 0, 0, 0, 4)])).toThrow(/invalid/);
    expect(() => continent("land", [])).toThrow(/no regions/);
  });

  it("rejects interiors entered from outside their region", () => {
    expect(() => continent("land", [region("a", 0, 0, 10, 8, [cave("den", 10, 2)])])).toThrow(
      /outside/,
    );
  });
});

describe("createWorld", () => {
  it("rejects a map used twice, even as an interior", () => {
    const north = continent("north", [region("a", 0, 0, 10, 8, [cave("den", 1, 1)])]);
    const south = continent("south", [region("den", 0, 0)], "triassic");
    expect(() => createWorld([north, south])).toThrow(/more than one/);
  });

  it("rejects continents that share an id, a period or a map", () => {
    const north = continent("north", [region("a", 0, 0)]);
    expect(() => createWorld([north, continent("north", [region("b", 0, 0)], "triassic")])).toThrow(
      /twice/,
    );
    expect(() => createWorld([north, continent("south", [region("b", 0, 0)])])).toThrow(/jurassic/);
    expect(() => createWorld([north, continent("south", [region("a", 0, 0)], "triassic")])).toThrow(
      /more than one/,
    );
  });
});

describe("lookups", () => {
  const north = continent("north", [
    region("a", 0, 0),
    region("b", 10, 3, 10, 8, [cave("den", 4, 2)]),
  ]);
  const south = continent("south", [region("c", 0, 0)], "triassic");
  const world = createWorld([north, south]);

  it("finds the continent and region a map belongs to", () => {
    expect(continentOf(world, "c")).toBe(south);
    expect(findRegion(world, "b")?.x).toBe(10);
    expect(continentOf(world, "elsewhere")).toBeUndefined();
    expect(findRegion(world, "elsewhere")).toBeUndefined();
  });

  it("treats an interior as part of its region, placed at its entrance", () => {
    expect(findRegion(world, "den")?.mapId).toBe("b");
    expect(continentOf(world, "den")).toBe(north);
    expect(onContinent(north, "den", { x: 7, y: 9 })).toEqual({ x: 14, y: 5 });
    expect(isInterior(world, "den")).toBe(true);
    expect(isInterior(world, "b")).toBe(false);
  });

  it("offsets a map tile by where its region sits", () => {
    expect(onContinent(north, "b", { x: 2, y: 1 })).toEqual({ x: 12, y: 4 });
    expect(regionOf(north, "b")?.y).toBe(3);
  });

  it("returns null for maps that are not on the continent", () => {
    expect(onContinent(north, "c", { x: 0, y: 0 })).toBeNull();
    expect(regionOf(north, "c")).toBeUndefined();
  });
});

import { describe, expect, it } from "vitest";
import {
  continentOf,
  createContinent,
  createWorld,
  crossingsOf,
  findRegion,
  isInterior,
  onContinent,
  regionOf,
  visitedAfter,
  type Continent,
  type Crossing,
  type Region,
  type Wild,
} from "./continent";

const CELL = 4;

const region = (
  mapId: string,
  x: number,
  y: number,
  width = 8,
  height = 8,
  interiors: Region["interiors"] = [],
): Region => ({ mapId, name: mapId, x, y, width, height, theme: "jungle", interiors });

const wild = (id: string, x: number, y: number, width = 8, height = 8): Wild => ({
  id,
  x,
  y,
  width,
  height,
});

const cave = (mapId: string, x: number, y: number) => ({ mapId, entrance: { x, y } });

const continent = (
  id: string,
  regions: readonly Region[],
  options: {
    readonly periods?: Continent["periods"];
    readonly wilds?: readonly Wild[];
    readonly crossings?: readonly Crossing[];
  } = {},
): Continent =>
  createContinent({
    id,
    name: id,
    periods: options.periods ?? ["jurassic"],
    cellSize: CELL,
    regions,
    wilds: options.wilds ?? [],
    crossings: options.crossings ?? [],
  });

describe("createContinent", () => {
  it("sizes the continent to its grid", () => {
    const land = continent("land", [region("a", 0, 0, 8, 12), region("b", 8, 0, 4, 12)]);
    expect([land.width, land.height]).toEqual([12, 12]);
  });

  it("rejects regions off the grid", () => {
    expect(() => continent("land", [region("a", 0, 0, 6, 8)])).toThrow(/cells/);
    expect(() =>
      continent("land", [region("a", 4, 0)], { wilds: [wild("w", 0, 0, 2, 8)] }),
    ).toThrow(/cells/);
    expect(() => continent("land", [region("a", -4, 0)])).toThrow(/cells/);
    expect(() => continent("land", [region("a", 0, 0, 0, 8)])).toThrow(/cells/);
  });

  it("rejects holes in the grid, and fills them with wilds", () => {
    const corner = [region("a", 0, 0), region("b", 8, 0), region("c", 0, 8)];
    expect(() => continent("land", corner)).toThrow(/no region or wild covers/);
    expect(() => continent("land", corner, { wilds: [wild("sea", 8, 8)] })).not.toThrow();
  });

  it("rejects overlaps and duplicates, between regions and wilds alike", () => {
    expect(() => continent("land", [region("a", 0, 0), region("b", 4, 0)])).toThrow(/overlap/);
    expect(() => continent("land", [region("a", 0, 0)], { wilds: [wild("w", 0, 0)] })).toThrow(
      /overlap/,
    );
    expect(() => continent("land", [region("a", 0, 0), region("a", 8, 0)])).toThrow(/twice/);
  });

  it("rejects empty continents and invalid cell sizes", () => {
    expect(() => continent("land", [])).toThrow(/no regions/);
    expect(() =>
      createContinent({
        id: "land",
        name: "land",
        periods: ["jurassic"],
        cellSize: 0,
        regions: [region("a", 0, 0)],
        wilds: [],
        crossings: [],
      }),
    ).toThrow(/cell size/);
  });

  it("belongs to one period or neighbouring ones, oldest first", () => {
    const land = (periods: Continent["periods"]) =>
      continent("land", [region("a", 0, 0)], { periods });
    expect(land(["permian", "triassic"]).periods).toEqual(["permian", "triassic"]);
    expect(() => land([])).toThrow(/no period/);
    expect(() => land(["triassic", "permian"])).toThrow(/neighbouring/);
    expect(() => land(["permian", "jurassic"])).toThrow(/neighbouring/);
    expect(() => land(["triassic", "triassic"])).toThrow(/neighbouring/);
  });

  it("rejects interiors entered from outside their region", () => {
    expect(() => continent("land", [region("a", 0, 0, 8, 8, [cave("den", 8, 2)])])).toThrow(
      /outside/,
    );
  });

  it("accepts crossings along a shared edge, away from its ends", () => {
    const pair = [region("a", 0, 0, 12, 8), region("b", 12, 0, 12, 8)];
    expect(() =>
      continent("land", pair, { crossings: [{ kind: "trail", maps: ["a", "b"], at: 4 }] }),
    ).not.toThrow();
    expect(() =>
      continent("land", pair, { crossings: [{ kind: "trail", maps: ["a", "b"], at: 2 }] }),
    ).toThrow(/along the edge/);
    expect(() =>
      continent("land", pair, { crossings: [{ kind: "trail", maps: ["a", "b"], at: 5 }] }),
    ).toThrow(/along the edge/);
  });

  it("lets rivers, but not trails, run into wilds", () => {
    const land = [region("a", 0, 0)];
    const wilds = [wild("sea", 8, 0)];
    expect(() =>
      continent("land", land, { wilds, crossings: [{ kind: "river", maps: ["a", "sea"], at: 4 }] }),
    ).not.toThrow();
    expect(() =>
      continent("land", land, { wilds, crossings: [{ kind: "trail", maps: ["a", "sea"], at: 4 }] }),
    ).toThrow(/into a wild/);
    const both = continent("land", land, {
      wilds,
      crossings: [{ kind: "river", maps: ["a", "sea"], at: 4 }],
    });
    expect(crossingsOf(both, "sea")).toEqual([
      { kind: "river", neighbour: "a", edge: "west", at: 4 },
    ]);
  });

  it("rejects crossings between maps that do not touch, or that are unknown or repeated", () => {
    const row = [region("a", 0, 0), region("b", 8, 0), region("c", 16, 0)];
    expect(() =>
      continent("land", row, { crossings: [{ kind: "trail", maps: ["a", "c"], at: 4 }] }),
    ).toThrow(/no edge/);
    expect(() =>
      continent("land", row, { crossings: [{ kind: "trail", maps: ["a", "z"], at: 4 }] }),
    ).toThrow(/not on/);
    expect(() =>
      continent("land", row, {
        crossings: [
          { kind: "trail", maps: ["a", "b"], at: 4 },
          { kind: "trail", maps: ["b", "a"], at: 4 },
        ],
      }),
    ).toThrow(/twice/);
  });
});

describe("crossingsOf", () => {
  const land = continent(
    "land",
    [region("a", 0, 0, 8, 16), region("b", 8, 0, 16, 8), region("c", 8, 8, 16, 8)],
    {
      crossings: [
        { kind: "trail", maps: ["a", "b"], at: 4 },
        { kind: "trail", maps: ["b", "c"], at: 18 },
        { kind: "trail", maps: ["c", "a"], at: 12 },
      ],
    },
  );

  it("gives each region its crossings in its own tiles along the edge", () => {
    expect(crossingsOf(land, "a")).toEqual([
      { kind: "trail", neighbour: "b", edge: "east", at: 4 },
      { kind: "trail", neighbour: "c", edge: "east", at: 12 },
    ]);
    expect(crossingsOf(land, "b")).toEqual([
      { kind: "trail", neighbour: "a", edge: "west", at: 4 },
      { kind: "trail", neighbour: "c", edge: "south", at: 10 },
    ]);
    expect(crossingsOf(land, "c")).toEqual([
      { kind: "trail", neighbour: "b", edge: "north", at: 10 },
      { kind: "trail", neighbour: "a", edge: "west", at: 4 },
    ]);
  });

  it("has none for maps that are not regions of the continent", () => {
    expect(crossingsOf(land, "elsewhere")).toEqual([]);
  });
});

describe("createWorld", () => {
  it("rejects a map used twice, even as an interior", () => {
    const north = continent("north", [region("a", 0, 0, 8, 8, [cave("den", 1, 1)])]);
    const south = continent("south", [region("den", 0, 0)], { periods: ["triassic"] });
    expect(() => createWorld([north, south])).toThrow(/more than one/);
  });

  it("rejects continents that share an id, a period or a map", () => {
    const north = continent("north", [region("a", 0, 0)]);
    const triassic = { periods: ["triassic"] } as const;
    expect(() => createWorld([north, continent("north", [region("b", 0, 0)], triassic)])).toThrow(
      /twice/,
    );
    expect(() => createWorld([north, continent("south", [region("b", 0, 0)])])).toThrow(/jurassic/);
    expect(() => createWorld([north, continent("south", [region("a", 0, 0)], triassic)])).toThrow(
      /more than one/,
    );
  });
});

describe("lookups", () => {
  const north = continent("north", [
    region("a", 0, 0, 8, 12),
    region("b", 8, 0, 8, 12, [cave("den", 4, 2)]),
  ]);
  const south = continent("south", [region("c", 0, 0)], { periods: ["triassic"] });
  const world = createWorld([north, south]);

  it("finds the continent and region a map belongs to", () => {
    expect(continentOf(world, "c")).toBe(south);
    expect(findRegion(world, "b")?.x).toBe(8);
    expect(continentOf(world, "elsewhere")).toBeUndefined();
    expect(findRegion(world, "elsewhere")).toBeUndefined();
  });

  it("treats an interior as part of its region, placed at its entrance", () => {
    expect(findRegion(world, "den")?.mapId).toBe("b");
    expect(continentOf(world, "den")).toBe(north);
    expect(onContinent(north, "den", { x: 7, y: 9 })).toEqual({ x: 12, y: 2 });
    expect(isInterior(world, "den")).toBe(true);
    expect(isInterior(world, "b")).toBe(false);
  });

  it("offsets a map tile by where its region sits", () => {
    expect(onContinent(north, "b", { x: 2, y: 1 })).toEqual({ x: 10, y: 1 });
    expect(regionOf(north, "b")?.y).toBe(0);
  });

  it("returns null for maps that are not on the continent", () => {
    expect(onContinent(north, "c", { x: 0, y: 0 })).toBeNull();
    expect(regionOf(north, "c")).toBeUndefined();
  });
});

describe("visitedAfter", () => {
  const world = createWorld([
    continent("old", [region("a", 0, 0, 8, 8, [cave("a-cave", 1, 1)])]),
    continent("young", [region("b", 0, 0)], { periods: ["cretaceous"] }),
  ]);

  it("adds a continent the first time the player stands on one of its maps", () => {
    expect(visitedAfter(world, ["old"], "b")).toEqual(["old", "young"]);
    expect(visitedAfter(world, [], "a-cave")).toEqual(["old"]);
  });

  it("keeps the same list when the continent was visited before", () => {
    const visited = ["old", "young"];
    expect(visitedAfter(world, visited, "a")).toBe(visited);
  });

  it("rejects maps that are on no continent", () => {
    expect(() => visitedAfter(world, [], "nowhere")).toThrow(/no continent/);
  });
});

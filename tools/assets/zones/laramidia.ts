import { WORLD } from "../../../src/content/world";
import { crossingsOf } from "../../../src/domain/world/continent";
import type { TileName } from "../tileset";
import type { WildBlueprint } from "./wilds";
import { canvasOf, crossing, crossTo, link, type ZoneBlueprint } from "./zone";
import { ZoneBuilder, type Edge, type Point } from "./ZoneBuilder";

/**
 * How a Laramidia region is drawn until it is built in full: its kind of land, a ragged border, a
 * few patches and scattered features, and trails from every crossing meeting in the middle.
 */
interface Sketch {
  readonly id: string;
  readonly name: string;
  readonly seed: number;
  readonly ground: TileName;
  readonly border: TileName;
  readonly trail: TileName;
  readonly hub: Point;
  /** A marker beside the hub, which the player can read. */
  readonly cairn: { readonly at: Point; readonly tile: TileName };
  readonly patches: readonly {
    readonly at: Point;
    readonly radius: Point;
    readonly tile: TileName;
  }[];
  readonly scatter: readonly {
    readonly tile: TileName;
    readonly on: readonly TileName[];
    readonly density: number;
  }[];
  /** Where the great river is drawn from, for a region it runs through. */
  readonly spring?: Point;
  /** A road off the continent, to a map that is not a neighbour on the grid. */
  readonly journey?: { readonly mapId: string; readonly edge: Edge; readonly at: number };
}

const LARAMIDIA = WORLD.continents.find((continent) => continent.id === "laramidia");

function neighbours(id: string, kind: "trail" | "river"): readonly string[] {
  if (LARAMIDIA === undefined) throw new Error("Laramidia is not on the world");
  return crossingsOf(LARAMIDIA, id)
    .filter((candidate) => candidate.kind === kind)
    .map((candidate) => candidate.neighbour);
}

function sketched(sketch: Sketch): ZoneBlueprint {
  const { id, hub } = sketch;
  const zone = new ZoneBuilder(...canvasOf(id), sketch.ground, sketch.seed).border(
    sketch.border,
    2,
    3,
  );
  for (const { at, radius, tile } of sketch.patches) zone.blob(at, radius, tile);
  for (const neighbour of neighbours(id, "river")) {
    if (sketch.spring === undefined) throw new Error(`${id} has a river but no spring`);
    const river = crossing(zone, id, neighbour, "river");
    zone.trail([sketch.spring, river.inward(10), river.inward(4), river.beyond], {
      tile: "water",
      radius: 1.1,
    });
  }
  for (const tile of sketch.scatter) zone.scatter(tile.tile, tile);
  const ways = neighbours(id, "trail");
  for (const neighbour of ways) {
    const way = crossing(zone, id, neighbour, "trail");
    zone.trail([way.beyond, way.inward(1), way.inward(8), hub], {
      tile: sketch.trail,
      radius: 1,
    });
  }
  const { at, tile } = sketch.cairn;
  const under = zone.get(...at);
  if (under !== sketch.ground) throw new Error(`${id}: the cairn would stand on ${under}`);
  zone.put(tile, at);
  const links = ways.map((neighbour) => crossTo(zone, id, neighbour, sketch.trail));
  if (sketch.journey !== undefined) {
    const { mapId, edge, at: along } = sketch.journey;
    const vertical = edge === "west" || edge === "east";
    const { left, top, right, bottom } = zone.bounds;
    const fixed = { north: top, south: bottom, west: left, east: right }[edge];
    const toward = { north: 1, south: -1, west: 1, east: -1 }[edge];
    const spot = (depth: number): Point =>
      vertical ? [fixed + toward * depth, along] : [along, fixed + toward * depth];
    zone.trail([hub, spot(8), spot(1), spot(-2)], { tile: sketch.trail, radius: 1 });
    links.push(
      link(zone.exit(edge, sketch.trail, along), `from-${mapId}`, {
        map: mapId,
        spawn: `from-${id}`,
      }),
    );
  }
  return {
    id,
    name: sketch.name,
    ground: sketch.ground,
    tiles: zone.rows(),
    spawns: links.map((linked) => linked.spawn),
    warps: links.map((linked) => linked.warp),
    signs: [{ x: at[0], y: at[1], textKey: `${id}.cairn` }],
    rests: [],
    characters: [],
    areas: [],
  };
}

const SKETCHES: readonly Sketch[] = [
  {
    id: "chalk-coast",
    name: "Chalk Coast",
    seed: 61,
    ground: "sand",
    border: "limestone",
    trail: "path",
    hub: [40, 22],
    spring: [44, 26],
    journey: { mapId: "stepping-isles", edge: "east", at: 22 },
    cairn: { at: [43, 19], tile: "sand-boulder" },
    patches: [
      { at: [74, 12], radius: [10, 8], tile: "shallows" },
      { at: [76, 32], radius: [9, 7], tile: "shallows" },
      { at: [20, 14], radius: [8, 5], tile: "dune-grass" },
      { at: [26, 32], radius: [9, 5], tile: "dune-grass" },
    ],
    scatter: [{ tile: "palm-base", on: ["sand"], density: 0.02 }],
  },
  {
    id: "wealdwood",
    name: "Wealdwood",
    seed: 62,
    ground: "grass",
    border: "tree-base",
    trail: "path",
    hub: [44, 40],
    spring: [44, 60],
    cairn: { at: [47, 37], tile: "boulder" },
    patches: [
      { at: [22, 20], radius: [10, 7], tile: "fern-thicket" },
      { at: [66, 22], radius: [10, 7], tile: "fern-thicket" },
      { at: [24, 66], radius: [9, 6], tile: "fern-thicket" },
      { at: [64, 70], radius: [9, 6], tile: "horsetails" },
    ],
    scatter: [
      { tile: "tree-fern-base", on: ["grass"], density: 0.02 },
      { tile: "conifer-base", on: ["grass"], density: 0.015 },
    ],
  },
  {
    id: "longnight-forest",
    name: "Longnight Forest",
    seed: 63,
    ground: "needles",
    border: "granite",
    trail: "path",
    hub: [44, 22],
    cairn: { at: [47, 19], tile: "granite-boulder" },
    patches: [
      { at: [20, 14], radius: [9, 6], tile: "bracken" },
      { at: [68, 30], radius: [9, 6], tile: "bracken" },
    ],
    scatter: [
      { tile: "pine-base", on: ["needles"], density: 0.06 },
      { tile: "conifer-base", on: ["needles"], density: 0.02 },
    ],
  },
  {
    id: "hornfield",
    name: "Hornfield",
    seed: 64,
    ground: "grass",
    border: "conifer-base",
    trail: "path",
    hub: [44, 22],
    cairn: { at: [47, 19], tile: "grass-skull" },
    patches: [
      { at: [22, 14], radius: [11, 6], tile: "dry-grass" },
      { at: [64, 30], radius: [11, 6], tile: "dry-grass" },
      { at: [30, 32], radius: [6, 3], tile: "water" },
    ],
    scatter: [{ tile: "palm-base", on: ["grass"], density: 0.01 }],
  },
  {
    id: "flaming-cliffs",
    name: "Flaming Cliffs",
    seed: 65,
    ground: "dune",
    border: "sandstone",
    trail: "dune-trail",
    hub: [44, 22],
    cairn: { at: [47, 19], tile: "sandstone-boulder" },
    patches: [
      { at: [22, 14], radius: [9, 5], tile: "desert-scrub" },
      { at: [66, 30], radius: [9, 5], tile: "desert-scrub" },
      { at: [64, 10], radius: [6, 3], tile: "sandstone" },
    ],
    scatter: [{ tile: "sandstone-boulder", on: ["dune"], density: 0.01 }],
  },
  {
    id: "greatriver",
    name: "Greatriver",
    seed: 66,
    ground: "mud",
    border: "tree-base",
    trail: "path",
    hub: [40, 18],
    spring: [30, 24],
    cairn: { at: [43, 15], tile: "mud-skull" },
    patches: [
      { at: [20, 12], radius: [10, 6], tile: "reeds" },
      { at: [66, 32], radius: [10, 6], tile: "reeds" },
      { at: [62, 12], radius: [5, 3], tile: "water" },
    ],
    scatter: [{ tile: "tree-fern-base", on: ["mud"], density: 0.02 }],
  },
  {
    id: "titan-plains",
    name: "Titan Plains",
    seed: 67,
    ground: "clay",
    border: "mesa",
    trail: "red-trail",
    hub: [44, 22],
    cairn: { at: [47, 19], tile: "clay-heap" },
    patches: [
      { at: [22, 14], radius: [12, 6], tile: "dry-grass" },
      { at: [64, 28], radius: [12, 7], tile: "dry-grass" },
    ],
    scatter: [{ tile: "clay-boulder", on: ["clay"], density: 0.008 }],
  },
];

export function laramidiaSketches(): readonly ZoneBlueprint[] {
  return SKETCHES.map(sketched);
}

/** The shallow sea north of the Chalk Coast, pale over the chalk. */
function northernSeaway(): WildBlueprint {
  const id = "northern-seaway";
  const zone = new ZoneBuilder(...canvasOf(id), "water", 68)
    .blob([10, 40], [18, 8], "shallows", { roughness: 0.3 })
    .blob([60, 20], [5, 3], "shallows", { roughness: 0.3 })
    .blob([60, 20], [2, 1.2], "sand", { roughness: 0.2 });
  return { id, ground: "sand", tiles: zone.rows() };
}

/** The seaway south of the great river's mouth and the giants' plains. */
function southernSeaway(): WildBlueprint {
  const id = "southern-seaway";
  const zone = new ZoneBuilder(...canvasOf(id), "water", 69)
    .blob([30, 0], [40, 8], "shallows", { roughness: 0.3 })
    .blob([30, 0], [24, 4], "sand", { roughness: 0.3 })
    .blob([130, 24], [6, 3], "shallows", { roughness: 0.3 })
    .scatter("palm-base", { on: ["sand"], density: 0.05, clearance: 0 });
  return { id, ground: "sand", tiles: zone.rows() };
}

/** Bare red dunes south of the Flaming Cliffs, where nothing grows. */
function sandSea(): WildBlueprint {
  const id = "sand-sea";
  const zone = new ZoneBuilder(...canvasOf(id), "dune", 70)
    .blob([40, 6], [20, 5], "desert-scrub", { only: ["dune"] })
    .blob([70, 30], [6, 4], "sandstone", { roughness: 0.4 })
    .blob([16, 30], [5, 3], "sandstone", { roughness: 0.4 })
    .scatter("sandstone-boulder", { on: ["dune"], density: 0.015 });
  return { id, ground: "dune", tiles: zone.rows() };
}

export function laramidiaWilds(): readonly WildBlueprint[] {
  return [northernSeaway(), southernSeaway(), sandSea()];
}

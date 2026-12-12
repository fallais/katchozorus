import { WORLD } from "../../../src/content/world";
import { crossingsOf } from "../../../src/domain/world/continent";
import type { TileName } from "../tileset";
import type { WildBlueprint } from "./wilds";
import { canvasOf, crossing, crossTo, link, type ZoneBlueprint } from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

/**
 * How a Pangaea region is drawn until it is built in full: its kind of land, a ragged border, a few
 * patches and scattered features, and trails from every crossing meeting in the middle.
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
  /** Where the region's river rises, for a region the continent gives one. */
  readonly spring?: Point;
  /** Ways to maps that are not on the continent's grid, each down a trail to the given edge. */
  readonly gates?: readonly {
    readonly edge: "north" | "south";
    readonly at: number;
    readonly map: string;
    readonly spawn: string;
  }[];
}

const PANGAEA = WORLD.continents.find((continent) => continent.id === "pangaea");

function neighbours(id: string, kind: "trail" | "river"): readonly string[] {
  if (PANGAEA === undefined) throw new Error("Pangaea is not on the world");
  return crossingsOf(PANGAEA, id)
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
    zone.trail([sketch.spring, river.inward(4), river.beyond], { tile: "water", radius: 1.1 });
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
  const gates = (sketch.gates ?? []).map((gate) => {
    const outside = gate.edge === "north" ? -2 : zone.height + 1;
    zone.trail([[gate.at, outside], [gate.at, (outside + hub[1]) / 2], hub], {
      tile: sketch.trail,
      radius: 1,
    });
    return link(zone.exit(gate.edge, sketch.trail, gate.at), `from-${gate.map}`, {
      map: gate.map,
      spawn: gate.spawn,
    });
  });
  const { at, tile } = sketch.cairn;
  const under = zone.get(...at);
  if (under !== sketch.ground) throw new Error(`${id}: the cairn would stand on ${under}`);
  zone.put(tile, at);
  const links = ways.map((neighbour) => crossTo(zone, id, neighbour, sketch.trail));
  return {
    id,
    name: sketch.name,
    ground: sketch.ground,
    tiles: zone.rows(),
    spawns: [...links, ...gates].map((linked) => linked.spawn),
    warps: [...links, ...gates].map((linked) => linked.warp),
    signs: [{ x: at[0], y: at[1], textKey: `${id}.cairn` }],
    rests: [],
    characters: [],
    areas: [],
  };
}

const SKETCHES: readonly Sketch[] = [
  {
    id: "cinder-gate",
    cairn: { at: [47, 56], tile: "ash-boulder" },
    name: "Cinder Gate",
    seed: 41,
    ground: "ash",
    border: "rock-wall",
    trail: "cinder",
    hub: [44, 52],
    gates: [{ edge: "south", at: 44, map: "smoke-road", spawn: "from-cinder-gate" }],
    patches: [
      { at: [44, 36], radius: [5, 4], tile: "rock-wall" },
      { at: [22, 28], radius: [10, 6], tile: "ash-scrub" },
      { at: [64, 66], radius: [10, 6], tile: "ash-scrub" },
      { at: [26, 70], radius: [8, 5], tile: "ash-scrub" },
    ],
    scatter: [{ tile: "ash-boulder", on: ["ash"], density: 0.01 }],
  },
  {
    id: "redbed-flats",
    cairn: { at: [46, 24], tile: "red-boulder" },
    name: "Redbed Flats",
    seed: 42,
    ground: "red-earth",
    border: "mesa",
    trail: "red-trail",
    hub: [44, 20],
    spring: [36, 30],
    patches: [
      { at: [18, 12], radius: [9, 5], tile: "dry-brush" },
      { at: [66, 30], radius: [10, 5], tile: "dry-brush" },
      { at: [56, 10], radius: [7, 4], tile: "dry-brush" },
    ],
    scatter: [
      { tile: "red-boulder", on: ["red-earth"], density: 0.01 },
      { tile: "skull", on: ["red-earth"], density: 0.003 },
    ],
  },
  {
    id: "monsoon-fens",
    cairn: { at: [40, 18], tile: "mud-skull" },
    name: "Monsoon Fens",
    seed: 43,
    ground: "mud",
    border: "tree-base",
    trail: "path",
    hub: [44, 22],
    patches: [
      { at: [20, 14], radius: [10, 6], tile: "reeds" },
      { at: [66, 32], radius: [9, 6], tile: "reeds" },
      { at: [30, 32], radius: [6, 3], tile: "water" },
      { at: [64, 12], radius: [5, 3], tile: "water" },
    ],
    scatter: [
      { tile: "tree-fern-base", on: ["mud"], density: 0.03 },
      { tile: "mud-skull", on: ["mud"], density: 0.003 },
    ],
  },
  {
    id: "tethys-shallows",
    cairn: { at: [39, 16], tile: "sand-boulder" },
    name: "Tethys Shallows",
    seed: 44,
    ground: "sand",
    border: "water",
    trail: "path",
    hub: [36, 20],
    patches: [
      { at: [66, 28], radius: [18, 10], tile: "shallows" },
      { at: [70, 30], radius: [8, 5], tile: "water" },
      { at: [22, 10], radius: [8, 4], tile: "shallows" },
    ],
    scatter: [
      { tile: "palm-base", on: ["sand"], density: 0.03 },
      { tile: "sand-tufts", on: ["sand"], density: 0.04 },
    ],
  },
  {
    id: "panthalassa-reach",
    cairn: { at: [43, 22], tile: "sand-boulder" },
    name: "Panthalassa Reach",
    seed: 45,
    ground: "clay",
    border: "limestone",
    trail: "path",
    hub: [40, 18],
    spring: [56, 26],
    patches: [
      { at: [18, 30], radius: [10, 6], tile: "dry-grass" },
      { at: [70, 12], radius: [8, 5], tile: "dry-grass" },
    ],
    scatter: [
      { tile: "sand-boulder", on: ["clay"], density: 0.01 },
      { tile: "dead-tree-base", on: ["clay"], density: 0.01 },
    ],
  },
  {
    id: "dry-heart",
    cairn: { at: [41, 16], tile: "sandstone-boulder" },
    name: "The Dry Heart",
    seed: 46,
    ground: "dune",
    border: "sandstone",
    trail: "dune-trail",
    hub: [44, 20],
    patches: [
      { at: [44, 32], radius: [9, 4], tile: "salt-crust" },
      { at: [18, 30], radius: [9, 5], tile: "desert-scrub" },
      { at: [68, 12], radius: [9, 5], tile: "desert-scrub" },
    ],
    scatter: [{ tile: "sandstone-boulder", on: ["dune"], density: 0.01 }],
  },
  {
    id: "fernwall-highlands",
    cairn: { at: [43, 16], tile: "boulder" },
    name: "Fernwall Highlands",
    seed: 47,
    ground: "grass",
    border: "granite",
    trail: "path",
    hub: [40, 20],
    patches: [
      { at: [18, 12], radius: [10, 6], tile: "fern-thicket" },
      { at: [64, 30], radius: [10, 6], tile: "fern-thicket" },
    ],
    scatter: [
      { tile: "tree-fern-base", on: ["grass"], density: 0.04 },
      { tile: "conifer-base", on: ["grass"], density: 0.02 },
    ],
  },
];

/** Pangaea's regions, sketched until each is built in full. */
export function pangaeaSketches(): readonly ZoneBlueprint[] {
  return SKETCHES.map(sketched);
}

/** The world ocean west of the Reach, shoaling where the Reach's river runs out to it. */
function panthalassa(): WildBlueprint {
  const id = "panthalassa";
  const zone = new ZoneBuilder(...canvasOf(id), "water", 48);
  const river = crossing(zone, id, "panthalassa-reach", "river");
  zone
    .blob([river.at, 0], [14, 5], "shallows", { roughness: 0.3 })
    .blob([20, 24], [4, 2], "shallows", { roughness: 0.3 });
  return { id, ground: "sand", tiles: zone.rows() };
}

/** A dried lake bed south of Redbed, where its river sinks into the salt. */
function saltPans(): WildBlueprint {
  const id = "salt-pans";
  const zone = new ZoneBuilder(...canvasOf(id), "salt-crust", 49);
  const river = crossing(zone, id, "redbed-flats", "river");
  zone
    .blob([70, 30], [14, 9], "dune", { roughness: 0.4 })
    .blob([12, 34], [10, 7], "dune", { roughness: 0.4 })
    .blob([river.at + 2, 9], [6, 3], "mud", { roughness: 0.4 })
    .trail([river.beyond, river.inward(5)], { tile: "water", radius: 1.1 })
    .scatter("sandstone-boulder", { on: ["dune"], density: 0.02 });
  return { id, ground: "dune", tiles: zone.rows() };
}

/** The warm Tethys, open sea east of the shallows. */
function tethysSea(): WildBlueprint {
  const id = "tethys-sea";
  const zone = new ZoneBuilder(...canvasOf(id), "water", 50)
    .blob([0, 0], [22, 10], "shallows", { roughness: 0.3 })
    .blob([50, 46], [7, 4], "shallows", { roughness: 0.3 })
    .blob([50, 46], [3, 2], "sand", { roughness: 0.2 })
    .scatter("palm-base", { on: ["sand"], density: 0.2, clearance: 0 });
  return { id, ground: "sand", tiles: zone.rows() };
}

export function pangaeaWilds(): readonly WildBlueprint[] {
  return [panthalassa(), saltPans(), tethysSea()];
}

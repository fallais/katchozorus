import type { TileName } from "../tileset";
import { PAGE_STAIR_ID } from "./pageStair";
import { HUT, PREFAB_LEGEND } from "./prefabs";
import {
  canvasOf,
  crossing,
  crossTo,
  placeBlueprint,
  placeGatherSpots,
  type ZoneBlueprint,
} from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "stillwater-lagoon";
/** Drawn for a 60×40 map, centred across; the sea keeps the north edge. */
const ORIGIN: Point = [14, 0];

/** Top-left corner of Flatstone's limestone shelf, open to the east. */
const CAMP: Point = [3, 26];
const at = (dx: number, dy: number): Point => [CAMP[0] + dx, CAMP[1] + dy];

const LEGEND: Readonly<Record<string, TileName>> = {
  ...PREFAB_LEGEND,
  L: "limestone",
  s: "slabs",
};

const FLATSTONE = [
  "LLLLLLLLLLLLLLLLL",
  "Lssssssssssssssss",
  "Lssssssssssssssss",
  "Lssssssssssssssss",
  "Lssssssssssssssss",
  "Lssssssssssssssss",
  "Lssssssssssssssss",
  "Lssssssssssssssss",
  "Lssssssssssssssss",
  "LLLLLLLLLLLLLLLLL",
];

/** The split stones Flatstone keeps, propped in a row along the shelf's back wall. */
const SLABS: readonly (readonly [Point, string])[] = [
  [at(2, 8), "flatstone.slab-bird"],
  [at(4, 8), "flatstone.slab-fish"],
  [at(6, 8), "flatstone.slab-crawler"],
];

/** Where the rockfall closes the lagoon's only channel to the sea. */
const GATE_X = 33;

/** A flat rock on the east shore, over the stillest water, where the dead lie whole. */
const BITTER_ROCK: Point = [44, 17];

/** Where a digger has cut into the page stone, at the reef's north-west foot. */
const STAIR_MOUTH: Point = [-3, 3];
const STAIR_FOOT: Point = [STAIR_MOUTH[0], STAIR_MOUTH[1] + 1];

/** The tiles of row `y` from `from` to `to`, inclusive. */
const span = (from: number, to: number, y: number): Point[] =>
  Array.from({ length: to - from + 1 }, (_, i): Point => [from + i, y]);

/**
 * A still, salty lagoon behind a limestone reef, with Flatstone's stone-readers on a shelf by its
 * southern shore. Its one channel to the sea, the Reef Gate, has been buried by a rockfall.
 */
export function stillwaterLagoon(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "grass", 8, ORIGIN);
  const toGreypine = crossing(zone, ID, "greypine-heights", "trail");
  const outflow = crossing(zone, ID, "greypine-heights", "river");
  zone
    .border("conifer-base", 2, 3)
    .blob([30, -4], [44, 9], "limestone", { roughness: 0.2 })
    .blob([30, -7], [46, 9], "water", { roughness: 0.15 })
    .blob([28, 16], [21, 10], "sand", { roughness: 0.2 })
    .blob([28, 16], [17, 7.5], "shallows", { roughness: 0.25 })
    .blob([28, 16], [14, 5.5], "water", { roughness: 0.3 })
    .blob([21, 15], [2.5, 1.5], "sand", { only: ["water"], roughness: 0.1 })
    .blob([37, 17], [2, 1.2], "sand", { only: ["water"], roughness: 0.1 })
    .trail([[40, 17], [42, 25], [39, 34], outflow.inward(4), outflow.beyond], {
      tile: "water",
      radius: 1.1,
      fray: { tile: "sand-tufts", on: ["grass"] },
    })
    .blob([47, 29], [7, 4], "fern-thicket", { only: ["grass"] })
    .blob([6, 15], [4, 5], "fern-thicket", { only: ["grass"] })
    .blob([53, 14], [4, 4], "fern-thicket", { only: ["grass"] })
    .blob([24, 26], [5, 2], "reeds", { only: ["grass", "sand"] })
    .trail(
      [
        [28, 13],
        [31, 10],
        [GATE_X, 9],
      ],
      { tile: "water", radius: 1.2 },
    )
    .put("water", ...span(GATE_X - 1, GATE_X + 1, 2), ...span(GATE_X - 1, GATE_X + 1, 3))
    .put("limestone", ...span(GATE_X - 6, GATE_X + 6, 4))
    .put("sand-boulder", ...span(GATE_X - 1, GATE_X + 1, 5))
    .put("shallows", ...[6, 7, 8].flatMap((y) => span(GATE_X - 1, GATE_X + 1, y)))
    .put("palm-base", [21, 15], [37, 17])
    .put("sand-boulder", BITTER_ROCK);

  const trail = {
    tile: "path",
    radius: 0.9,
    fray: { tile: "trail-fray", on: ["grass", "fern-thicket", "reeds"] },
    keep: ["sand", "sand-tufts"],
  } as const;
  zone.trail([toGreypine.beyond, toGreypine.inward(3), [31, 35], [27, 31], [21, 30]], trail).trail(
    [
      [31, 34],
      [35, 29],
      [38, 25],
    ],
    { ...trail, radius: 0.7 },
  );

  zone
    .stamp(CAMP, FLATSTONE, LEGEND)
    .stamp(at(2, 1), HUT, LEGEND)
    .stamp(at(8, 1), HUT, LEGEND)
    .put("campfire", at(13, 5))
    .put("fossil-slab", ...SLABS.map(([point]) => point))
    .put("sign", [22, 28])
    .reserve([21, 27], [3, 3])
    .reserve([GATE_X - 3, 2], [7, 8]);

  zone
    .scatter("palm-base", { on: ["sand"], density: 0.05 })
    .scatter("sand-boulder", { on: ["sand"], density: 0.008 })
    .scatter("conifer-base", { on: ["grass"], density: 0.05 })
    .scatter("cycad", { on: ["grass"], density: 0.025 })
    .scatter("tree-fern-base", { on: ["grass"], density: 0.02 })
    .scatter("ferns", { on: ["grass"], density: 0.06, clearance: 0 })
    .scatter("sand-tufts", { on: ["sand"], density: 0.08, clearance: 0 });

  const south = crossTo(zone, ID, "greypine-heights", "path");
  const fire = at(13, 5);
  const gather = placeGatherSpots(
    zone,
    [south.spawn.x, south.spawn.y],
    [
      {
        node: "horsetail-bed",
        near: [20, 20],
        on: ["grass", "sand"],
        beside: ["water", "shallows"],
      },
      {
        node: "horsetail-bed",
        near: [42, 30],
        on: ["grass", "sand"],
        beside: ["water", "shallows"],
      },
      { node: "cone-flower", near: [48, 10], on: ["grass"], beside: ["cycad"] },
      { node: "page-stone-ledge", near: [12, 5], on: ["grass"], beside: ["limestone"] },
      { node: "page-stone-ledge", near: [19, 5], on: ["grass"], beside: ["limestone"] },
      { node: "page-stone-ledge", near: [49, 6], on: ["grass"], beside: ["limestone"] },
    ],
  );
  // Cut into the reef once everything else is placed, so nothing on the shore moves for it.
  zone.put("cave-mouth", STAIR_MOUTH);

  return placeBlueprint(
    {
      id: ID,
      name: "Stillwater Lagoon",
      encounterTable: "stillwater-lagoon",
      ground: "slabs",
      tiles: zone.rows(),
      spawns: [
        south.spawn,
        { name: `from-${PAGE_STAIR_ID}`, x: STAIR_FOOT[0], y: STAIR_FOOT[1], facing: "down" },
      ],
      warps: [
        south.warp,
        {
          x: STAIR_MOUTH[0],
          y: STAIR_MOUTH[1],
          width: 1,
          height: 1,
          targetMap: PAGE_STAIR_ID,
          targetSpawn: `from-${ID}`,
        },
      ],
      signs: [
        { x: 22, y: 28, textKey: "flatstone.camp" },
        { x: at(10, 3)[0], y: at(10, 3)[1], textKey: "flatstone.maren" },
        { x: fire[0], y: fire[1], textKey: "flatstone.fire" },
        ...SLABS.map(([[x, y], textKey]) => ({ x, y, textKey })),
        { x: GATE_X + 1, y: 5, textKey: "stillwater.gate" },
        { x: BITTER_ROCK[0], y: BITTER_ROCK[1], textKey: "stillwater.bitter" },
      ],
      rests: [{ x: at(4, 3)[0], y: at(4, 3)[1], textKey: "flatstone.hut" }],
      characters: [
        { character: "maren", x: at(10, 6)[0], y: at(10, 6)[1], facing: "down" },
        {
          character: "rusk",
          x: STAIR_FOOT[0],
          y: STAIR_FOOT[1],
          facing: "down",
          leavesAfter: "the-first-hand",
        },
      ],
      setBattles: [
        {
          setBattle: "trapped-liopleurodon",
          x: GATE_X - 1,
          y: 7,
          width: 2,
          height: 1,
          facing: "right",
        },
      ],
      gatherSpots: gather,
      areas: [
        { name: "Flatstone", x: CAMP[0] - 1, y: CAMP[1] - 1, width: 21, height: 12 },
        { name: "Reef Gate", x: GATE_X - 9, y: 2, width: 19, height: 9 },
        { name: "Bitter Shallows", x: 40, y: 12, width: 11, height: 10 },
      ],
    },
    zone,
  );
}

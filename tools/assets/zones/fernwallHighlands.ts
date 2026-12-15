import { HUT, OUTCROP, PREFAB_LEGEND } from "./prefabs";
import { FIRST_WALL_ID } from "./firstWall";
import {
  canvasOf,
  crossing,
  crossTo,
  placeGatherSpots,
  type ZoneArea,
  type ZoneBlueprint,
} from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "fernwall-highlands";

/** Top-left corner of the Highnest palisade, with gates north to the wall, east and south. */
const CAMP: Point = [23, 20];
const at = (dx: number, dy: number): Point => [CAMP[0] + dx, CAMP[1] + dy];

/** A village: three huts round a fire, inside a palisade that keeps the hatchlings out. */
const HIGHNEST = [
  "#######===#####",
  "#=============#",
  "#=============#",
  "#=============#",
  "#=============#",
  "#==============",
  "#==============",
  "#==============",
  "#=============#",
  "#=============#",
  "#=============#",
  "#=============#",
  "#######===#####",
] as const;
const TERUS_HUT = at(1, 1);
const HUTS: readonly Point[] = [at(9, 1), at(1, 8)];
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE = at(10, 9);
const HIGHNEST_SIGN = at(5, 14);

/** The rock under the ridge where the oldest painted wall is, in a cave behind its mouth. */
const OUTCROP_AT: Point = [42, 6];
const CAVE_MOUTH: Point = [OUTCROP_AT[0] + 2, OUTCROP_AT[1] + 2];

/** The giants have laid on these two slopes for longer than anyone has painted. */
const OLDEST_SLOPE: Point = [14, 11];
const HATCHLING_SLOPE: Point = [68, 10];
const OLDEST_NESTS: readonly Point[] = [
  [9, 9],
  [13, 8],
  [18, 10],
  [11, 13],
  [16, 14],
];
const HATCHLING_NESTS: readonly Point[] = [
  [63, 8],
  [67, 7],
  [72, 9],
  [65, 12],
  [70, 13],
];
/** The nest the old bull lies down beside, at the top of the oldest slope. */
const BULLS_NEST: Point = [13, 8];
/** Where the great red jaw comes up the slope at the nest. */
const RED_JAW: Point = [BULLS_NEST[0], BULLS_NEST[1] + 2];

const RED_FERNS: Point = [62, 34];
const COLD_TARN: Point = [12, 33];

/** The end of the long-necks' road: high fern country on granite, round the giants' oldest nests. */
export function fernwallHighlands(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "grass", 57);
  const toDryHeart = crossing(zone, ID, "dry-heart", "trail");
  const toReach = crossing(zone, ID, "panthalassa-reach", "trail");
  const onGrass = { only: ["grass"] } as const;
  zone
    .border("granite", 2, 3)
    .blob([44, 2], [16, 3], "granite", { roughness: 0.3 })
    .blob([80, 30], [5, 4], "granite", { roughness: 0.4 })
    .blob([COLD_TARN[0] - 1, COLD_TARN[1] + 1], [10, 6], "granite", { roughness: 0.3 })
    .blob(COLD_TARN, [5, 2.6], "grass", { only: ["granite"], roughness: 0.2 })
    .blob(COLD_TARN, [3.5, 2], "water", { roughness: 0.2 })
    .blob([17, 30], [5, 3], "bracken", onGrass)
    .blob([20, 38], [6, 3], "bracken", onGrass)
    .blob(OLDEST_SLOPE, [10, 6], "fern-thicket", onGrass)
    .blob(HATCHLING_SLOPE, [10, 5], "fern-thicket", onGrass)
    .blob(RED_FERNS, [11, 5], "fern-thicket", onGrass)
    .blob([50, 15], [5, 3], "fern-thicket", onGrass)
    .blob([78, 38], [6, 3], "bracken", onGrass);

  const trail = {
    tile: "path",
    radius: 1,
    keep: ["water"],
    fray: { tile: "trail-fray", on: ["grass", "fern-thicket", "bracken"] },
  } as const;
  const branch = { ...trail, radius: 0.8 } as const;
  zone
    .trail(
      [toDryHeart.beyond, toDryHeart.inward(4), [72, 20], [58, 22], [48, 25], at(15, 6)],
      trail,
    )
    .trail([at(8, 13), [31, 37], toReach.inward(3), toReach.beyond], trail)
    .trail([at(8, -1), [32, 15], [38, 12], [CAVE_MOUTH[0], CAVE_MOUTH[1] + 2]], trail)
    .trail(
      [
        [33, 14],
        [26, 12],
        [OLDEST_SLOPE[0] + 6, OLDEST_SLOPE[1] + 1],
      ],
      branch,
    )
    .trail(
      [
        [66, 21],
        [67, 16],
        [HATCHLING_SLOPE[0], HATCHLING_SLOPE[1] + 3],
      ],
      branch,
    )
    .trail(
      [
        [52, 24],
        [56, 29],
        [RED_FERNS[0] - 6, RED_FERNS[1] - 2],
      ],
      branch,
    )
    .trail(
      [
        [31, 36],
        [22, 35],
        [COLD_TARN[0] + 5, COLD_TARN[1]],
      ],
      branch,
    );

  zone.stamp(CAMP, HIGHNEST, PREFAB_LEGEND);
  for (const hut of [TERUS_HUT, ...HUTS]) zone.stamp(hut, HUT, PREFAB_LEGEND);
  zone
    .stamp(OUTCROP_AT, OUTCROP, PREFAB_LEGEND)
    .put("path", [CAVE_MOUTH[0], CAVE_MOUTH[1] + 1])
    .put("campfire", FIRE)
    .put("sign", HIGHNEST_SIGN)
    .reserve([HIGHNEST_SIGN[0] - 1, HIGHNEST_SIGN[1] - 1], [3, 3])
    .put("nest", ...OLDEST_NESTS, ...HATCHLING_NESTS)
    .put("grass", [RED_JAW[0] - 1, RED_JAW[1]], RED_JAW, [RED_JAW[0] + 1, RED_JAW[1]])
    .reserve([BULLS_NEST[0] - 2, BULLS_NEST[1] - 1], [5, 4]);

  zone
    .scatter("tree-fern-base", { on: ["grass"], density: 0.045 })
    .scatter("conifer-base", { on: ["grass"], density: 0.02, clearance: 2 })
    .scatter("boulder", { on: ["grass"], density: 0.008 })
    .scatter("ferns", { on: ["grass"], density: 0.05, clearance: 0 });

  const east = crossTo(zone, ID, "dry-heart", "path");
  const south = crossTo(zone, ID, "panthalassa-reach", "path");
  const gather = placeGatherSpots(
    zone,
    [south.spawn.x, south.spawn.y],
    [
      { node: "fern-patch", near: [22, 16], on: ["grass", "ferns"] },
      { node: "fern-patch", near: [58, 14], on: ["grass", "ferns"] },
      { node: "cone-flower", near: [46, 31], on: ["grass", "ferns"] },
      { node: "cone-flower", near: [74, 26], on: ["grass", "ferns"] },
      { node: "forkfern-bush", near: [40, 36], on: ["grass", "ferns"] },
      { node: "flint-nodule", near: [6, 28], on: ["grass"], beside: ["granite"] },
      { node: "flint-nodule", near: [54, 6], on: ["grass"], beside: ["granite"] },
      { node: "amber-seam", near: [76, 34], on: ["grass"], beside: ["conifer-base"] },
    ],
  );

  const point = ([x, y]: Point) => ({ x, y });
  const sign = (spot: Point, textKey: string) => ({ ...point(spot), textKey });
  const around = (name: string, [x, y]: Point, [width, height]: Point): ZoneArea => ({
    name,
    x: x - Math.floor(width / 2),
    y: y - Math.floor(height / 2),
    width,
    height,
  });
  return {
    id: ID,
    name: "Fernwall Highlands",
    encounterTable: ID,
    ground: "grass",
    tiles: zone.rows(),
    spawns: [
      east.spawn,
      south.spawn,
      { name: `from-${FIRST_WALL_ID}`, x: CAVE_MOUTH[0], y: CAVE_MOUTH[1] + 1, facing: "down" },
    ],
    warps: [
      east.warp,
      south.warp,
      {
        ...point(CAVE_MOUTH),
        width: 1,
        height: 1,
        targetMap: FIRST_WALL_ID,
        targetSpawn: `from-${ID}`,
      },
    ],
    signs: [
      sign(HIGHNEST_SIGN, "highnest.camp"),
      sign(FIRE, "highnest.fire"),
      ...HUTS.map((hut) => sign(hutDoor(hut), "highnest.hut")),
      sign(BULLS_NEST, "fernwall.oldest-nest"),
      sign([COLD_TARN[0] + 4, COLD_TARN[1]], "fernwall.tarn"),
    ],
    rests: [sign(hutDoor(TERUS_HUT), "highnest.shelter")],
    characters: [
      { character: "teru", ...point(at(11, 10)), facing: "left" },
      { character: "nilo", ...point(at(5, 5)), facing: "down" },
    ],
    setBattles: [
      {
        setBattle: "oldest-slope-erythrosuchus",
        x: RED_JAW[0] - 1,
        y: RED_JAW[1],
        width: 3,
        height: 1,
        facing: "right",
      },
    ],
    gatherSpots: gather,
    areas: [
      { name: "Highnest", x: CAMP[0] - 1, y: CAMP[1] - 1, width: 17, height: 16 },
      around("Oldest Slope", OLDEST_SLOPE, [22, 12]),
      around("Hatchling Slope", HATCHLING_SLOPE, [22, 12]),
      around("Red Ferns", RED_FERNS, [24, 12]),
      around("Tarn Ledges", COLD_TARN, [18, 12]),
    ],
  };
}

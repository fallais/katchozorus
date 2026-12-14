import type { TileName } from "../tileset";
import { PREFAB_LEGEND } from "./prefabs";
import {
  canvasOf,
  crossing,
  crossTo,
  placeGatherSpots,
  type ZoneArea,
  type ZoneBlueprint,
} from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "tethys-shallows";

/** Stilt huts stand over deep water on posts, their floors joined by boardwalks. */
const LEGEND: Readonly<Record<string, TileName>> = {
  ...PREFAB_LEGEND,
  "|": "stilts",
  "=": "boardwalk",
};

/** A hut five tiles wide on stilts; its door opens onto the boardwalk two tiles in from the left. */
const STILT_HUT = ["<^^^>", "<^^^>", "WoDoW", "|===|"] as const;

/** Where the boardwalk leaves the beach, running east two tiles wide over the water. */
const LANDING: Point = [27, 20];
const WALK_Y = LANDING[1];
const BOARDWALK_END = 60;
/** The platform at the far end, where Pesa watches the beds. */
const PLATFORM: Point = [BOARDWALK_END, 17];
const PLATFORM_SIZE: Point = [6, 7];
/** Each hut's top-left corner; their stilts stand on the row above the boardwalk. */
const PESAS_HUT: Point = [36, LANDING[1] - 4];
const HUTS: readonly Point[] = [
  [43, LANDING[1] - 4],
  [50, LANDING[1] - 4],
];
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
/** Lomi mends nets on the boardwalk, between the huts. */
const LOMI: Point = [48, WALK_Y + 1];

/** The shellfish beds under the village, and the old outer beds on the reef past its end. */
const INNER_BEDS: Point = [41, 28];
const OUTER_BEDS: Point = [73, 8];

/** A warm, shallow sea off a palm beach, with Stilthaven standing out over the water. */
export function tethysShallows(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "sand", 53);
  const toFens = crossing(zone, ID, "monsoon-fens", "trail");
  zone
    .border("palm-base", 2, 3)
    .blob([68, 26], [44, 32], "shallows", { roughness: 0.25 })
    .blob([75, 26], [40, 28], "water", { roughness: 0.25 })
    .blob([14, 44], [16, 5], "shallows", { roughness: 0.3 })
    .blob([16, 34], [8, 4], "sand-tufts", { only: ["sand"] })
    .blob([12, 10], [7, 4], "sand-tufts", { only: ["sand"] })
    .blob(INNER_BEDS, [11, 3.5], "shallows", { roughness: 0.25 })
    .blob(INNER_BEDS, [8, 2.5], "shell-bed", { roughness: 0.3 })
    .blob(OUTER_BEDS, [11, 5.5], "shallows", { roughness: 0.25 })
    .blob(OUTER_BEDS, [8, 3.5], "shell-bed", { roughness: 0.3 });

  zone
    .trail([toFens.beyond, toFens.inward(4), [16, 22], LANDING], {
      tile: "path",
      radius: 1,
    })
    .trail(
      [
        [PLATFORM[0] + 4, PLATFORM[1] - 1],
        [66, 12],
        [OUTER_BEDS[0] - 4, OUTER_BEDS[1] + 2],
      ],
      { tile: "shallows", radius: 1.2, keep: ["shell-bed"] },
    );

  for (let x = LANDING[0]; x < BOARDWALK_END; x += 1) {
    zone.put("boardwalk", [x, WALK_Y], [x, WALK_Y + 1]);
  }
  const [platformWidth, platformHeight] = PLATFORM_SIZE;
  for (let dy = 0; dy < platformHeight; dy += 1) {
    for (let dx = 0; dx < platformWidth; dx += 1) {
      zone.put("boardwalk", [PLATFORM[0] + dx, PLATFORM[1] + dy]);
    }
  }
  for (const hut of [PESAS_HUT, ...HUTS]) zone.stamp(hut, STILT_HUT, LEGEND);
  zone
    .put("sign", [LANDING[0] - 2, LANDING[1] - 1])
    .reserve([LANDING[0] - 4, LANDING[1] - 3], [6, 7]);

  zone
    .scatter("palm-base", { on: ["sand"], density: 0.04 })
    .scatter("sand-boulder", { on: ["sand"], density: 0.008 })
    .scatter("sand-tufts", { on: ["sand"], density: 0.05, clearance: 0 });

  const west = crossTo(zone, ID, "monsoon-fens", "path");
  const gather = placeGatherSpots(
    zone,
    [west.spawn.x, west.spawn.y],
    [
      { node: "fern-patch", near: [10, 16], on: ["sand", "sand-tufts"], beside: ["palm-base"] },
      { node: "fern-patch", near: [14, 34], on: ["sand", "sand-tufts"], beside: ["palm-base"] },
      { node: "flint-nodule", near: [20, 8], on: ["sand"], beside: ["palm-base"] },
      { node: "forkfern-bush", near: [26, 24], on: ["sand", "sand-tufts"], beside: ["palm-base"] },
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
    name: "Tethys Shallows",
    encounterTable: ID,
    ground: "sand",
    tiles: zone.rows(),
    spawns: [west.spawn],
    warps: [west.warp],
    signs: [
      sign([LANDING[0] - 2, LANDING[1] - 1], "stilthaven.camp"),
      ...HUTS.map((hut) => sign(hutDoor(hut), "stilthaven.hut")),
    ],
    rests: [sign(hutDoor(PESAS_HUT), "stilthaven.shelter")],
    characters: [
      { character: "pesa", ...point([PLATFORM[0] + 3, PLATFORM[1] + 4]), facing: "down" },
      { character: "lomi", ...point(LOMI), facing: "up" },
    ],
    gatherSpots: gather,
    areas: [
      {
        name: "Stilthaven",
        x: PESAS_HUT[0] - 1,
        y: PESAS_HUT[1] - 1,
        width: BOARDWALK_END + platformWidth - PESAS_HUT[0] + 2,
        height: PLATFORM[1] + platformHeight - PESAS_HUT[1] + 2,
      },
      around("Inner Beds", INNER_BEDS, [24, 7]),
      around("Outer Beds", OUTER_BEDS, [24, 12]),
    ],
  };
}

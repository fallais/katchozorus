import { HUT, PREFAB_LEGEND } from "./prefabs";
import { canvasOf, crossTo, crossing, placeGatherSpots, type ZoneBlueprint } from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "scale-forest";

/** Hollowlog, a hamlet of two huts in a gap where one great tree came down. */
const OONAS_HUT: Point = [30, 9];
const LORNS_HUT: Point = [40, 9];
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE: Point = [37, 16];
const HOLLOWLOG_SIGN: Point = [47, 17];
const LORN_AT: Point = [49, 20];
/** The fallen trunk the hamlet is named after, just south of its fire. */
const GREAT_LOG: readonly Point[] = [30, 31, 32, 33, 34, 35].map((x): Point => [x, 20]);
const GREAT_LOG_END: Point = [36, 20];

const WING_POOLS: Point = [17, 31];
const FALLEN_GIANTS: Point = [66, 34];
/** Where the road-maker lies across its own track. */
const ROAD_MAKER: Point = [56, 31];
const DRY_RISE: Point = [76, 10];
const STUMP: Point = [79, 9];

/** The coal forest: trees with scales, air thick enough to carry wings as long as an arm. */
export function scaleForest(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "needles", 83);
  const toRedShore = crossing(zone, ID, "old-red-shore", "trail");

  const onFloor = { only: ["needles"] } as const;
  zone
    .border("scale-tree-base", 2, 3)
    .blob([24, 22], [8, 3], "fern-thicket", onFloor)
    .blob([64, 20], [8, 4], "fern-thicket", onFloor)
    .blob([48, 36], [6, 4], "fern-thicket", onFloor)
    .blob(WING_POOLS, [14, 9], "mud", { ...onFloor, roughness: 0.3 })
    .blob(WING_POOLS, [11, 7], "fern-thicket", { only: ["mud"] })
    .blob([WING_POOLS[0] - 5, WING_POOLS[1] + 1], [5, 3], "shallows", { roughness: 0.3 })
    .blob([WING_POOLS[0] - 5, WING_POOLS[1] + 1], [3, 1.6], "water", { roughness: 0.2 })
    .blob([WING_POOLS[0] + 6, WING_POOLS[1] + 3], [5, 2.6], "shallows", { roughness: 0.3 })
    .blob([WING_POOLS[0] + 6, WING_POOLS[1] + 3], [3, 1.3], "water", { roughness: 0.2 })
    .blob(FALLEN_GIANTS, [14, 7], "fern-thicket", onFloor)
    .blob(DRY_RISE, [9, 6], "bracken", onFloor);

  const trail = { tile: "path", radius: 1 } as const;
  const narrow = { tile: "path", radius: 0.7 } as const;
  zone
    .trail(
      [toRedShore.beyond, toRedShore.inward(4), [57, 11], [50, 16], [FIRE[0] + 2, FIRE[1] + 1]],
      trail,
    )
    .trail(
      [
        [FIRE[0] - 2, FIRE[1] + 1],
        [28, 18],
        [24, 23],
        [20, 26],
      ],
      narrow,
    )
    .trail(
      [
        [50, 16],
        [53, 23],
        [ROAD_MAKER[0] - 1, ROAD_MAKER[1] - 2],
      ],
      narrow,
    )
    .trail(
      [
        [57, 11],
        [64, 13],
        [72, 12],
        [STUMP[0] - 1, STUMP[1] + 1],
      ],
      narrow,
    )
    .blob(FIRE, [6, 2.5], "path", onFloor);

  zone
    .stamp(OONAS_HUT, HUT, PREFAB_LEGEND)
    .stamp(LORNS_HUT, HUT, PREFAB_LEGEND)
    .put("campfire", FIRE)
    .put("needle-sign", HOLLOWLOG_SIGN)
    .put("scale-trunk", ...GREAT_LOG)
    .put("scale-log", GREAT_LOG_END)
    .reserve([29, 19], [9, 4])
    .put("scale-stump", STUMP)
    .put("needles", ROAD_MAKER, [ROAD_MAKER[0] + 1, ROAD_MAKER[1]])
    .reserve([HOLLOWLOG_SIGN[0] - 1, HOLLOWLOG_SIGN[1] - 1], [3, 3])
    .reserve([FIRE[0] - 3, FIRE[1] - 2], [7, 5])
    .reserve([LORN_AT[0] - 1, LORN_AT[1] - 1], [3, 4])
    .reserve([STUMP[0] - 1, STUMP[1] - 1], [3, 3])
    .reserve([ROAD_MAKER[0] - 1, ROAD_MAKER[1] - 1], [4, 3]);

  zone
    .scatter("scale-log", { on: ["fern-thicket"], density: 0.09, within: [50, 25, 33, 17] })
    .scatter("scale-tree-base", { on: ["needles"], density: 0.13 })
    .scatter("scale-tree-base", { on: ["fern-thicket"], density: 0.05 })
    .scatter("scale-stump", { on: ["needles"], density: 0.008 });

  const north = crossTo(zone, ID, "old-red-shore", "path");
  const gather = placeGatherSpots(
    zone,
    [north.spawn.x, north.spawn.y],
    [
      { node: "horsetail-bed", near: [26, 30], on: ["mud", "needles", "fern-thicket"] },
      { node: "horsetail-bed", near: [12, 24], on: ["mud", "needles", "fern-thicket"] },
      { node: "fern-patch", near: [44, 26], on: ["needles", "fern-thicket"] },
      { node: "fern-patch", near: [70, 20], on: ["needles", "fern-thicket"] },
      { node: "shale-bank", near: [70, 5], on: ["needles", "bracken"] },
    ],
  );

  const point = ([x, y]: Point) => ({ x, y });
  const sign = (spot: Point, textKey: string) => ({ ...point(spot), textKey });
  return {
    id: ID,
    name: "The Scale Forest",
    encounterTable: ID,
    ground: "needles",
    tiles: zone.rows(),
    spawns: [north.spawn],
    warps: [north.warp],
    signs: [
      sign(HOLLOWLOG_SIGN, "hollowlog.camp"),
      sign(FIRE, "hollowlog.fire"),
      sign(hutDoor(LORNS_HUT), "hollowlog.hut"),
      ...[...GREAT_LOG, GREAT_LOG_END].map((log) => sign(log, "hollowlog.log")),
      sign(STUMP, "scale-forest.stump"),
    ],
    rests: [sign(hutDoor(OONAS_HUT), "hollowlog.shelter")],
    characters: [
      { character: "oona", ...point([FIRE[0] - 1, FIRE[1] + 1]), facing: "down" },
      { character: "lorn", ...point(LORN_AT), facing: "down" },
    ],
    setBattles: [
      {
        setBattle: "track-arthropleura",
        ...point(ROAD_MAKER),
        width: 2,
        height: 1,
        facing: "left",
      },
    ],
    gatherSpots: gather,
    areas: [
      { name: "Hollowlog", x: 27, y: 6, width: 22, height: 16 },
      { name: "Wing Pools", x: 3, y: 22, width: 28, height: 20 },
      { name: "Fallen Giants", x: 50, y: 26, width: 34, height: 16 },
      { name: "Dry Rise", x: 66, y: 3, width: 20, height: 14 },
    ],
  };
}

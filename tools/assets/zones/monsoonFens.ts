import { HUT, PREFAB_LEGEND } from "./prefabs";
import {
  canvasOf,
  crossing,
  crossTo,
  placeGatherSpots,
  type ZoneArea,
  type ZoneBlueprint,
} from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "monsoon-fens";

/** Top-left corner of the Rainmark palisade, with gates west to the pools, south and east. */
const CAMP: Point = [46, 12];
const at = (dx: number, dy: number): Point => [CAMP[0] + dx, CAMP[1] + dy];

/** A village: three huts round a fire, and Kiri's post by it. */
const RAINMARK = [
  "###############",
  "#=============#",
  "#=============#",
  "#=============#",
  "#=============#",
  "===============",
  "===============",
  "===============",
  "#=============#",
  "#=============#",
  "#=============#",
  "#=============#",
  "#######===#####",
] as const;
const KIRIS_HUT = at(1, 1);
const HUTS: readonly Point[] = [at(9, 1), at(1, 8)];
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE = at(10, 9);
/** Kiri cuts a notch in this post for every day without rain. */
const POST = at(12, 9);

/** The pools the rains should have filled, from the fullest to the most crowded. */
const POOLS = {
  reed: [16, 12],
  cracked: [31, 32],
  packed: [13, 32],
} as const satisfies Readonly<Record<string, Point>>;
/** The one pool deep enough to last, where the herd waits and the great Mastodonsaurus lies. */
const DEEP_POOL: Point = [74, 34];
const LURKER: Point = [DEEP_POOL[0] - 2, DEEP_POOL[1] - 4];

/** A monsoon fen waiting for rains that are late: tree ferns round pools shrinking into mud. */
export function monsoonFens(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "grass", 52);
  const toRedbed = crossing(zone, ID, "redbed-flats", "trail");
  const toTethys = crossing(zone, ID, "tethys-shallows", "trail");
  const onGrass = { only: ["grass"] } as const;
  zone
    .border("tree-base", 2, 3)
    .blob(POOLS.reed, [11, 6], "reeds", onGrass)
    .blob(POOLS.reed, [7, 4], "mud", { roughness: 0.3 })
    .blob(POOLS.reed, [4, 2], "water", { roughness: 0.25 })
    .blob(POOLS.cracked, [7, 4], "mud", { roughness: 0.3 })
    .blob(POOLS.cracked, [2.5, 1.4], "water", { roughness: 0.3 })
    .blob(POOLS.packed, [9, 5], "reeds", onGrass)
    .blob(POOLS.packed, [6, 3], "mud", { roughness: 0.3 })
    .blob(POOLS.packed, [2.5, 1.4], "water", { roughness: 0.3 })
    .blob(DEEP_POOL, [11, 6], "reeds", onGrass)
    .blob(DEEP_POOL, [8, 4.5], "mud", { roughness: 0.3 })
    .blob(DEEP_POOL, [6, 3.5], "water", { roughness: 0.25 })
    .blob([30, 8], [6, 3], "fern-thicket", onGrass)
    .blob([72, 10], [9, 5], "fern-thicket", onGrass)
    .blob([42, 36], [7, 3], "reeds", onGrass)
    .blob([22, 22], [5, 3], "reeds", onGrass);

  const trail = {
    tile: "path",
    radius: 1,
    keep: ["water"],
    fray: { tile: "trail-fray", on: ["grass", "reeds", "fern-thicket", "mud"] },
  } as const;
  zone
    .trail([toRedbed.beyond, toRedbed.inward(4), [55, 30], at(8, 13)], trail)
    .trail([at(15, 6), [68, 19], [78, 22], toTethys.inward(4), toTethys.beyond], trail)
    .trail([at(-1, 6), [38, 18], [28, 15], [POOLS.reed[0] + 6, POOLS.reed[1] + 1]], trail)
    .trail(
      [
        [34, 18],
        [30, 24],
        [POOLS.cracked[0], POOLS.cracked[1] - 4],
      ],
      { ...trail, radius: 0.8 },
    )
    .trail(
      [
        [30, 24],
        [20, 27],
        [POOLS.packed[0] + 2, POOLS.packed[1] - 3],
      ],
      { ...trail, radius: 0.8 },
    )
    .trail(
      [
        [55, 32],
        [64, 32],
        [LURKER[0] - 3, LURKER[1]],
      ],
      { ...trail, radius: 0.8 },
    );
  zone.stamp(CAMP, RAINMARK, PREFAB_LEGEND);
  for (const hut of [KIRIS_HUT, ...HUTS]) zone.stamp(hut, HUT, PREFAB_LEGEND);
  zone
    .put("campfire", FIRE)
    .put("sign", POST)
    .put("sign", [57, 26])
    .reserve([56, 25], [3, 3])
    .put("grass", LURKER, [LURKER[0] - 1, LURKER[1]], [LURKER[0] + 1, LURKER[1]])
    .reserve([LURKER[0] - 3, LURKER[1] - 1], [7, 3]);

  zone
    .scatter("tree-fern-base", { on: ["grass"], density: 0.05 })
    .scatter("tree-base", { on: ["grass"], density: 0.015 })
    .scatter("horsetails", { on: ["grass"], density: 0.06, clearance: 0 })
    .scatter("ferns", { on: ["grass"], density: 0.04, clearance: 0 })
    .scatter("mud-skull", { on: ["mud"], density: 0.02, clearance: 1 })
    .scatter("mud-ribs", { on: ["mud"], density: 0.02, clearance: 1 });

  const south = crossTo(zone, ID, "redbed-flats", "path");
  const east = crossTo(zone, ID, "tethys-shallows", "path");
  const gather = placeGatherSpots(
    zone,
    [south.spawn.x, south.spawn.y],
    [
      { node: "fern-patch", near: [30, 10], on: ["grass", "ferns"] },
      { node: "fern-patch", near: [70, 14], on: ["grass", "ferns"] },
      {
        node: "horsetail-bed",
        near: [20, 12],
        on: ["grass", "mud", "horsetails"],
        beside: ["water"],
      },
      {
        node: "horsetail-bed",
        near: [68, 34],
        on: ["grass", "mud", "horsetails"],
        beside: ["water"],
      },
      { node: "amber-seam", near: [40, 6], on: ["grass"], beside: ["tree-base"] },
      { node: "amber-seam", near: [84, 36], on: ["grass"], beside: ["tree-base"] },
      { node: "forkfern-bush", near: [50, 30], on: ["grass", "ferns"] },
      { node: "forkfern-bush", near: [10, 30], on: ["grass", "ferns"] },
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
    name: "Monsoon Fens",
    encounterTable: ID,
    ground: "grass",
    tiles: zone.rows(),
    spawns: [south.spawn, east.spawn],
    warps: [south.warp, east.warp],
    signs: [
      sign([57, 26], "rainmark.camp"),
      sign(FIRE, "rainmark.fire"),
      sign(POST, "rainmark.post"),
      ...HUTS.map((hut) => sign(hutDoor(hut), "rainmark.hut")),
    ],
    rests: [sign(hutDoor(KIRIS_HUT), "rainmark.shelter")],
    characters: [
      { character: "kiri", ...point(at(11, 10)), facing: "left" },
      { character: "ubo", ...point(at(4, 5)), facing: "down" },
    ],
    setBattles: [
      {
        setBattle: "deep-pool-mastodonsaurus",
        x: LURKER[0] - 1,
        y: LURKER[1],
        width: 3,
        height: 1,
        facing: "left",
      },
    ],
    gatherSpots: gather,
    areas: [
      { name: "Rainmark", x: CAMP[0] - 1, y: CAMP[1] - 1, width: 17, height: 16 },
      around("Reed Pool", POOLS.reed, [18, 10]),
      around("Cracked Pool", POOLS.cracked, [14, 8]),
      around("Packed Pool", POOLS.packed, [16, 10]),
      around("Deep Pool", DEEP_POOL, [22, 14]),
    ],
  };
}

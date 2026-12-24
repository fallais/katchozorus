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

const ID = "redbed-flats";

/** Top-left corner of the Redfold palisade; its gate opens south onto the long-necks' road. */
const CAMP: Point = [10, 7];
const at = (dx: number, dy: number): Point => [CAMP[0] + dx, CAMP[1] + dy];
const GATE: Point = at(7, 12);

/** A village: three huts round a fire, its gate in the middle of the south wall. */
const REDFOLD = [
  "%%%%%%%%%%%%%%%",
  "%_____________%",
  "%_____________%",
  "%_____________%",
  "%_____________%",
  "%_____________%",
  "%_____________%",
  "%_____________%",
  "%_____________%",
  "%_____________%",
  "%_____________%",
  "%_____________%",
  "%%%%%%___%%%%%%",
] as const;
const HUTS: readonly Point[] = [at(1, 1), at(9, 1), at(1, 7)];
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE = at(10, 8);

/** Where the river rises under the northern rim; in this dry season it runs only as far as mud. */
const SPRING: Point = [41, 5];
/** Where the road crosses the dry riverbed. */
const FORD: Point = [36, 21];
/** The water left in the riverbed, the last of it at the south where the river sinks into the salt. */
const POOLS: readonly { readonly at: Point; readonly radius: Point }[] = [
  { at: [39, 12], radius: [2, 1.5] },
  { at: [35, 30], radius: [4, 2.5] },
  { at: [34, 37], radius: [4, 2] },
];

/** The heaps of smooth stones the long-necks drop where they rest, each by the road. */
const HEAPS = {
  ford: [39, 18],
  mesa: [55, 27],
  rim: [62, 9],
} as const satisfies Readonly<Record<string, Point>>;
const LONE_MESA: Point = [60, 31];
/** Where Odo cuts forkfern for the herd-singers, and the Kannemeyeria crop it after him. */
const FORKFERN_SLOPE: Point = [16, 33];

/**
 * Red flats under a hard sky, crossed by the long-necks' road from the Gate to the Fens. The river is
 * all but dry; what water is left, the tusked Placerias hold.
 */
export function redbedFlats(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "red-earth", 51);
  const toGate = crossing(zone, ID, "cinder-gate", "trail");
  const toFens = crossing(zone, ID, "monsoon-fens", "trail");
  const toSalt = crossing(zone, ID, "salt-pans", "river");

  const onEarth = { only: ["red-earth"] } as const;
  zone
    .border("mesa", 2, 3)
    .blob([30, 6], [6, 3], "mesa", onEarth)
    .blob(LONE_MESA, [4, 3], "mesa", onEarth)
    .blob([80, 20], [5, 4], "mesa", onEarth)
    .blob([6, 36], [4, 3], "mesa", onEarth)
    .blob([22, 34], [8, 4], "dry-brush", onEarth)
    .blob([48, 12], [6, 4], "dry-brush", onEarth)
    .blob([72, 12], [9, 5], "dry-brush", onEarth)
    .blob([74, 32], [9, 5], "dry-brush", onEarth)
    .blob([50, 37], [6, 3], "dry-brush", onEarth);

  zone.trail(
    [SPRING, [39, 12], [37, 18], FORD, [35, 28], [34, 36], toSalt.inward(4), toSalt.beyond],
    { tile: "mud", radius: 1.6 },
  );
  for (const pool of POOLS) zone.blob(pool.at, pool.radius, "water", { roughness: 0.25 });
  zone
    .trail([[34, 37], toSalt.inward(4), toSalt.beyond], { tile: "water", radius: 1.1 })
    .blob([35, 31], [7, 4.5], "reeds", { only: ["mud", "red-earth"], roughness: 0.3 })
    .blob([34, 37], [7, 3.5], "reeds", { only: ["mud", "red-earth"], roughness: 0.3 });

  const road = { tile: "red-tracks", radius: 1, keep: ["water"] } as const;
  zone
    .trail(
      [
        toGate.beyond,
        toGate.inward(4),
        [GATE[0], 24],
        [26, 23],
        FORD,
        [46, 22],
        [53, 24],
        [58, 20],
        [60, 13],
        [57, 7],
        toFens.inward(4),
        toFens.beyond,
      ],
      road,
    )
    .trail(
      [
        [58, 22],
        [68, 24],
        [78, 27],
      ],
      { ...road, radius: 0.8 },
    )
    .trail([GATE, [GATE[0], GATE[1] + 2], [GATE[0], 24]], { tile: "red-trail", radius: 1 });

  zone.stamp(CAMP, REDFOLD, PREFAB_LEGEND);
  for (const hut of HUTS) zone.stamp(hut, HUT, PREFAB_LEGEND);
  zone
    .put("campfire", FIRE)
    .put("red-sign", [GATE[0] + 3, GATE[1] + 1])
    .reserve([GATE[0] - 2, GATE[1]], [7, 3]);
  for (const heap of Object.values(HEAPS)) {
    zone.put("stone-heap", heap).reserve([heap[0] - 1, heap[1] - 1], [3, 3]);
  }

  zone
    .scatter("red-boulder", { on: ["red-earth"], density: 0.012 })
    .scatter("skull", { on: ["red-earth"], density: 0.003, clearance: 2 })
    .scatter("ribs", { on: ["red-earth", "mud"], density: 0.004, clearance: 2 });

  zone.blob(FORKFERN_SLOPE, [8, 4], "dry-brush", onEarth);

  const west = crossTo(zone, ID, "cinder-gate", "red-tracks");
  const north = crossTo(zone, ID, "monsoon-fens", "red-tracks");
  const gather = placeGatherSpots(
    zone,
    [west.spawn.x, west.spawn.y],
    [
      { node: "flint-nodule", near: [28, 10], on: ["red-earth"], beside: ["mesa"] },
      { node: "flint-nodule", near: [64, 33], on: ["red-earth"], beside: ["mesa"] },
      { node: "flint-nodule", near: [78, 16], on: ["red-earth"], beside: ["mesa"] },
      { node: "horsetail-bed", near: [40, 14], on: ["red-earth", "mud"], beside: ["water"] },
      {
        node: "horsetail-bed",
        near: [30, 38],
        on: ["red-earth", "mud", "reeds"],
        beside: ["water"],
      },
      { node: "stonewood-log", near: [20, 26], on: ["red-earth"], beside: ["mesa"] },
      { node: "stonewood-log", near: [72, 8], on: ["red-earth"], beside: ["mesa"] },
      { node: "forkfern-bush", near: [56, 38], on: ["red-earth"] },
      { node: "forkfern-bush", near: [12, 20], on: ["red-earth"] },
      { node: "forkfern-bush", near: [11, 31], on: ["red-earth"], beside: ["dry-brush"] },
      { node: "forkfern-bush", near: [21, 37], on: ["red-earth"], beside: ["dry-brush"] },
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
    name: "Redbed Flats",
    encounterTable: ID,
    ground: "red-earth",
    tiles: zone.rows(),
    spawns: [west.spawn, north.spawn],
    warps: [west.warp, north.warp],
    signs: [
      sign([GATE[0] + 3, GATE[1] + 1], "redfold.camp"),
      sign(FIRE, "redfold.fire"),
      sign(hutDoor(at(9, 1)), "redfold.hut"),
      sign(hutDoor(at(1, 7)), "redfold.hut"),
      sign(HEAPS.ford, "redbed-flats.heap"),
      sign(HEAPS.mesa, "redbed-flats.heap"),
      sign(HEAPS.rim, "redbed-flats.heap"),
    ],
    rests: [sign(hutDoor(at(1, 1)), "redfold.shelter")],
    characters: [
      { character: "ebba", ...point(at(7, 9)), facing: "down" },
      { character: "sira", ...point(at(12, 5)), facing: "left" },
      { character: "odo", ...point(at(4, 5)), facing: "right" },
      { character: "mary", ...point(at(11, 10)), facing: "left" },
    ],
    gatherSpots: gather,
    areas: [
      { name: "Redfold", x: CAMP[0] - 1, y: CAMP[1] - 1, width: 17, height: 17 },
      { name: "Water Holes", x: 26, y: 26, width: 18, height: 15 },
      { name: "Forkfern Slope", x: 7, y: 28, width: 19, height: 12 },
      around("Dry Ford Heap", HEAPS.ford, [9, 7]),
      around("Lone Mesa Heap", HEAPS.mesa, [9, 7]),
      around("Rim Heap", HEAPS.rim, [9, 7]),
    ],
  };
}

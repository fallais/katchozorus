import { HUT, PREFAB_LEGEND } from "./prefabs";
import { canvasOf, crossing, crossTo, placeGatherSpots, type ZoneBlueprint } from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "greatriver";

/** Where the cold river from the Longnight Forest wades the road west, and where it joins the great one. */
const FORD: Point = [24, 22];
const JOIN: Point = [28, 28];

/** Reedraft, a hamlet on the north bank: two huts, a fire and the rafts lashed into a bridge. */
const MIRAS_HUT: Point = [36, 12];
const SULAS_HUT: Point = [44, 11];
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE: Point = [42, 18];
const REEDRAFT_SIGN: Point = [49, 20];

/** The only way over the great river: rafts lashed in a line from bank to bank. */
const RAFTS_X = 52;
const RAFTS_FROM = 25;
const RAFTS_TO = 33;
const RAFT_HEAD: Point = [RAFTS_X, RAFTS_FROM + 1];
const FAR_LANDING: Point = [RAFTS_X - 1, RAFTS_TO + 1];
const BASKING_SPOT: Point = [55, 25];
const FAR_HEAP: Point = [46, 37];

/** A river country of reeds and hunters, crossed by one raft bridge on the way to the giants. */
export function greatriver(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "grass", 66);
  const coldRiver = crossing(zone, ID, "longnight-forest", "river");
  const greatRiver = crossing(zone, ID, "wealdwood", "river");
  const toCliffs = crossing(zone, ID, "flaming-cliffs", "trail");
  const toWealdwood = crossing(zone, ID, "wealdwood", "trail");
  const toTitans = crossing(zone, ID, "titan-plains", "trail");

  const onGrass = { only: ["grass"] } as const;
  zone
    .border("tree-base", 2, 3)
    .blob([11, 11], [8, 7], "reeds", onGrass)
    .blob([31, 24], [4, 2], "reeds", onGrass)
    .blob([72, 10], [11, 6], "fern-thicket", onGrass)
    .blob([72, 27], [11, 3], "mud", onGrass)
    .blob([20, 37], [12, 3], "reeds", onGrass)
    .blob([70, 38], [10, 3], "reeds", onGrass)
    .blob([48, 26], [9, 2.5], "mud", onGrass)
    .trail(
      [
        [-2, 30],
        [8, 30],
        [18, 29],
        JOIN,
        [38, 27],
        [RAFTS_X, 28.5],
        [62, 30],
        [74, 31],
        greatRiver.inward(10),
        greatRiver.inward(4),
        greatRiver.beyond,
      ],
      { tile: "water", radius: 1.8 },
    )
    .trail([coldRiver.beyond, coldRiver.inward(4), [21, 10], [23, 16], FORD, JOIN], {
      tile: "water",
      radius: 1.2,
    })
    .blob(FORD, [2.4, 1.6], "shallows", { roughness: 0 })
    .blob([70, 28], [7, 1.2], "shallows", { only: ["mud", "water", "grass"] });

  for (let y = RAFTS_FROM; y <= RAFTS_TO; y += 1) zone.put("boardwalk", [RAFTS_X, y]);
  zone.reserve([RAFTS_X - 1, RAFTS_FROM - 1], [3, RAFTS_TO - RAFTS_FROM + 3]);

  const trail = { tile: "path", radius: 1, keep: ["water", "shallows", "boardwalk"] } as const;
  const narrow = { tile: "path", radius: 0.7, keep: ["water", "shallows", "boardwalk"] } as const;
  zone
    .trail(
      [toCliffs.beyond, toCliffs.inward(4), [14, 22], FORD, [34, 20], [FIRE[0], FIRE[1] + 2]],
      trail,
    )
    .trail(
      [
        [FIRE[0], FIRE[1] + 2],
        [50, 21],
        [62, 20],
        toWealdwood.inward(10),
        toWealdwood.inward(4),
        toWealdwood.beyond,
      ],
      trail,
    )
    .trail(
      [
        [50, 21],
        [RAFTS_X, RAFTS_FROM - 1],
        [RAFTS_X, RAFTS_FROM],
      ],
      narrow,
    )
    .trail(
      [[RAFTS_X, RAFTS_TO], [RAFTS_X, RAFTS_TO + 2], [44, 36], toTitans.inward(4), toTitans.beyond],
      trail,
    )
    .trail(
      [
        [RAFTS_X, RAFTS_TO + 2],
        [64, 36],
        [72, 37],
      ],
      narrow,
    );

  for (const hut of [MIRAS_HUT, SULAS_HUT]) zone.stamp(hut, HUT, PREFAB_LEGEND);
  zone
    .put("campfire", FIRE)
    .put("sign", REEDRAFT_SIGN)
    .reserve([REEDRAFT_SIGN[0] - 1, REEDRAFT_SIGN[1] - 1], [3, 3])
    .reserve([FIRE[0] - 2, FIRE[1] - 1], [5, 3])
    .put("mud", BASKING_SPOT, [BASKING_SPOT[0] + 1, BASKING_SPOT[1]])
    .reserve([BASKING_SPOT[0] - 1, BASKING_SPOT[1] - 1], [4, 3])
    .put("grass-heap", FAR_HEAP)
    .reserve([FAR_HEAP[0] - 1, FAR_HEAP[1] - 1], [3, 3]);

  zone
    .scatter("tree-fern-base", { on: ["grass"], density: 0.03 })
    .scatter("tree-base", { on: ["grass", "fern-thicket"], density: 0.06, within: [60, 3, 26, 16] })
    .scatter("horsetails", { on: ["grass"], density: 0.04, within: [2, 30, 84, 12] })
    .scatter("mud-skull", { on: ["mud"], density: 0.01, clearance: 3 });

  const west = crossTo(zone, ID, "flaming-cliffs", "path");
  const east = crossTo(zone, ID, "wealdwood", "path");
  const south = crossTo(zone, ID, "titan-plains", "path");
  const gather = placeGatherSpots(
    zone,
    [west.spawn.x, west.spawn.y],
    [
      { node: "horsetail-bed", near: [16, 26], on: ["grass", "reeds"], beside: ["water"] },
      { node: "horsetail-bed", near: [60, 24], on: ["grass", "mud"], beside: ["water"] },
      { node: "fern-patch", near: [30, 8], on: ["grass"] },
      { node: "fern-patch", near: [62, 38], on: ["grass"] },
      { node: "amber-seam", near: [64, 6], on: ["grass", "fern-thicket"], beside: ["tree-base"] },
      { node: "magnolia-tree", near: [70, 14], on: ["grass", "fern-thicket"] },
      { node: "water-lily", near: [12, 14], on: ["grass", "reeds"], beside: ["water"] },
      { node: "water-lily", near: [70, 30], on: ["grass", "mud"], beside: ["shallows", "water"] },
    ],
  );

  const point = ([x, y]: Point) => ({ x, y });
  const sign = (spot: Point, textKey: string) => ({ ...point(spot), textKey });
  return {
    id: ID,
    name: "Greatriver",
    encounterTable: ID,
    ground: "grass",
    tiles: zone.rows(),
    spawns: [west.spawn, east.spawn, south.spawn],
    warps: [west.warp, east.warp, south.warp],
    signs: [
      sign(REEDRAFT_SIGN, "reedraft.camp"),
      sign(FIRE, "reedraft.fire"),
      sign(hutDoor(SULAS_HUT), "reedraft.hut"),
      sign(FAR_HEAP, "greatriver.heap"),
    ],
    rests: [sign(hutDoor(MIRAS_HUT), "reedraft.shelter")],
    characters: [
      { character: "oren", ...point(RAFT_HEAD), facing: "up", leavesAfter: "the-crossing" },
      { character: "oren", ...point(FAR_LANDING), facing: "up", appearsAfter: "the-crossing" },
      { character: "mira", ...point([FIRE[0] - 1, FIRE[1]]), facing: "right" },
      {
        character: "sula",
        ...point([hutDoor(SULAS_HUT)[0] + 2, hutDoor(SULAS_HUT)[1] + 1]),
        facing: "down",
      },
      { character: "pim", ...point([30, 19]), facing: "down" },
    ],
    setBattles: [
      {
        setBattle: "landing-sarcosuchus",
        x: BASKING_SPOT[0],
        y: BASKING_SPOT[1],
        width: 2,
        height: 1,
        facing: "left",
      },
    ],
    gatherSpots: gather,
    areas: [
      { name: "Reedraft", x: 34, y: 9, width: 20, height: 13 },
      { name: "Reed Beds", x: 3, y: 3, width: 17, height: 17 },
      { name: "Croc Bend", x: 20, y: 23, width: 14, height: 8 },
      { name: "Hunters' Wood", x: 60, y: 3, width: 25, height: 16 },
      { name: "Sail Shallows", x: 62, y: 24, width: 22, height: 6 },
      { name: "Far Bank", x: 3, y: 33, width: 82, height: 9 },
    ],
  };
}

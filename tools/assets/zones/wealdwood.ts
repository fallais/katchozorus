import { bloomTreeTile, type TileName } from "../tileset";
import { BLOOM_TREE_SIZE } from "../tiles/trees";
import { HUT, PREFAB_LEGEND } from "./prefabs";
import {
  canvasOf,
  crossing,
  crossTo,
  placeGatherSpots,
  type ZoneBlueprint,
  type ZoneCharacter,
} from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "wealdwood";

const LEGEND: Readonly<Record<string, TileName>> = PREFAB_LEGEND;

/** Top-left corner of Firstbloom's palisade, the capital built round the first flowering tree. */
const FIRSTBLOOM_AT: Point = [30, 18];
const town = (dx: number, dy: number): Point => [FIRSTBLOOM_AT[0] + dx, FIRSTBLOOM_AT[1] + dy];
const FIRSTBLOOM_SIZE: Point = [29, 25];
/** Where each gate opens, three tiles wide, along its side of the palisade. */
const FIRSTBLOOM_GATES = { north: 13, south: 13, west: 3, east: 18 } as const;

function firstbloomRows(): string[] {
  const [width, height] = FIRSTBLOOM_SIZE;
  const opens = (at: number, gate: number) => at >= gate && at < gate + 3;
  return Array.from({ length: height }, (_, row) =>
    Array.from({ length: width }, (_, column) => {
      if (row === 0) return opens(column, FIRSTBLOOM_GATES.north) ? "=" : "#";
      if (row === height - 1) return opens(column, FIRSTBLOOM_GATES.south) ? "=" : "#";
      if (column === 0) return opens(row, FIRSTBLOOM_GATES.west) ? "=" : "#";
      if (column === width - 1) return opens(row, FIRSTBLOOM_GATES.east) ? "=" : "#";
      return " ";
    }).join(""),
  );
}

/** The flowering tree's top-left tile; its trunk stands on its bottom row. */
const BLOOM_TREE_AT = town(12, 5);
const TRUNK: Point = [BLOOM_TREE_AT[0] + 2, BLOOM_TREE_AT[1] + BLOOM_TREE_SIZE.rows - 1];

/** The long hut where travellers sleep; its door is four tiles in from the left. */
const LONGHOUSE = ["<^^^^^^^>", "<^^^^^^^>", "WoWoDoWoW"] as const;
const LONGHOUSE_AT = town(17, 19);
const SPEAKERS_HUT = town(3, 2);
const TRADERS_HUT = town(21, 2);
const CARVERS_HUT = town(3, 9);
const HOMES: readonly Point[] = [town(21, 9), town(3, 16)];
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE = town(14, 15);
const FIRSTBLOOM_SIGN = town(17, FIRSTBLOOM_SIZE[1] + 1);

/** The great river, from the Greatriver country to the sea at Chalkmouth, and its one ford. */
const FORD_X = 46;
const RIVER_BEND: readonly Point[] = [
  [14, 78],
  [30, 73],
  [FORD_X, 76],
  [62, 72],
  [76, 75],
];

/** A riverside forest of the early flowers' time, round Firstbloom and its flowering tree. */
export function wealdwood(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "grass", 62);
  const toLongnight = crossing(zone, ID, "longnight-forest", "trail");
  const toGreatriver = crossing(zone, ID, "greatriver", "trail");
  const toChalk = crossing(zone, ID, "chalk-coast", "trail");
  const riverIn = crossing(zone, ID, "greatriver", "river");
  const riverOut = crossing(zone, ID, "chalk-coast", "river");

  const onGrass = { only: ["grass"] } as const;
  zone
    .border("tree-base", 2, 3)
    .blob([44, 8], [14, 5], "flowers", onGrass)
    .blob([16, 52], [10, 8], "fern-thicket", onGrass)
    .blob([12, 40], [6, 4], "horsetails", onGrass)
    .blob([26, 60], [6, 3], "horsetails", onGrass)
    .blob([72, 42], [9, 9], "fern-thicket", onGrass)
    .blob([72, 14], [10, 7], "fern-thicket", onGrass)
    .blob([22, 10], [6, 4], "fern-thicket", onGrass)
    .trail(
      [riverIn.beyond, riverIn.inward(4), ...RIVER_BEND, riverOut.inward(4), riverOut.beyond],
      {
        tile: "water",
        radius: 1.6,
      },
    )
    .blob([30, 82], [14, 3], "reeds", { only: ["grass"] })
    .blob([66, 82], [12, 3], "reeds", { only: ["grass"] })
    .blob([FORD_X, 76], [2.2, 3], "shallows", { roughness: 0 });

  const trail = { tile: "path", radius: 1, keep: ["water", "shallows"] } as const;
  const gate = (side: keyof typeof FIRSTBLOOM_GATES): Point => {
    const [width, height] = FIRSTBLOOM_SIZE;
    const at = FIRSTBLOOM_GATES[side] + 1;
    if (side === "north") return town(at, -1);
    if (side === "south") return town(at, height);
    if (side === "west") return town(-1, at);
    return town(width, at);
  };
  const junction: Point = [44, 56];
  zone
    .trail([toLongnight.beyond, toLongnight.inward(4), [16, 22], gate("west")], trail)
    .trail([gate("north"), [44, 12]], { ...trail, radius: 0.8 })
    .trail([gate("south"), [44, 50], junction], trail)
    .trail([junction, [26, 60], [12, 64], toGreatriver.inward(4), toGreatriver.beyond], trail)
    .trail([junction, [FORD_X, 66], [FORD_X, 72]], { ...trail, radius: 0.8 })
    .trail(
      [
        [FORD_X, 80],
        [FORD_X, 82],
      ],
      { ...trail, radius: 0.8 },
    )
    .trail([gate("east"), [66, 44], [76, 54], [80, 60], toChalk.inward(4), toChalk.beyond], trail);

  const lane = { tile: "path", radius: 0.7 } as const;
  zone
    .trail([gate("north"), town(14, 4)], lane)
    .trail([gate("south"), town(14, 17)], lane)
    .trail([gate("west"), town(2, 6), town(9, 7), town(11, 13), town(13, 15)], lane)
    .trail([gate("east"), town(24, 17), town(15, 15)], lane)
    .stamp(FIRSTBLOOM_AT, firstbloomRows(), LEGEND);
  for (const hut of [SPEAKERS_HUT, TRADERS_HUT, CARVERS_HUT, ...HOMES])
    zone.stamp(hut, HUT, LEGEND);
  for (let row = 0; row < BLOOM_TREE_SIZE.rows; row += 1) {
    for (let column = 0; column < BLOOM_TREE_SIZE.columns; column += 1) {
      zone.put(bloomTreeTile(row, column), [BLOOM_TREE_AT[0] + column, BLOOM_TREE_AT[1] + row]);
    }
  }
  zone
    .reserve(
      [BLOOM_TREE_AT[0] - 1, BLOOM_TREE_AT[1] - 1],
      [BLOOM_TREE_SIZE.columns + 2, BLOOM_TREE_SIZE.rows + 2],
    )
    .stamp(LONGHOUSE_AT, LONGHOUSE, LEGEND)
    .put("campfire", FIRE)
    .put("sign", FIRSTBLOOM_SIGN)
    .reserve([FIRSTBLOOM_SIGN[0] - 1, FIRSTBLOOM_SIGN[1] - 1], [3, 3])
    .reserve(
      [FIRSTBLOOM_AT[0] + 1, FIRSTBLOOM_AT[1] + 1],
      [FIRSTBLOOM_SIZE[0] - 2, FIRSTBLOOM_SIZE[1] - 2],
    );

  zone
    .scatter("tree-base", { on: ["grass"], density: 0.05, within: [60, 26, 28, 34] })
    .scatter("tree-base", { on: ["grass"], density: 0.02 })
    .scatter("conifer-base", {
      on: ["grass", "fern-thicket"],
      density: 0.03,
      within: [58, 0, 30, 28],
    })
    .scatter("tree-fern-base", { on: ["grass"], density: 0.02 })
    .scatter("cycad", { on: ["grass"], density: 0.008 });

  const west = crossTo(zone, ID, "longnight-forest", "path");
  const southWest = crossTo(zone, ID, "greatriver", "path");
  const east = crossTo(zone, ID, "chalk-coast", "path");
  const gather = placeGatherSpots(
    zone,
    [east.spawn.x, east.spawn.y],
    [
      { node: "amber-seam", near: [66, 30], on: ["grass"], beside: ["tree-base", "conifer-base"] },
      { node: "amber-seam", near: [80, 20], on: ["grass"], beside: ["conifer-base"] },
      { node: "cone-flower", near: [36, 6], on: ["grass", "flowers"] },
      { node: "cone-flower", near: [54, 10], on: ["grass", "flowers"] },
      { node: "fern-patch", near: [10, 30], on: ["grass"] },
      { node: "horsetail-bed", near: [22, 70], on: ["grass"], beside: ["water"] },
      { node: "horsetail-bed", near: [70, 69], on: ["grass"], beside: ["water"] },
      { node: "cycad-cone", near: [34, 52], on: ["grass"] },
      { node: "magnolia-tree", near: [40, 8], on: ["grass", "flowers"] },
      { node: "magnolia-tree", near: [22, 44], on: ["grass"] },
      { node: "water-lily", near: [36, 76], on: ["grass", "reeds"], beside: ["water"] },
    ],
  );

  const at = (point: Point) => ({ x: point[0], y: point[1] });
  const sign = (point: Point, textKey: string) => ({ ...at(point), textKey });
  const people: ZoneCharacter[] = [
    { character: "onni", ...at([TRUNK[0] - 1, TRUNK[1] + 2]), facing: "up" },
    { character: "ivi", ...at([TRUNK[0] + 3, TRUNK[1] + 2]), facing: "up" },
    {
      character: "sela",
      ...at([hutDoor(TRADERS_HUT)[0] - 2, hutDoor(TRADERS_HUT)[1] + 1]),
      facing: "right",
    },
    {
      character: "tama",
      ...at([hutDoor(CARVERS_HUT)[0] + 2, hutDoor(CARVERS_HUT)[1] + 1]),
      facing: "left",
    },
    { character: "rena", ...at([gate("east")[0] - 2, gate("east")[1] - 1]), facing: "left" },
    { character: "kobi", ...at([FORD_X + 2, 69]), facing: "down" },
    { character: "mabe", ...at([28, 52]), facing: "left" },
    { character: "pip", ...at([60, 18]), facing: "right" },
  ];
  return {
    id: ID,
    name: "Wealdwood",
    encounterTable: ID,
    ground: "grass",
    tiles: zone.rows(),
    spawns: [west.spawn, southWest.spawn, east.spawn],
    warps: [west.warp, southWest.warp, east.warp],
    signs: [
      sign(FIRSTBLOOM_SIGN, "firstbloom.camp"),
      sign(TRUNK, "firstbloom.tree"),
      sign(FIRE, "firstbloom.fire"),
      sign(hutDoor(SPEAKERS_HUT), "firstbloom.speaker"),
      sign(hutDoor(TRADERS_HUT), "firstbloom.trader"),
      sign(hutDoor(CARVERS_HUT), "firstbloom.carver"),
      ...HOMES.map((hut) => sign(hutDoor(hut), "firstbloom.hut")),
    ],
    rests: [sign([LONGHOUSE_AT[0] + 4, LONGHOUSE_AT[1] + 2], "firstbloom.longhouse")],
    characters: people,
    gatherSpots: gather,
    areas: [
      {
        name: "Firstbloom",
        x: FIRSTBLOOM_AT[0] - 1,
        y: FIRSTBLOOM_AT[1] - 1,
        width: FIRSTBLOOM_SIZE[0] + 2,
        height: FIRSTBLOOM_SIZE[1] + 4,
      },
      { name: "Flower Meadow", x: 28, y: 2, width: 32, height: 14 },
      { name: "Iguanodon Glade", x: 4, y: 38, width: 26, height: 26 },
      { name: "Feather Canopy", x: 60, y: 2, width: 26, height: 24 },
      { name: "Sickle Wood", x: 60, y: 28, width: 26, height: 30 },
      { name: "Fishing Banks", x: 2, y: 79, width: 84, height: 8 },
    ],
  };
}

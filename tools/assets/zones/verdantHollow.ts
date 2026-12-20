import { greatTreeTile } from "../tileset";
import { GREAT_TREE_SIZE } from "../tiles/trees";
import { FERNHOLLOW_CAVE_ID } from "./fernhollowCave";
import { HUT, OUTCROP, PREFAB_LEGEND } from "./prefabs";
import {
  canvasOf,
  crossing,
  crossTo,
  placeGatherSpots,
  type ZoneBlueprint,
  type ZoneCharacter,
} from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "verdant-hollow";

/** Top-left corner of the Fernhollow palisade, the village where the journey starts. */
const FERNHOLLOW_AT: Point = [52, 22];
const fern = (dx: number, dy: number): Point => [FERNHOLLOW_AT[0] + dx, FERNHOLLOW_AT[1] + dy];

/** A village: three huts and a fire, with gates north to the ford, south to the cave, west to Greatroot. */
const FERNHOLLOW = [
  "#######===#########",
  "#=================#",
  "#=================#",
  "#=================#",
  "#=================#",
  "==================#",
  "========F=========#",
  "==================#",
  "#=================#",
  "#=================#",
  "#=================#",
  "#=================#",
  "#######===#########",
];

/** Top-left corner of the Greatroot palisade, the Hollow's capital. */
const GREATROOT_AT: Point = [10, 45];
const great = (dx: number, dy: number): Point => [GREATROOT_AT[0] + dx, GREATROOT_AT[1] + dy];
const GREATROOT_SIZE: Point = [27, 21];
/** Gates along the top and bottom rows, and the lawn left around the great tree's roots. */
const GREATROOT_GATES = { north: 21, south: 11 } as const;
const GREATROOT_LAWN = { left: 9, top: 5, right: 17, bottom: 13 } as const;
/** The great tree's top-left tile; its roots stand on the row `GREAT_TREE_SIZE.rows` below. */
const GREAT_TREE_AT = great(11, 6);

/** A capital, about twice a village's area: two gates and a lawn round the oldest tree in the Hollow. */
function greatrootRows(): string[] {
  const [width, height] = GREATROOT_SIZE;
  return Array.from({ length: height }, (_, row) =>
    Array.from({ length: width }, (_, column) => {
      const edge = row === 0 || row === height - 1 || column === 0 || column === width - 1;
      const gate =
        row === 0 ? GREATROOT_GATES.north : row === height - 1 ? GREATROOT_GATES.south : -9;
      if (edge) return column >= gate && column < gate + 3 ? "=" : "#";
      const lawn =
        column >= GREATROOT_LAWN.left &&
        column <= GREATROOT_LAWN.right &&
        row >= GREATROOT_LAWN.top &&
        row <= GREATROOT_LAWN.bottom;
      return lawn ? " " : "=";
    }).join(""),
  );
}

/** The long hut where travellers sleep; its door is four tiles in from the left. */
const LONGHOUSE = ["<^^^^^^^>", "<^^^^^^^>", "WoWoDoWoW"] as const;

/** Sapwell, a hamlet of resin-tappers by the spring the Hollow's stream rises from. */
const SAPWELL_HUTS: readonly Point[] = [
  [10, 71],
  [17, 75],
];
const SAPWELL_FIRE: Point = [14, 78];
const SPRING: Point = [7, 80];

/** The rock the player's cave is dug into, in the Hollow's quiet south-east corner. */
const OUTCROP_AT: Point = [74, 76];
const CAVE_MOUTH: Point = [OUTCROP_AT[0] + 2, OUTCROP_AT[1] + 2];

/** A spring pool under a mossy rock, halfway along the walk from the cave to the village. */
const FERN_POOL: Point = [60, 48];
/** Ribs and a skull of something enormous, half sunk in the grass beside the cave trail. */
const OLD_BONES: readonly Point[] = [
  [62, 61],
  [63, 61],
  [64, 61],
  [65, 61],
];
const OLD_SKULL: Point = [66, 61];

const YSA: Point = [42, 19];
/** Where Miro learns beside Ysa, once taken on as her apprentice. */
const MIRO_AT_FORD: Point = [44, 19];
/** The north shore reeds of the Broadwater, where something waits for the long-necks' calves. */
const REED_LURKER: Point = [20, 22];

const BROADWATER: Point = [16, 31];

/** The jungle valley where the journey starts, from the player's cave up to the ford and Mirefen. */
export function verdantHollow(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "grass", 1);
  const toMirefen = crossing(zone, ID, "mirefen", "trail");
  const river = crossing(zone, ID, "longneck-plains", "river");

  const only = { only: ["grass"] } as const;
  zone
    .border("tree-base", 2, 3)
    .blob([26, 8], [4, 3], "tree-base", only)
    .blob([80, 13], [4, 5], "tree-base", only)
    .blob([36, 75], [4, 3], "tree-base", only)
    .blob([56, 82], [11, 4], "tree-base", only)
    .blob([69, 70], [3, 2.4], "tree-base", only)
    .blob([67, 84], [4, 5], "tree-base", only)
    .blob([86, 72], [4, 5], "tree-base", only)
    .blob([12, 10], [6, 4], "fern-thicket", only)
    .blob([66, 9], [6, 4], "fern-thicket", only)
    .blob([30, 17], [4.5, 2.5], "fern-thicket", only)
    .blob([41, 44], [5, 3.4], "fern-thicket", only)
    .blob([50, 50], [4, 3], "fern-thicket", only)
    .blob([78, 50], [4.5, 6], "fern-thicket", only)
    .blob([55, 67], [6, 4.4], "fern-thicket", only)
    .blob([77, 62], [3.5, 4.5], "fern-thicket", only)
    .blob([32, 67], [5, 3.6], "fern-thicket", only)
    .blob([45, 79], [5, 3], "fern-thicket", only)
    .blob([26, 82], [5, 2.4], "fern-thicket", only)
    .blob([77, 28], [4, 4], "fern-thicket", only)
    .blob(BROADWATER, [13, 10], "reeds", only)
    .blob(BROADWATER, [11.5, 8.5], "shallows", { roughness: 0.25 })
    .blob(BROADWATER, [10, 7], "water", { roughness: 0.3 })
    .blob(SPRING, [2, 1.5], "water", { roughness: 0.2 })
    .trail(
      [
        [7, 79],
        [6, 70],
        [5.5, 60],
        [5.5, 50],
        [7, 42],
        [9, 37],
      ],
      {
        tile: "water",
        radius: 0.9,
        fray: { tile: "sand-tufts", on: ["grass", "fern-thicket"] },
      },
    )
    .trail(
      [
        [24, 28],
        [30, 23],
        [37, 18],
        [44, 15],
        [54, 13],
        [64, 15],
        [74, 18],
        river.inward(3),
        river.beyond,
      ],
      { tile: "water", radius: 1.3, fray: { tile: "sand-tufts", on: ["grass", "fern-thicket"] } },
    )
    .blob([44, 15], [3, 2], "shallows", { only: ["water"], roughness: 0.2 })
    .blob(FERN_POOL, [2.2, 1.4], "water", { roughness: 0.2 });

  const trailFray = {
    tile: "trail-fray",
    on: ["grass", "ferns", "horsetails", "fern-thicket", "reeds"],
  } as const;
  const trail = { tile: "path", radius: 1.1, fray: trailFray, keep: ["shallows"] } as const;
  const lane = { ...trail, radius: 0.8 } as const;
  zone
    .trail(
      [
        toMirefen.beyond,
        toMirefen.inward(4),
        [44, 10],
        [44.5, 15],
        [47, 18],
        [53, 20.5],
        fern(8, 0),
      ],
      trail,
    )
    .trail(
      [
        fern(8, 12),
        [61, 40],
        [63, 46],
        [62, 53],
        [59, 59],
        [59, 64],
        [62, 68],
        [66, 73],
        [71, 77.5],
        CAVE_MOUTH,
      ],
      trail,
    )
    .trail([fern(0, 6), [46, 30], [40, 34], [35, 39], great(GREATROOT_GATES.north + 1, 0)], lane)
    .trail(
      [
        great(GREATROOT_GATES.south + 1, GREATROOT_SIZE[1] - 1),
        [20, 69],
        [17, 72],
        [15, 75],
        [SAPWELL_FIRE[0], SAPWELL_FIRE[1] - 1],
      ],
      lane,
    );

  zone
    .put("rock-wall", [58, 46], [59, 46], [60, 46], [61, 46])
    .put("boulder", [57, 46], [62, 46])
    .reserve([56, 45], [8, 5])
    .put("grass-ribs", ...OLD_BONES)
    .put("grass-skull", OLD_SKULL)
    .reserve([60, 59], [9, 5])
    .stamp(OUTCROP_AT, OUTCROP, PREFAB_LEGEND)
    .put("path", [CAVE_MOUTH[0], CAVE_MOUTH[1] + 1]);

  zone
    .stamp(FERNHOLLOW_AT, FERNHOLLOW, PREFAB_LEGEND)
    .stamp(fern(3, 2), HUT, PREFAB_LEGEND)
    .stamp(fern(11, 2), HUT, PREFAB_LEGEND)
    .stamp(fern(3, 8), HUT, PREFAB_LEGEND)
    .put("sign", fern(5, -2))
    .reserve(fern(4, -3), [3, 3])
    .put("sign", fern(-2, 4))
    .reserve(fern(-3, 3), [3, 3])
    .reserve(YSA, [1, 1])
    .reserve(MIRO_AT_FORD, [1, 1])
    .reserve(REED_LURKER, [2, 1]);

  zone
    .stamp(GREATROOT_AT, greatrootRows(), PREFAB_LEGEND)
    .stamp(great(2, 2), HUT, PREFAB_LEGEND)
    .stamp(great(2, 8), HUT, PREFAB_LEGEND)
    .stamp(great(20, 8), HUT, PREFAB_LEGEND)
    .stamp(great(20, 15), HUT, PREFAB_LEGEND)
    .stamp(great(2, 15), LONGHOUSE, PREFAB_LEGEND)
    .put("campfire", great(13, 15))
    .put("sign", great(19, -2))
    .reserve(great(18, -3), [3, 3]);
  for (let row = 0; row < GREAT_TREE_SIZE.rows; row += 1) {
    for (let column = 0; column < GREAT_TREE_SIZE.columns; column += 1) {
      zone.put(greatTreeTile(row, column), [GREAT_TREE_AT[0] + column, GREAT_TREE_AT[1] + row]);
    }
  }

  for (const hut of SAPWELL_HUTS) zone.stamp(hut, HUT, PREFAB_LEGEND);
  zone
    .put("campfire", SAPWELL_FIRE)
    .put("sign", [20, 70])
    .reserve([19, 69], [3, 3])
    .reserve([9, 69], [15, 11]);

  zone
    .scatter("tree-base", { on: ["grass"], density: 0.05, clearance: 1 })
    .scatter("tree-fern-base", { on: ["grass"], density: 0.03 })
    .scatter("conifer-base", { on: ["grass"], density: 0.012 })
    .scatter("conifer-base", { on: ["grass"], density: 0.18, within: [2, 62, 26, 24] })
    .scatter("conifer-base", { on: ["grass"], density: 0.2, within: [39, 53, 11, 8] })
    .scatter("cycad", { on: ["grass"], density: 0.02 })
    .scatter("cycad", { on: ["grass"], density: 0.1, within: [70, 36, 14, 24] })
    .scatter("boulder", { on: ["grass"], density: 0.006 })
    .scatter("boulder", { on: ["grass"], density: 0.03, within: [70, 36, 14, 24] })
    .scatter("ferns", { on: ["grass"], density: 0.07, clearance: 0 })
    .scatter("horsetails", { on: ["grass"], density: 0.05, clearance: 0 });

  const cave = { x: CAVE_MOUTH[0], y: CAVE_MOUTH[1] };
  const north = crossTo(zone, ID, "mirefen", "path");
  const gather = placeGatherSpots(
    zone,
    [north.spawn.x, north.spawn.y],
    [
      { node: "fern-patch", near: [14, 14], on: ["grass", "ferns"], beside: ["fern-thicket"] },
      { node: "fern-patch", near: [66, 13], on: ["grass", "ferns"], beside: ["fern-thicket"] },
      { node: "fern-patch", near: [52, 70], on: ["grass", "ferns"], beside: ["fern-thicket"] },
      { node: "fern-patch", near: [34, 63], on: ["grass", "ferns"], beside: ["fern-thicket"] },
      { node: "flint-nodule", near: [68, 64], on: ["grass"], beside: ["grass-skull", "boulder"] },
      { node: "flint-nodule", near: [80, 44], on: ["grass"], beside: ["boulder"] },
      { node: "flint-nodule", near: [52, 7], on: ["grass"] },
      { node: "amber-seam", near: [8, 64], on: ["grass"], beside: ["conifer-base"] },
      { node: "amber-seam", near: [44, 57], on: ["grass"], beside: ["conifer-base"] },
      { node: "cycad-cone", near: [75, 42], on: ["grass"], beside: ["cycad"] },
      { node: "cycad-cone", near: [74, 56], on: ["grass"], beside: ["cycad"] },
      { node: "cycad-cone", near: [40, 70], on: ["grass"], beside: ["cycad"] },
      {
        node: "horsetail-bed",
        near: [28, 36],
        on: ["grass", "horsetails"],
        beside: ["reeds", "shallows"],
      },
      { node: "bone-bed", near: [61, 63], on: ["grass"] },
      { node: "bone-bed", near: [65, 59], on: ["grass"] },
      { node: "bone-bed", near: [68, 61], on: ["grass"] },
      { node: "shale-bank", near: [28, 35], on: ["grass"], beside: ["shallows"] },
      { node: "shale-bank", near: [9, 40], on: ["grass"], beside: ["shallows"] },
    ],
  );

  const people: ZoneCharacter[] = [
    { character: "tavo", x: fern(10, -1)[0], y: fern(10, -1)[1], facing: "left" },
    { character: "ysa", x: YSA[0], y: YSA[1], facing: "up" },
    { character: "nema", x: fern(9, 10)[0], y: fern(9, 10)[1], facing: "left" },
    { character: "tamu", x: great(7, 5)[0], y: great(7, 5)[1], facing: "down" },
    { character: "orra", x: great(7, 11)[0], y: great(7, 11)[1], facing: "left" },
    { character: "duna", x: great(19, 11)[0], y: great(19, 11)[1], facing: "down" },
    { character: "vesa", x: great(19, 18)[0], y: great(19, 18)[1], facing: "right" },
    { character: "hanno", x: great(15, 16)[0], y: great(15, 16)[1], facing: "left" },
    {
      character: "miro",
      x: great(10, 12)[0],
      y: great(10, 12)[1],
      facing: "up",
      leavesAfter: "the-elders-apprentice",
    },
    {
      character: "miro",
      x: MIRO_AT_FORD[0],
      y: MIRO_AT_FORD[1],
      facing: "left",
      appearsAfter: "the-elders-apprentice",
    },
    { character: "kesh", x: 15, y: 73, facing: "left" },
    { character: "lio", x: SPRING[0] + 2, y: SPRING[1], facing: "left" },
  ];
  const sign = (at: Point, textKey: string) => ({ x: at[0], y: at[1], textKey });
  return {
    id: ID,
    name: "Verdant Hollow",
    encounterTable: "verdant-hollow",
    ground: "grass",
    tiles: zone.rows(),
    spawns: [
      { name: "from-fernhollow-cave", x: cave.x, y: cave.y + 1, facing: "down" },
      north.spawn,
    ],
    warps: [
      north.warp,
      {
        ...cave,
        width: 1,
        height: 1,
        targetMap: FERNHOLLOW_CAVE_ID,
        targetSpawn: "from-verdant-hollow",
      },
    ],
    signs: [
      sign(fern(5, -2), "fernhollow.camp"),
      sign(fern(13, 4), "fernhollow.elder"),
      sign(fern(5, 10), "fernhollow.hut"),
      sign(fern(8, 6), "fernhollow.fire"),
      sign(fern(5, 4), "fernhollow.hunters"),
      sign(fern(-2, 4), "fernhollow.waymark"),
      sign(great(19, -2), "greatroot.camp"),
      sign(great(4, 4), "greatroot.lodge"),
      sign(great(4, 10), "greatroot.healer"),
      sign(great(22, 10), "greatroot.trader"),
      sign(great(22, 17), "greatroot.weaver"),
      sign(great(13, 15), "greatroot.fire"),
      sign([GREAT_TREE_AT[0] + 2, GREAT_TREE_AT[1] + GREAT_TREE_SIZE.rows - 1], "greatroot.tree"),
      sign([20, 70], "sapwell.camp"),
      sign(SAPWELL_FIRE, "sapwell.fire"),
      sign(OLD_SKULL, "hollow.bones"),
      ...OLD_BONES.map((at) => sign(at, "hollow.bones")),
      sign([60, 46], "hollow.pool"),
    ],
    rests: [sign(great(6, 17), "greatroot.longhouse")],
    characters: people,
    setBattles: [
      {
        setBattle: "reed-lurker",
        x: REED_LURKER[0],
        y: REED_LURKER[1],
        width: 2,
        height: 1,
        facing: "left",
      },
    ],
    gatherSpots: gather,
    areas: [
      {
        name: "Fernhollow",
        x: FERNHOLLOW_AT[0] - 1,
        y: FERNHOLLOW_AT[1] - 3,
        width: 21,
        height: 17,
      },
      { name: "River Ford", x: 38, y: 10, width: 12, height: 9 },
      {
        name: "Greatroot",
        x: GREATROOT_AT[0] - 1,
        y: GREATROOT_AT[1] - 3,
        width: GREATROOT_SIZE[0] + 2,
        height: GREATROOT_SIZE[1] + 4,
      },
      { name: "Broadwater", x: 3, y: 21, width: 27, height: 20 },
      { name: "Sapwell", x: 6, y: 68, width: 18, height: 14 },
      { name: "Fern Pool", x: 55, y: 44, width: 10, height: 7 },
      { name: "Old Bones", x: 58, y: 58, width: 12, height: 8 },
      { name: "Cycad Terraces", x: 70, y: 36, width: 14, height: 24 },
    ],
  };
}

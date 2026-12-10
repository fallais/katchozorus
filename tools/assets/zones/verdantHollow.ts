import { FERNHOLLOW_CAVE_ID } from "./fernhollowCave";
import { HUT, OUTCROP, PREFAB_LEGEND } from "./prefabs";
import { link, type ZoneBlueprint, placeGatherSpots } from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const WIDTH = 64;
const HEIGHT = 44;

/** Top-left corner of the Fernhollow palisade. */
const CAMP: Point = [23, 26];
const at = (dx: number, dy: number): Point => [CAMP[0] + dx, CAMP[1] + dy];

/** Tavo keeps watch just outside the camp gate. */
const TAVO: Point = [CAMP[0] + 10, CAMP[1] - 1];
/** Nema the healer works beside her hut, the one with herbs drying in the rafters. */
const NEMA: Point = [CAMP[0] + 9, CAMP[1] + 10];
/** Elder Ysa crouches on the bank of the ford, over the tracks. */
const YSA: Point = [36, 14];

/** Top-left corner of the rock the player's cave is dug into, just east of the camp. */
const OUTCROP_AT: Point = [43, 26];
/** The cave mouth, in the middle of the outcrop's bottom row. */
export const CAVE_MOUTH: Point = [OUTCROP_AT[0] + 2, OUTCROP_AT[1] + 2];

const FERNHOLLOW = [
  "#######   #########",
  "#=================#",
  "#=================#",
  "#=================#",
  "#=================#",
  "#=================#",
  "#=======F=========#",
  "#=================#",
  "#=================#",
  "#=================#",
  "#=================#",
  "#=================#",
  "###################",
];

const GROUND_COVER = ["grass", "ferns", "horsetails"] as const;

/** The jungle around the player's home camp, where the journey starts. */
export function verdantHollow(): ZoneBlueprint {
  const zone = new ZoneBuilder(WIDTH, HEIGHT, "grass", 1)
    .border("tree-base", 2, 3)
    .blob([54, 8], [7, 5], "tree-base", { only: ["grass"] })
    .blob([6, 6], [5, 4], "conifer-base", { only: ["grass"] })
    .blob([14, 9], [7, 4], "fern-thicket", { only: ["grass"] })
    .blob([50, 19], [6, 4], "fern-thicket", { only: ["grass"] })
    .blob([44, 32], [5, 3], "fern-thicket", { only: ["grass"] })
    .blob([12, 34], [5, 4], "fern-thicket", { only: ["grass"] })
    .blob([55, 37], [3, 2], "water", { only: ["grass"] })
    .trail(
      [
        [46, -2],
        [44, 6],
        [36, 12],
        [24, 15],
        [14, 22],
        [-2, 26],
      ],
      { tile: "water", radius: 1.3, fray: { tile: "sand-tufts", on: ["grass", "fern-thicket"] } },
    )
    .blob([32, 13], [3, 2], "shallows", { only: ["water"], roughness: 0.2 });

  const trailFray = { tile: "trail-fray", on: [...GROUND_COVER, "fern-thicket"] } as const;
  zone
    .trail(
      [
        [31, 27],
        [31, 22],
        [34, 17],
        [32, 12],
        [27, 7],
        [30, 3],
        [32, -1],
      ],
      { tile: "path", radius: 1.1, fray: trailFray, keep: ["shallows"] },
    )
    .trail(
      [
        [33, 20],
        [42, 22],
        [50, 27],
        [54, 33],
      ],
      { tile: "path", radius: 0.8, fray: trailFray },
    )
    .trail(
      [
        [29, 21],
        [20, 27],
        [12, 31],
        [8, 37],
      ],
      { tile: "path", radius: 0.8, fray: trailFray },
    );

  zone
    .stamp(CAMP, FERNHOLLOW, PREFAB_LEGEND)
    .stamp(at(3, 2), HUT, PREFAB_LEGEND)
    .stamp(at(11, 2), HUT, PREFAB_LEGEND)
    .stamp(at(3, 8), HUT, PREFAB_LEGEND)
    .put("sign", at(5, -2))
    .reserve(at(4, -3), [3, 3])
    .reserve(TAVO, [1, 1])
    .reserve(YSA, [1, 1])
    .reserve(NEMA, [1, 1])
    .stamp(OUTCROP_AT, OUTCROP, PREFAB_LEGEND)
    .put("path", [CAVE_MOUTH[0], CAVE_MOUTH[1] + 1]);

  zone
    .scatter("tree-base", { on: ["grass"], density: 0.05, clearance: 1 })
    .scatter("tree-fern-base", { on: ["grass"], density: 0.03 })
    .scatter("conifer-base", { on: ["grass"], density: 0.012 })
    .scatter("cycad", { on: ["grass"], density: 0.02 })
    .scatter("boulder", { on: ["grass"], density: 0.006 })
    .scatter("ferns", { on: ["grass"], density: 0.07, clearance: 0 })
    .scatter("horsetails", { on: ["grass"], density: 0.05, clearance: 0 });

  const hunters = at(5, 4);
  const cave = { x: CAVE_MOUTH[0], y: CAVE_MOUTH[1] };
  const north = link(zone.exit("north", "path", 32), "from-mirefen", {
    map: "mirefen",
    spawn: "from-verdant-hollow",
  });
  const gather = placeGatherSpots(
    zone,
    [north.spawn.x, north.spawn.y],
    [
      { node: "fern-patch", near: [14, 13], on: ["grass", "ferns"], beside: ["fern-thicket"] },
      { node: "fern-patch", near: [46, 18], on: ["grass", "ferns"], beside: ["fern-thicket"] },
      { node: "fern-patch", near: [12, 32], on: ["grass", "ferns"], beside: ["fern-thicket"] },
      { node: "flint-nodule", near: [57, 13], on: ["grass"], beside: ["boulder"] },
      { node: "flint-nodule", near: [50, 33], on: ["grass"] },
      { node: "cycad-cone", near: [6, 29], on: ["grass"], beside: ["cycad"] },
    ],
  );
  return {
    id: "verdant-hollow",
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
      { x: at(5, -2)[0], y: at(5, -2)[1], textKey: "fernhollow.camp" },
      { x: at(13, 4)[0], y: at(13, 4)[1], textKey: "fernhollow.elder" },
      { x: at(5, 10)[0], y: at(5, 10)[1], textKey: "fernhollow.hut" },
      { x: at(8, 6)[0], y: at(8, 6)[1], textKey: "fernhollow.fire" },
      { x: hunters[0], y: hunters[1], textKey: "fernhollow.hunters" },
    ],
    rests: [],
    characters: [
      { character: "tavo", x: TAVO[0], y: TAVO[1], facing: "left" },
      { character: "ysa", x: YSA[0], y: YSA[1], facing: "left" },
      { character: "nema", x: NEMA[0], y: NEMA[1], facing: "left" },
    ],
    gatherSpots: gather,
    areas: [{ name: "Fernhollow", x: CAMP[0] - 1, y: CAMP[1] - 3, width: 21, height: 17 }],
  };
}

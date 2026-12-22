import { boneHutTile, type TileName } from "../tileset";
import { BONE_HUT_SIZE } from "../tiles/camp";
import { CAVE_OF_HANDS_ID } from "./caveOfHands";
import { canvasOf, crossing, crossTo, placeGatherSpots, type ZoneBlueprint } from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "mammoth-steppe";

/** Bonehall, a hamlet of three huts built out of mammoth. */
const ANOUKS_HUT: Point = [34, 13];
const VIGGS_HUT: Point = [42, 11];
const HUT_EAST: Point = [49, 14];
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE: Point = [43, 19];
const BONEHALL_SIGN: Point = [36, 21];

/** A knoll of bare rock above the snow, with the painted cave in it. */
const KNOLL: Point = [72, 5];
const KNOLL_ROWS = [" bRb ", "bRRRb", "bRMRb"] as const;
const KNOLL_LEGEND: Readonly<Record<string, TileName>> = {
  R: "rock-wall",
  M: "cave-mouth",
  b: "snow-boulder",
};
const CAVE_MOUTH: Point = [KNOLL[0] + 2, KNOLL[1] + 2];
/** Beside the way in rather than across it, so nobody coming out is shut in with it. */
const BEAR: Point = [CAVE_MOUTH[0] - 1, CAVE_MOUTH[1] + 2];

/** The cold grassland under the front of the ice, the last land north. */
export function mammothSteppe(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "snow", 73);
  const toLonggrass = crossing(zone, ID, "longgrass", "trail");
  const river = crossing(zone, ID, "longgrass", "river");

  const onSnow = { only: ["snow"] } as const;
  zone
    .border("ice-cliff", 2, 3)
    .blob([68, 32], [16, 7], "steppe-grass", onSnow)
    .blob([22, 11], [8, 6], "steppe-grass", onSnow)
    .blob([66, 12], [6, 4], "steppe-grass", onSnow)
    .blob([80, 14], [4, 4], "steppe-grass", onSnow)
    .blob([42, 34], [7, 4], "steppe-grass", onSnow)
    .blob([18, 32], [6, 5], "steppe-grass", onSnow)
    .trail([[14, 1], [13, 8], [9, 18], [10, 28], river.inward(4), river.beyond], {
      tile: "water",
      radius: 1.3,
    });

  const trail = { tile: "snow-trail", radius: 1, keep: ["water"] } as const;
  zone
    .trail(
      [toLonggrass.beyond, toLonggrass.inward(5), [31, 29], [37, 24], [FIRE[0] - 1, FIRE[1] + 2]],
      trail,
    )
    .trail(
      [
        [FIRE[0] + 1, FIRE[1] + 2],
        [55, 20],
        [64, 17],
        [72, 12],
        [CAVE_MOUTH[0], CAVE_MOUTH[1] + 1],
      ],
      { ...trail, radius: 0.8 },
    )
    .trail(
      [
        [50, 21],
        [56, 27],
        [60, 30],
      ],
      { ...trail, radius: 0.7 },
    )
    .blob(FIRE, [5, 3], "snow-trail", onSnow);

  for (const hut of [ANOUKS_HUT, VIGGS_HUT, HUT_EAST]) {
    for (let row = 0; row < BONE_HUT_SIZE.rows; row += 1) {
      for (let column = 0; column < BONE_HUT_SIZE.columns; column += 1) {
        zone.put(boneHutTile(row, column), [hut[0] + column, hut[1] + row]);
      }
    }
    zone.reserve([hut[0] - 1, hut[1] - 1], [BONE_HUT_SIZE.columns + 2, BONE_HUT_SIZE.rows + 2]);
  }
  zone
    .stamp(KNOLL, KNOLL_ROWS, KNOLL_LEGEND)
    .put("snow-campfire", FIRE)
    .put("snow-sign", BONEHALL_SIGN)
    .reserve([BONEHALL_SIGN[0] - 1, BONEHALL_SIGN[1] - 1], [3, 3])
    .put("snow", [BEAR[0] - 1, BEAR[1]], BEAR)
    .reserve([BEAR[0] - 2, BEAR[1] - 1], [5, 3]);

  zone
    .scatter("snow-pine-base", { on: ["snow"], density: 0.035 })
    .scatter("snow-boulder", {
      on: ["snow", "steppe-grass"],
      density: 0.07,
      within: [58, 3, 28, 16],
    })
    .scatter("snow-boulder", { on: ["snow"], density: 0.008 })
    .scatter("snow-ribs", { on: ["snow"], density: 0.004, clearance: 2 })
    .scatter("snow-skull", { on: ["snow"], density: 0.002, clearance: 2 });

  const south = crossTo(zone, ID, "longgrass", "snow-trail");
  const gather = placeGatherSpots(
    zone,
    [south.spawn.x, south.spawn.y],
    [
      { node: "weeping-pine", near: [30, 24], on: ["snow"], beside: ["snow-pine-base"] },
      { node: "weeping-pine", near: [54, 36], on: ["snow"], beside: ["snow-pine-base"] },
      {
        node: "flint-nodule",
        near: [62, 8],
        on: ["snow", "steppe-grass"],
        beside: ["snow-boulder"],
      },
      {
        node: "flint-nodule",
        near: [82, 9],
        on: ["snow", "steppe-grass"],
        beside: ["snow-boulder"],
      },
      { node: "new-grass-tuft", near: [70, 32], on: ["steppe-grass", "snow"] },
      { node: "new-grass-tuft", near: [22, 12], on: ["steppe-grass", "snow"] },
      { node: "horsetail-bed", near: [13, 24], on: ["snow"], beside: ["water"] },
    ],
  );

  const point = ([x, y]: Point) => ({ x, y });
  const sign = (spot: Point, textKey: string) => ({ ...point(spot), textKey });
  return {
    id: ID,
    name: "Mammoth Steppe",
    encounterTable: ID,
    ground: "snow",
    tiles: zone.rows(),
    spawns: [
      south.spawn,
      {
        name: `from-${CAVE_OF_HANDS_ID}`,
        x: CAVE_MOUTH[0],
        y: CAVE_MOUTH[1] + 1,
        facing: "down",
      },
    ],
    warps: [
      south.warp,
      {
        ...point(CAVE_MOUTH),
        width: 1,
        height: 1,
        targetMap: CAVE_OF_HANDS_ID,
        targetSpawn: `from-${ID}`,
      },
    ],
    signs: [
      sign(BONEHALL_SIGN, "bonehall.camp"),
      sign(FIRE, "bonehall.fire"),
      sign(hutDoor(VIGGS_HUT), "bonehall.hut"),
      sign(hutDoor(HUT_EAST), "bonehall.store"),
    ],
    rests: [sign(hutDoor(ANOUKS_HUT), "bonehall.shelter")],
    characters: [
      { character: "anouk", ...point([FIRE[0] - 1, FIRE[1]]), facing: "right" },
      { character: "vigg", ...point([FIRE[0] + 3, FIRE[1] + 1]), facing: "left" },
    ],
    setBattles: [
      {
        setBattle: "cave-arctodus",
        x: BEAR[0] - 1,
        y: BEAR[1],
        width: 2,
        height: 1,
        facing: "right",
      },
    ],
    gatherSpots: gather,
    areas: [
      { name: "Bonehall", x: 32, y: 9, width: 24, height: 14 },
      { name: "Sabre Rocks", x: 58, y: 3, width: 28, height: 17 },
      { name: "Mammoth Walk", x: 51, y: 23, width: 35, height: 19 },
      { name: "Antler Flats", x: 12, y: 3, width: 19, height: 17 },
    ],
  };
}

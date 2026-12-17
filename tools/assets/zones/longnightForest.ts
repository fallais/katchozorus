import { HUT, PREFAB_LEGEND } from "./prefabs";
import { canvasOf, crossing, crossTo, placeGatherSpots, type ZoneBlueprint } from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "longnight-forest";

/** A hamlet: two huts round the fire it never lets go out, in a clearing among the pines. */
const HESKS_HUT: Point = [40, 13];
const HUT_EAST: Point = [50, 12];
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE: Point = [47, 19];
const LONGHEARTH_SIGN: Point = [54, 21];

/** The cold river comes down from the mountains and leaves south for the Greatriver country. */
const SPRING: Point = [27, 2];
/** Where the road west wades the river, and the bar downstream where the horned herd drowned. */
const FORD: Point = [22, 26];
const BONE_BAR: Point = [20, 35];
const OLD_BULL: Point = [21, 36];
const MOSS_HEAPS: readonly Point[] = [
  [68, 8],
  [73, 11],
  [78, 7],
  [71, 15],
];

/** A polar forest where the sun goes down for weeks in winter, and the herds stay through the dark. */
export function longnightForest(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "needles", 63);
  const toWeald = crossing(zone, ID, "wealdwood", "trail");
  const toHornfield = crossing(zone, ID, "hornfield", "trail");
  const river = crossing(zone, ID, "greatriver", "river");

  const onNeedles = { only: ["needles"] } as const;
  zone
    .border("granite", 2, 3)
    .blob([48, 34], [14, 5], "bracken", onNeedles)
    .blob([72, 33], [5, 3], "bracken", onNeedles)
    .blob([72, 11], [9, 5], "bracken", onNeedles)
    .blob([10, 12], [6, 5], "bracken", onNeedles)
    .blob([36, 6], [4, 3], "granite", onNeedles)
    .blob([60, 38], [4, 2], "granite", onNeedles)
    .blob(FIRE, [7, 4], "path", onNeedles)
    .trail([SPRING, [26, 12], [23, 20], FORD, [21, 30], BONE_BAR, river.inward(4), river.beyond], {
      tile: "water",
      radius: 1.3,
    })
    .blob([BONE_BAR[0] - 3, BONE_BAR[1]], [3, 2], "mud", { only: ["needles", "bracken"] })
    .blob(FORD, [2.4, 1.6], "shallows", { roughness: 0 })
    .blob([BONE_BAR[0] + 1, BONE_BAR[1] + 1], [2.4, 1.4], "shallows", { roughness: 0 });

  const trail = { tile: "path", radius: 1, keep: ["water", "shallows"] } as const;
  zone
    .trail([toWeald.beyond, toWeald.inward(4), [70, 22], [60, 21], [FIRE[0] + 2, FIRE[1]]], trail)
    .trail(
      [
        [FIRE[0] - 2, FIRE[1] + 1],
        [36, 24],
        [FORD[0] + 3, FORD[1]],
        [FORD[0] - 3, FORD[1]],
        [8, 26],
        toHornfield.inward(4),
        toHornfield.beyond,
      ],
      trail,
    )
    .trail(
      [
        [FIRE[0] + 1, FIRE[1] - 2],
        [60, 15],
        [66, 12],
      ],
      { tile: "path", radius: 0.7 },
    )
    .trail(
      [
        [36, 24],
        [26, 33],
        [BONE_BAR[0] - 1, BONE_BAR[1]],
      ],
      { tile: "path", radius: 0.7, keep: ["water", "shallows"] },
    );

  zone
    .stamp(HESKS_HUT, HUT, PREFAB_LEGEND)
    .stamp(HUT_EAST, HUT, PREFAB_LEGEND)
    .put("campfire", FIRE)
    .put("needle-sign", LONGHEARTH_SIGN)
    .reserve([LONGHEARTH_SIGN[0] - 1, LONGHEARTH_SIGN[1] - 1], [3, 3])
    .put("needle-heap", ...MOSS_HEAPS)
    .put("mud-skull", [BONE_BAR[0] - 3, BONE_BAR[1]])
    .put("mud-ribs", [BONE_BAR[0] - 4, BONE_BAR[1] + 1], [BONE_BAR[0] - 2, BONE_BAR[1] - 1])
    .put("shallows", [OLD_BULL[0] - 1, OLD_BULL[1]], OLD_BULL, [OLD_BULL[0] + 1, OLD_BULL[1]])
    .reserve([OLD_BULL[0] - 1, OLD_BULL[1] - 1], [3, 2]);

  zone
    .scatter("pine-base", { on: ["needles"], density: 0.2, within: [62, 24, 26, 20] })
    .scatter("pine-base", { on: ["needles"], density: 0.05 })
    .scatter("granite-boulder", { on: ["needles"], density: 0.008 });

  const east = crossTo(zone, ID, "wealdwood", "path");
  const west = crossTo(zone, ID, "hornfield", "path");
  const gather = placeGatherSpots(
    zone,
    [east.spawn.x, east.spawn.y],
    [
      { node: "amber-seam", near: [70, 28], on: ["needles"], beside: ["pine-base"] },
      { node: "amber-seam", near: [80, 36], on: ["needles"], beside: ["pine-base"] },
      { node: "flint-nodule", near: [36, 9], on: ["needles"], beside: ["granite"] },
      { node: "fern-patch", near: [12, 18], on: ["needles", "bracken"] },
      { node: "horsetail-bed", near: [26, 16], on: ["needles"], beside: ["water"] },
      { node: "horsetail-bed", near: [16, 30], on: ["needles"], beside: ["water"] },
      { node: "weeping-pine", near: [66, 30], on: ["needles"], beside: ["pine-base"] },
      { node: "weeping-pine", near: [76, 8], on: ["needles", "bracken"], beside: ["pine-base"] },
      {
        node: "drowned-herd",
        near: [18, 34],
        on: ["needles", "mud", "bracken"],
        beside: ["shallows", "water"],
      },
    ],
  );

  const point = ([x, y]: Point) => ({ x, y });
  const sign = (spot: Point, textKey: string) => ({ ...point(spot), textKey });
  const [firstHeap] = MOSS_HEAPS;
  if (firstHeap === undefined) throw new Error(`${ID}: the moss heaps are missing`);
  return {
    id: ID,
    name: "Longnight Forest",
    encounterTable: ID,
    ground: "needles",
    tiles: zone.rows(),
    spawns: [east.spawn, west.spawn],
    warps: [east.warp, west.warp],
    signs: [
      sign(LONGHEARTH_SIGN, "longhearth.camp"),
      sign(FIRE, "longhearth.fire"),
      sign(hutDoor(HUT_EAST), "longhearth.hut"),
      sign(firstHeap, "longnight-forest.heap"),
      sign([BONE_BAR[0] - 3, BONE_BAR[1]], "longnight-forest.bones"),
    ],
    rests: [sign(hutDoor(HESKS_HUT), "longhearth.shelter")],
    characters: [
      { character: "hesk", ...point([FIRE[0] - 1, FIRE[1] + 1]), facing: "right" },
      { character: "taavi", ...point([FIRE[0] + 3, FIRE[1] - 1]), facing: "left" },
      { character: "lumi", ...point([44, 31]), facing: "down" },
    ],
    setBattles: [
      {
        setBattle: "drowned-ford-pachyrhinosaurus",
        x: OLD_BULL[0] - 1,
        y: OLD_BULL[1],
        width: 3,
        height: 1,
        facing: "left",
      },
    ],
    gatherSpots: gather,
    areas: [
      { name: "Longhearth", x: 38, y: 10, width: 20, height: 14 },
      { name: "Moss Heaps", x: 62, y: 3, width: 22, height: 16 },
      { name: "Drowned Ford", x: 12, y: 22, width: 16, height: 18 },
      { name: "Dark Pines", x: 62, y: 23, width: 24, height: 19 },
      { name: "Herd Valley", x: 30, y: 27, width: 32, height: 14 },
    ],
  };
}

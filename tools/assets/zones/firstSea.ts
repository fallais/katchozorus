import { PAGE_STAIR_ID } from "./pageStair";
import { HUT, OUTCROP, PREFAB_LEGEND } from "./prefabs";
import { canvasOf, crossTo, crossing, placeGatherSpots, type ZoneBlueprint } from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "first-sea";

const KNOLL_LEGEND = { ...PREFAB_LEGEND, b: "sand-boulder" } as const;

/** The rock the stair comes out of. */
const KNOLL: Point = [6, 5];
const STAIR_MOUTH: Point = [KNOLL[0] + 2, KNOLL[1] + 2];

/** Stairfoot, a hamlet on the last dry sand: two huts whose thatch came down the stair. */
const CORINS_HUT: Point = [18, 10];
const SKERRYS_HUT: Point = [27, 9];
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE: Point = [24, 16];
const STAIRFOOT_SIGN: Point = [17, 17];
const SKERRY_AT: Point = [50, 19];

const SPONGE_GARDEN: Point = [24, 34];
const HUNTERS_WATER: Point = [58, 34];
const LILY_BEDS: Point = [58, 10];
/** Where the long shell has settled, on the near side of the beds. */
const LONG_SHELL: Point = [52, 15];

/** The sea every animal comes from, shallow and clear, with nothing yet growing on its shores. */
export function firstSea(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "water", 81);
  const toRedShore = crossing(zone, ID, "old-red-shore", "trail");

  zone
    .blob([48, 22], [44, 8], "shallows", { roughness: 0.3 })
    .blob(SPONGE_GARDEN, [15, 8], "shallows", { roughness: 0.25 })
    .blob(HUNTERS_WATER, [18, 8], "shallows", { roughness: 0.25 })
    .blob(LILY_BEDS, [16, 8], "shallows", { roughness: 0.25 })
    .blob([HUNTERS_WATER[0] + 3, HUNTERS_WATER[1] + 1], [5, 2.5], "water", { roughness: 0.3 })
    .blob([14, 12], [14, 11], "sand", { roughness: 0.25 })
    .blob([26, 15], [12, 8], "sand", { roughness: 0.25 });

  const bar = { tile: "sand", radius: 1.2 } as const;
  const spit = { tile: "sand", radius: 0.8 } as const;
  zone
    .trail(
      [
        [STAIR_MOUTH[0], STAIR_MOUTH[1] + 1],
        [13, 14],
        [FIRE[0], FIRE[1] + 1],
        [36, 21],
        SKERRY_AT,
        [62, 24],
        toRedShore.inward(6),
        toRedShore.beyond,
      ],
      bar,
    )
    .trail(
      [
        [22, 18],
        [21, 24],
        [24, 29],
      ],
      spit,
    )
    .trail(
      [
        [44, 21],
        [48, 26],
        [53, 29],
      ],
      spit,
    );

  zone
    .stamp(KNOLL, OUTCROP, KNOLL_LEGEND)
    .stamp(CORINS_HUT, HUT, PREFAB_LEGEND)
    .stamp(SKERRYS_HUT, HUT, PREFAB_LEGEND)
    .put("sand-campfire", FIRE)
    .put("sand-sign", STAIRFOOT_SIGN)
    .reserve([STAIRFOOT_SIGN[0] - 1, STAIRFOOT_SIGN[1] - 1], [3, 3])
    .reserve([FIRE[0] - 3, FIRE[1] - 2], [7, 5])
    .put("shallows", LONG_SHELL, [LONG_SHELL[0] + 1, LONG_SHELL[1]])
    .reserve([LONG_SHELL[0] - 1, LONG_SHELL[1] - 1], [4, 3]);

  zone
    .scatter("sponges", { on: ["shallows"], density: 0.16, within: [8, 26, 32, 16] })
    .scatter("sponges", { on: ["shallows"], density: 0.02 })
    .scatter("sea-lilies", { on: ["shallows"], density: 0.45, within: [46, 4, 26, 13] })
    .scatter("sand-boulder", { on: ["sand"], density: 0.05 })
    .scatter("shells", { on: ["sand"], density: 0.06, clearance: 0 });

  const east = crossTo(zone, ID, "old-red-shore", "sand");
  const gather = placeGatherSpots(
    zone,
    [east.spawn.x, east.spawn.y],
    [
      { node: "page-stone-ledge", near: [4, 12], on: ["sand"] },
      { node: "page-stone-ledge", near: [12, 20], on: ["sand"] },
      { node: "flint-nodule", near: [16, 5], on: ["sand"] },
      { node: "flint-nodule", near: [33, 12], on: ["sand"] },
    ],
  );

  const point = ([x, y]: Point) => ({ x, y });
  const sign = (spot: Point, textKey: string) => ({ ...point(spot), textKey });
  return {
    id: ID,
    name: "The First Sea",
    encounterTable: ID,
    ground: "sand",
    tiles: zone.rows(),
    spawns: [
      east.spawn,
      {
        name: `from-${PAGE_STAIR_ID}`,
        x: STAIR_MOUTH[0],
        y: STAIR_MOUTH[1] + 1,
        facing: "down",
      },
    ],
    warps: [
      east.warp,
      {
        ...point(STAIR_MOUTH),
        width: 1,
        height: 1,
        targetMap: PAGE_STAIR_ID,
        targetSpawn: `from-${ID}`,
      },
    ],
    signs: [
      sign(STAIRFOOT_SIGN, "stairfoot.camp"),
      sign(FIRE, "stairfoot.fire"),
      sign(hutDoor(SKERRYS_HUT), "stairfoot.hut"),
    ],
    rests: [sign(hutDoor(CORINS_HUT), "stairfoot.shelter")],
    characters: [
      { character: "corin", ...point([FIRE[0] - 1, FIRE[1] + 1]), facing: "down" },
      { character: "skerry", ...point(SKERRY_AT), facing: "up" },
    ],
    setBattles: [
      { setBattle: "lily-cameroceras", ...point(LONG_SHELL), width: 2, height: 1, facing: "left" },
    ],
    gatherSpots: gather,
    areas: [
      { name: "Stairfoot", x: 15, y: 7, width: 20, height: 13 },
      { name: "Sponge Garden", x: 7, y: 26, width: 33, height: 17 },
      { name: "Hunter's Water", x: 41, y: 27, width: 38, height: 16 },
      { name: "Lily Beds", x: 42, y: 1, width: 36, height: 17 },
    ],
  };
}

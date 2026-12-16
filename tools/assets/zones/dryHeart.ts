import { HUT, PREFAB_LEGEND } from "./prefabs";
import { canvasOf, crossing, crossTo, placeGatherSpots, type ZoneBlueprint } from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "dry-heart";

/** A hamlet: two huts and a fire beside a steaming spring, no palisade. */
const WARM_SPRING: Point = [56, 31];
const SABUS_HUT: Point = [61, 30];
const HUT_EAST: Point = [68, 32];
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE: Point = [64, 37];
const WARMWELL_SIGN: Point = [57, 38];
const VENTS: readonly Point[] = [
  [52, 30],
  [59, 29],
  [55, 34],
];

/** The three springs the herd drinks from on its way north: two dry, one still filling. */
const RED_SPRING: Point = [76, 22];
const BONE_SPRING: Point = [30, 11];
const LAST_SPRING: Point = [13, 26];
/** Where the old hunter lies in the mud on the road side of the last spring. */
const HUNTER: Point = [18, 24];

const STONE_FOREST: Point = [42, 24];
const SAIL_ROCKS: Point = [70, 9];

/** The deep interior, where the old creatures outlived their world round a few springs. */
export function dryHeart(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "dune", 56);
  const toGate = crossing(zone, ID, "cinder-gate", "trail");
  const toFernwall = crossing(zone, ID, "fernwall-highlands", "trail");

  zone
    .border("sandstone", 2, 3)
    .blob(SAIL_ROCKS, [8, 4], "sandstone", { roughness: 0.4 })
    .blob([78, 15], [4, 3], "sandstone", { roughness: 0.4 })
    .blob([62, 6], [3, 2], "sandstone", { roughness: 0.3 })
    .blob([36, 36], [4, 2], "sandstone", { roughness: 0.4 })
    .blob([64, 14], [6, 3], "desert-scrub", { only: ["dune"] })
    .blob([77, 8], [4, 3], "desert-scrub", { only: ["dune"] })
    .blob([20, 33], [10, 6], "desert-scrub", { only: ["dune"] })
    .blob([74, 32], [9, 6], "desert-scrub", { only: ["dune"] })
    .blob([22, 15], [6, 4], "desert-scrub", { only: ["dune"] })
    .blob([8, 28], [4, 5], "desert-scrub", { only: ["dune"] })
    .blob(STONE_FOREST, [12, 6], "salt-crust", { roughness: 0.3, only: ["dune"] })
    .blob(WARM_SPRING, [5, 3.5], "salt-crust", { roughness: 0.2 })
    .blob(WARM_SPRING, [3, 2], "water", { roughness: 0.1 })
    .blob(RED_SPRING, [4, 3], "salt-crust", { roughness: 0.2 })
    .blob(RED_SPRING, [2.6, 1.7], "mud", { roughness: 0.1 })
    .blob(BONE_SPRING, [4, 3], "salt-crust", { roughness: 0.2 })
    .blob(BONE_SPRING, [2.6, 1.7], "mud", { roughness: 0.1 })
    .blob(LAST_SPRING, [6, 4], "mud", { roughness: 0.2 })
    .blob(LAST_SPRING, [3, 2], "water", { roughness: 0.1 });

  const trail = { tile: "dune-trail", radius: 1, keep: ["water"] } as const;
  const branch = { ...trail, radius: 0.8 } as const;
  zone
    .trail([toGate.beyond, toGate.inward(4), [53, 38], [58, 36], [FIRE[0] - 1, FIRE[1] - 1]], trail)
    .trail(
      [
        [58, 36],
        [50, 33],
        STONE_FOREST,
        [32, 22],
        [HUNTER[0] + 1, HUNTER[1] - 2],
        [8, 21],
        toFernwall.inward(1),
        toFernwall.beyond,
      ],
      trail,
    )
    .trail([STONE_FOREST, [36, 17], [BONE_SPRING[0] + 1, BONE_SPRING[1] + 2]], branch)
    .trail(
      [
        [FIRE[0] + 1, FIRE[1] - 1],
        [70, 28],
        [RED_SPRING[0] - 1, RED_SPRING[1] + 2],
      ],
      branch,
    )
    .trail(
      [
        [66, 26],
        [65, 18],
        [SAIL_ROCKS[0] - 4, SAIL_ROCKS[1] + 5],
      ],
      branch,
    );

  zone
    .stamp(SABUS_HUT, HUT, PREFAB_LEGEND)
    .stamp(HUT_EAST, HUT, PREFAB_LEGEND)
    .put("dune-campfire", FIRE)
    .put("dune-sign", WARMWELL_SIGN)
    .reserve([WARMWELL_SIGN[0] - 1, WARMWELL_SIGN[1] - 1], [3, 3])
    .put("salt-steam-vent", ...VENTS)
    .put("salt-skull", [BONE_SPRING[0] - 3, BONE_SPRING[1]])
    .put("salt-ribs", [BONE_SPRING[0] + 3, BONE_SPRING[1] - 1], [RED_SPRING[0] + 3, RED_SPRING[1]])
    .put("mud", [HUNTER[0] - 1, HUNTER[1]], HUNTER, [HUNTER[0] + 1, HUNTER[1]])
    .reserve([HUNTER[0] - 1, HUNTER[1] - 1], [3, 2]);

  const [forestX, forestY] = STONE_FOREST;
  zone
    .scatter("stone-trunk", {
      on: ["salt-crust"],
      density: 0.05,
      clearance: 1,
      within: [forestX - 12, forestY - 6, 24, 12],
    })
    .scatter("sandstone-boulder", { on: ["dune"], density: 0.012 })
    .scatter("sandstone-boulder", {
      on: ["dune", "desert-scrub"],
      density: 0.05,
      within: [SAIL_ROCKS[0] - 10, SAIL_ROCKS[1] - 6, 20, 12],
    });

  const south = crossTo(zone, ID, "cinder-gate", "dune-trail");
  const west = crossTo(zone, ID, "fernwall-highlands", "dune-trail");
  const gather = placeGatherSpots(
    zone,
    [south.spawn.x, south.spawn.y],
    [
      { node: "stonewood-log", near: [37, 24], on: ["salt-crust"], beside: ["stone-trunk"] },
      { node: "stonewood-log", near: [47, 21], on: ["salt-crust"], beside: ["stone-trunk"] },
      { node: "stonewood-log", near: [43, 28], on: ["salt-crust"], beside: ["stone-trunk"] },
      { node: "forkfern-bush", near: [17, 29], on: ["dune", "desert-scrub"], beside: ["mud"] },
      {
        node: "forkfern-bush",
        near: [73, 25],
        on: ["dune", "desert-scrub"],
        beside: ["salt-crust"],
      },
      { node: "obsidian-flow", near: [61, 22], on: ["dune"], beside: ["sandstone"] },
      { node: "bone-bed", near: [27, 8], on: ["salt-crust", "dune"], beside: ["salt-skull"] },
    ],
  );

  const point = ([x, y]: Point) => ({ x, y });
  const sign = (spot: Point, textKey: string) => ({ ...point(spot), textKey });
  const around = (name: string, [x, y]: Point, [width, height]: Point) => ({
    name,
    x: x - Math.floor(width / 2),
    y: y - Math.floor(height / 2),
    width,
    height,
  });
  const [firstVent] = VENTS;
  if (firstVent === undefined) throw new Error(`${ID}: the warm spring has no vents`);
  return {
    id: ID,
    name: "The Dry Heart",
    encounterTable: ID,
    ground: "dune",
    tiles: zone.rows(),
    spawns: [south.spawn, west.spawn],
    warps: [south.warp, west.warp],
    signs: [
      sign(WARMWELL_SIGN, "warmwell.camp"),
      sign(FIRE, "warmwell.fire"),
      sign(firstVent, "warmwell.spring"),
      sign(hutDoor(HUT_EAST), "warmwell.hut"),
      sign([BONE_SPRING[0] - 3, BONE_SPRING[1]], "dry-heart.bone-spring"),
    ],
    rests: [sign(hutDoor(SABUS_HUT), "warmwell.shelter")],
    characters: [
      { character: "sabu", ...point([FIRE[0] - 2, FIRE[1]]), facing: "right" },
      { character: "yeli", ...point([FIRE[0] + 2, FIRE[1]]), facing: "left" },
    ],
    setBattles: [
      {
        setBattle: "last-spring-inostrancevia",
        x: HUNTER[0] - 1,
        y: HUNTER[1],
        width: 3,
        height: 1,
        facing: "left",
      },
    ],
    gatherSpots: gather,
    areas: [
      around("Warmwell", [62, 33], [22, 14]),
      around("Red Spring", RED_SPRING, [12, 9]),
      around("Bone Spring", BONE_SPRING, [12, 9]),
      around("Last Spring", LAST_SPRING, [18, 12]),
      around("Stone Forest", STONE_FOREST, [24, 12]),
      around("Sail Rocks", [70, 10], [24, 16]),
    ],
  };
}

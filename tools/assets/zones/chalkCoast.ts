import { HUT, PREFAB_LEGEND } from "./prefabs";
import { STEPPING_ISLES_ID } from "./steppingIsles";
import { canvasOf, crossing, crossTo, link, placeGatherSpots, type ZoneBlueprint } from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "chalk-coast";

/** Where the wade from the last of the Stepping Isles comes ashore, on the dunes east of the cliffs. */
const LANDING_ROW = 22;

/** The white cliffs face the southern seaway between the river mouth and the dunes. */
const CLIFF_WEST = 37;
const CLIFF_EAST = 72;
const cliffTop = (x: number): number => 27 + Math.round(1.5 * Math.sin(x / 6));
const CLIFF_ROWS = 3;
const BEACH_ROWS = 2;
const beachEnd = (x: number): number => cliffTop(x) + CLIFF_ROWS + BEACH_ROWS;
/** Where the shallows give way to the open seaway. */
const SEA_ROW = 40;

/** A hamlet: two huts and a fire on the bank above the river mouth, no palisade. */
const HARUS_HUT: Point = [23, 21];
const HUT_EAST: Point = [30, 19];
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE: Point = [28, 26];
const CHALKMOUTH_SIGN: Point = [35, 24];
/** Where the river meets the sea, and the shadow lies across it. */
const MOUTH: Point = [20, 41];
const MOSASAURUS: Point = [19, 37];
const TURTLE_NEST: Point = [80, 31];
/** A stretch of the cliff foot where the flint bands come down to the sand. */
const FLINT_FACE = 54;

/** White cliffs over a warm shallow seaway, where the great river comes out of the forest. */
export function chalkCoast(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "grass", 61);
  const toWeald = crossing(zone, ID, "wealdwood", "trail");
  const river = crossing(zone, ID, "wealdwood", "river");

  zone
    .border("tree-base", 2, 3)
    .blob([54, 12], [14, 5], "dry-grass", { only: ["grass"] })
    .blob([44, 20], [6, 3], "dry-grass", { only: ["grass"] })
    .blob([66, 22], [5, 3], "dry-grass", { only: ["grass"] })
    .blob([14, 10], [7, 4], "fern-thicket", { only: ["grass"] });

  for (let x = 0; x < zone.width; x += 1) {
    for (let y = 0; y < zone.height; y += 1) {
      const sea = y >= SEA_ROW;
      if (x >= CLIFF_WEST && x <= CLIFF_EAST) {
        const top = cliffTop(x);
        if (y < top) continue;
        if (y < top + CLIFF_ROWS) zone.put("chalk-cliff", [x, y]);
        else if (y < beachEnd(x)) zone.put("sand", [x, y]);
        else zone.put(sea ? "water" : "shallows", [x, y]);
      } else if (x > CLIFF_EAST) {
        if (y >= 36) zone.put(sea ? "water" : "shallows", [x, y]);
        else if (y >= 24) zone.put("sand", [x, y]);
      } else if (x >= 30) {
        if (y >= 37) zone.put(sea ? "water" : "shallows", [x, y]);
        else if (y >= 31) zone.put("sand", [x, y]);
      } else if (y >= 33) {
        zone.put(sea ? "water" : y >= 37 ? "shallows" : "mud", [x, y]);
      }
    }
  }
  zone
    .blob([80, 30], [6, 3], "dune-grass", { only: ["sand"] })
    .blob([10, 34], [7, 2], "reeds", { only: ["mud"] })
    .blob([27, 35], [3, 1.5], "reeds", { only: ["mud", "sand"] })
    .trail(
      [river.beyond, river.inward(4), [10, 31], [16, 34], [19, 39], [MOUTH[0], MOUTH[1] + 3]],
      {
        tile: "water",
        radius: 1.3,
      },
    );

  const trail = { tile: "chalk-trail", radius: 1, keep: ["water"] } as const;
  zone
    .trail([toWeald.beyond, toWeald.inward(4), [14, 18], [20, 24], [FIRE[0] - 2, FIRE[1]]], trail)
    .trail(
      [
        [FIRE[0] + 2, FIRE[1] - 1],
        [38, 23],
        [48, 18],
        [60, 18],
        [70, 21],
        [78, LANDING_ROW],
        [zone.width - 3, LANDING_ROW],
        [zone.width + 2, LANDING_ROW],
      ],
      trail,
    )
    .trail(
      [
        [FIRE[0] + 1, FIRE[1] + 2],
        [32, 30],
        [34, 33],
      ],
      { tile: "sand", radius: 0.8 },
    )
    .trail(
      [
        [74, 22],
        [77, 26],
        [79, 28],
      ],
      { tile: "sand", radius: 0.8 },
    );

  zone
    .stamp(HARUS_HUT, HUT, PREFAB_LEGEND)
    .stamp(HUT_EAST, HUT, PREFAB_LEGEND)
    .put("campfire", FIRE)
    .put("sign", CHALKMOUTH_SIGN)
    .reserve([CHALKMOUTH_SIGN[0] - 1, CHALKMOUTH_SIGN[1] - 1], [3, 3])
    .put(
      "nest",
      TURTLE_NEST,
      [TURTLE_NEST[0] - 3, TURTLE_NEST[1] + 2],
      [TURTLE_NEST[0] + 3, TURTLE_NEST[1] + 1],
    )
    .reserve([TURTLE_NEST[0] - 1, TURTLE_NEST[1] - 1], [3, 3])
    .put("shallows", [MOSASAURUS[0] - 1, MOSASAURUS[1]], MOSASAURUS, [
      MOSASAURUS[0] + 1,
      MOSASAURUS[1],
    ])
    .reserve([MOSASAURUS[0] - 1, MOSASAURUS[1] - 1], [3, 2]);

  zone
    .scatter("palm-base", { on: ["sand", "dune-grass"], density: 0.02, within: [73, 20, 15, 14] })
    .scatter("conifer-base", { on: ["grass"], density: 0.015, within: [0, 0, 24, 18] })
    .scatter("tree-fern-base", { on: ["grass"], density: 0.01, within: [0, 0, 36, 32] })
    .scatter("boulder", { on: ["grass"], density: 0.006 })
    .scatter("shells", {
      on: ["sand"],
      density: 0.03,
      clearance: 0,
      within: [CLIFF_WEST, 26, 36, 10],
    });

  const west = crossTo(zone, ID, "wealdwood", "chalk-trail");
  const east = link(zone.exit("east", "chalk-trail", LANDING_ROW), `from-${STEPPING_ISLES_ID}`, {
    map: STEPPING_ISLES_ID,
    spawn: `from-${ID}`,
  });
  const gather = placeGatherSpots(
    zone,
    [west.spawn.x, west.spawn.y],
    [
      { node: "flint-nodule", near: [44, 31], on: ["sand", "shells"], beside: ["chalk-cliff"] },
      {
        node: "flint-nodule",
        near: [FLINT_FACE, 31],
        on: ["sand", "shells"],
        beside: ["chalk-cliff"],
      },
      { node: "flint-nodule", near: [65, 31], on: ["sand", "shells"], beside: ["chalk-cliff"] },
      { node: "ammolite-shale", near: [50, 31], on: ["sand", "shells"], beside: ["chalk-cliff"] },
      { node: "ammolite-shale", near: [58, 31], on: ["sand", "shells"], beside: ["chalk-cliff"] },
      { node: "horsetail-bed", near: [8, 29], on: ["grass"], beside: ["water"] },
      { node: "fern-patch", near: [20, 12], on: ["grass"] },
      { node: "cone-flower", near: [62, 8], on: ["grass"] },
    ],
  );

  const point = ([x, y]: Point) => ({ x, y });
  const sign = (spot: Point, textKey: string) => ({ ...point(spot), textKey });
  return {
    id: ID,
    name: "Chalk Coast",
    encounterTable: ID,
    ground: "grass",
    tiles: zone.rows(),
    spawns: [west.spawn, east.spawn],
    warps: [west.warp, east.warp],
    signs: [
      sign(CHALKMOUTH_SIGN, "chalkmouth.camp"),
      sign(FIRE, "chalkmouth.fire"),
      sign(hutDoor(HUT_EAST), "chalkmouth.hut"),
      sign([FLINT_FACE, cliffTop(FLINT_FACE) + CLIFF_ROWS - 1], "chalk-coast.cliffs"),
      sign(TURTLE_NEST, "chalk-coast.nest"),
    ],
    rests: [sign(hutDoor(HARUS_HUT), "chalkmouth.shelter")],
    characters: [
      { character: "haru", ...point([FIRE[0] - 1, FIRE[1] + 1]), facing: "right" },
      { character: "ama", ...point([33, 33]), facing: "down" },
    ],
    setBattles: [
      {
        setBattle: "river-mouth-mosasaurus",
        x: MOSASAURUS[0] - 1,
        y: MOSASAURUS[1],
        width: 3,
        height: 1,
        facing: "left",
      },
    ],
    gatherSpots: gather,
    areas: [
      { name: "Chalkmouth", x: 20, y: 17, width: 18, height: 13 },
      { name: "Cliff Downs", x: 38, y: 4, width: 34, height: 20 },
      // Before the shallows, so the sand under the cliffs is the cliffs' and not the sea's.
      {
        name: "White Cliffs",
        x: CLIFF_WEST,
        y: 24,
        width: CLIFF_EAST - CLIFF_WEST + 1,
        height: 10,
      },
      { name: "River Mouth", x: 0, y: 30, width: 30, height: 14 },
      { name: "Turtle Beach", x: 73, y: 23, width: 15, height: 21 },
      { name: "Shell Shallows", x: 30, y: 31, width: 43, height: 13 },
    ],
  };
}

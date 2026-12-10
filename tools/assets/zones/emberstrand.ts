import { HUT, PREFAB_LEGEND } from "./prefabs";
import {
  canvasOf,
  crossing,
  crossTo,
  placeBlueprint,
  placeGatherSpots,
  type ZoneBlueprint,
} from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "emberstrand";
/** Drawn for a 56-tile map, centred on its two cells; the sea keeps the east. */
const ORIGIN: Point = [16, 0];

/** Where the trail down from Ashmere comes in, under the Greyhead's foothills. */
const NORTH_TRAIL_X = 34;

/** Driftwall, the sand-watchers' camp, inside a wall of driftwood with a gate east and south. */
const WALL: Point = [3, 11];
const WALL_SIZE: Point = [19, 16];
const EAST_GATE_Y = 19;
const SOUTH_GATE_X = 11;
const HUT_WEST: Point = [5, 13];
const STORE_HUT: Point = [12, 13];
const FIRE: Point = [10, 21];
const LUSA: Point = [12, 21];
const TILO: Point = [17, 16];
const CAMP_SIGN: Point = [23, 17];
const RACKS: readonly Point[] = [
  [5, 18],
  [17, 23],
  [5, 23],
];
const WALL_SCRATCHES: Point = [21, 23];

/** The hunters' great nest, a ring of clutches in the warmest sand, among the steam vents. */
const NEST: Point = [38, 25];
const NEST_CLUTCH: Point = [35, 23];
const CLUTCHES: readonly Point[] = [
  NEST_CLUTCH,
  [37, 22],
  [39, 22],
  [41, 23],
  [42, 25],
  [41, 27],
  [39, 28],
  [37, 28],
  [35, 27],
];
const VENT_BY_TRAIL: Point = [32, 20];
const VENTS: readonly Point[] = [VENT_BY_TRAIL, [44, 21], [33, 30], [36, 31], [29, 25]];

/** The south beach, where the turtles come ashore to lay. */
const BEACH: Point = [23, 35];
const TRACKS_X: readonly number[] = [18, 23, 28];
const TRACKS_FROM_Y = 33;
const TRACKS_TO_Y = 37;
const BEACH_ROCK: Point = [23, 32];

/** Where the river out of Ashmere spreads through the reeds into the sea. */
const MOUTH: Point = [49, 21];

/** The driftwood wall's tiles: a ring round the camp with the two gates left open. */
function wallRows(): string[] {
  const [width, height] = WALL_SIZE;
  const [left, top] = WALL;
  return Array.from({ length: height }, (_, dy) =>
    Array.from({ length: width }, (_, dx) => {
      const edge = dx === 0 || dy === 0 || dx === width - 1 || dy === height - 1;
      const eastGate = dx === width - 1 && Math.abs(top + dy - EAST_GATE_Y - 0.5) <= 1;
      const southGate = dy === height - 1 && Math.abs(left + dx - SOUTH_GATE_X - 0.5) <= 1;
      return edge && !eastGate && !southGate ? "#" : " ";
    }).join(""),
  );
}

/**
 * A black-sand shore where the river out of Ashmere reaches the sea. Old fire under the sand keeps
 * it warm all year, and every creature on the coast comes here to bury its eggs.
 */
export function emberstrand(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "black-sand", 19, ORIGIN);
  const toAshmere = crossing(zone, ID, "ashmere-woods", "trail");
  zone
    .border("granite", 1, 2)
    .blob([24, 1], [26, 6], "needles", { roughness: 0.35 })
    .blob([56, 40], [22, 19], "shallows", { roughness: 0.3 })
    .blob([20, 48], [34, 10], "shallows", { roughness: 0.3 })
    .blob([57, 42], [19, 16], "water", { roughness: 0.3 })
    .blob([20, 50], [32, 9], "water", { roughness: 0.3 })
    .trail([[45, -1], [45, 7], [48, 14], MOUTH, [54, 26]], {
      tile: "water",
      radius: 1.3,
      fray: { tile: "shallows", on: ["black-sand", "needles"] },
    })
    .blob(MOUTH, [5, 4], "reeds", { only: ["shallows"], roughness: 0.35 })
    .blob([27, 8], [7, 3], "dune-grass", { only: ["black-sand"] })
    .blob([7, 33], [5, 3], "dune-grass", { only: ["black-sand"] })
    .blob([34, 35], [5, 2.5], "dune-grass", { only: ["black-sand"] })
    .blob([39, 13], [5, 3], "dune-grass", { only: ["black-sand"] })
    .blob([14, 7], [5, 2], "dune-grass", { only: ["black-sand"] })
    .blob([20, 29], [4, 1.8], "dune-grass", { only: ["black-sand"] })
    .blob([41, 17], [4, 2], "dune-grass", { only: ["black-sand"] });

  const trail = { tile: "path", radius: 0.8, keep: ["shallows"] } as const;
  zone
    .trail(
      [
        toAshmere.beyond,
        toAshmere.inward(3),
        [NORTH_TRAIL_X, 5],
        [31, 12],
        [26, 17],
        [WALL[0] + WALL_SIZE[0], EAST_GATE_Y + 0.5],
        [16, EAST_GATE_Y + 0.5],
        [FIRE[0] + 2, FIRE[1] + 1],
      ],
      trail,
    )
    .trail(
      [
        [26, 17],
        [29, 22],
        [33, 25],
        [NEST[0] - 3, NEST[1]],
      ],
      { ...trail, radius: 0.7 },
    )
    .trail(
      [
        [FIRE[0] + 1, FIRE[1] + 2],
        [SOUTH_GATE_X + 0.5, WALL[1] + WALL_SIZE[1]],
        [14, 30],
        [BEACH[0] - 4, BEACH[1] - 3],
      ],
      { ...trail, radius: 0.7 },
    );

  zone
    .stamp(WALL, wallRows(), { "#": "driftwood-wall" })
    .stamp(HUT_WEST, HUT, PREFAB_LEGEND)
    .stamp(STORE_HUT, HUT, PREFAB_LEGEND)
    .put("black-sand-campfire", FIRE)
    .put("black-sand-rack", ...RACKS)
    .reserve([WALL[0], WALL[1]], WALL_SIZE)
    .put("black-sand-sign", CAMP_SIGN)
    .reserve([CAMP_SIGN[0] - 1, CAMP_SIGN[1] - 1], [3, 3])
    .put("clutch", ...CLUTCHES)
    .put("steam-vent", ...VENTS)
    .reserve([NEST[0] - 9, NEST[1] - 6], [18, 13])
    .put("black-sand-boulder", BEACH_ROCK);
  for (const x of TRACKS_X) {
    for (let y = TRACKS_FROM_Y; y <= TRACKS_TO_Y; y += 1) {
      if (zone.get(x, y) === "black-sand") zone.put("turtle-tracks", [x, y]);
    }
  }
  zone.reserve([BEACH[0] - 8, BEACH[1] - 4], [17, 7]);

  zone
    .scatter("pine-base", { on: ["needles"], density: 0.3 })
    .scatter("driftwood-log", { on: ["black-sand"], density: 0.06, within: [0, 29, 48, 12] })
    .scatter("driftwood-log", { on: ["black-sand"], density: 0.04, within: [44, 0, 12, 30] })
    .scatter("black-sand-boulder", { on: ["black-sand"], density: 0.015 })
    .scatter("black-sand-tufts", { on: ["black-sand"], density: 0.1, clearance: 0 });

  const north = crossTo(zone, ID, "ashmere-woods", "path");
  const gather = placeGatherSpots(
    zone,
    [north.spawn.x, north.spawn.y],
    [
      {
        node: "obsidian-flow",
        near: [32, 18],
        on: ["black-sand"],
        beside: ["steam-vent", "granite"],
      },
      { node: "obsidian-flow", near: [44, 34], on: ["black-sand"], beside: ["black-sand-boulder"] },
      {
        node: "emberroot-tuft",
        near: [36, 22],
        on: ["black-sand", "needles"],
        beside: ["steam-vent"],
      },
      { node: "emberroot-tuft", near: [26, 34], on: ["black-sand", "needles"] },
    ],
  );
  return placeBlueprint(
    {
      id: ID,
      name: "Emberstrand",
      encounterTable: "emberstrand",
      ground: "black-sand",
      tiles: zone.rows(),
      spawns: [north.spawn],
      warps: [north.warp],
      signs: [
        { x: CAMP_SIGN[0], y: CAMP_SIGN[1], textKey: "driftwall.camp" },
        { x: FIRE[0], y: FIRE[1], textKey: "driftwall.fire" },
        { x: STORE_HUT[0] + 1, y: STORE_HUT[1] + 2, textKey: "driftwall.store" },
        { x: HUT_WEST[0] + 1, y: HUT_WEST[1] + 2, textKey: "driftwall.hut" },
        { x: WALL_SCRATCHES[0], y: WALL_SCRATCHES[1], textKey: "driftwall.wall" },
        { x: NEST_CLUTCH[0], y: NEST_CLUTCH[1], textKey: "emberstrand.nest" },
        { x: VENT_BY_TRAIL[0], y: VENT_BY_TRAIL[1], textKey: "emberstrand.vent" },
        { x: BEACH_ROCK[0], y: BEACH_ROCK[1], textKey: "emberstrand.tracks" },
      ],
      rests: [{ x: HUT_WEST[0] + 2, y: HUT_WEST[1] + 2, textKey: "driftwall.shelter" }],
      characters: [
        { character: "lusa", x: LUSA[0], y: LUSA[1], facing: "left" },
        { character: "tilo", x: TILO[0], y: TILO[1], facing: "down" },
      ],
      setBattles: [
        {
          setBattle: "great-nest-lourinhanosaurus",
          x: NEST[0] - 2,
          y: NEST[1],
          width: 3,
          height: 1,
          facing: "left",
        },
      ],
      gatherSpots: gather,
      areas: [
        { name: "Driftwall", x: WALL[0], y: WALL[1], width: WALL_SIZE[0], height: WALL_SIZE[1] },
        { name: "Great Nest", x: NEST[0] - 9, y: NEST[1] - 6, width: 18, height: 13 },
        { name: "Moonwash Beach", x: BEACH[0] - 9, y: BEACH[1] - 4, width: 19, height: 8 },
        { name: "Rivermouth", x: MOUTH[0] - 6, y: MOUTH[1] - 6, width: 12, height: 11 },
      ],
    },
    zone,
  );
}

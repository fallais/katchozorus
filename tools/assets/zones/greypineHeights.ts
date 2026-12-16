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

const ID = "greypine-heights";
/** Drawn for a 60×48 map: centred across, its top and bottom two rows left off. */
const ORIGIN: Point = [14, -2];

/** Top-left corner of the Coldspring palisade, in a clearing, with gates on both trails. */
const CAMP: Point = [14, 26];
const at = (dx: number, dy: number): Point => [CAMP[0] + dx, CAMP[1] + dy];

const COLDSPRING = [
  "#############",
  "#===========#",
  "#===========#",
  "#===========#",
  "=============",
  "=============",
  "#===========#",
  "#===========#",
  "#############",
];

/** The ridge top where the watchers keep their signal fire. */
const SIGNAL: Point = [46, 7];

/** Where the trail east leaves the heights, down towards Ashmere. */
const EAST_TRAIL_Y = 25;

/** Pine forest on granite slopes, with Coldspring in a clearing and a signal ridge above. */
export function greypineHeights(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "needles", 6, ORIGIN);
  const toStillwater = crossing(zone, ID, "stillwater-lagoon", "trail");
  const toLongneck = crossing(zone, ID, "longneck-plains", "trail");
  const toAshmere = crossing(zone, ID, "ashmere-woods", "trail");
  const riverOut = crossing(zone, ID, "dry-flats", "river");
  zone
    .border("granite", 2, 4)
    .blob([45, 9], [12, 8], "granite", { roughness: 0.3 })
    .blob([30, 18], [5, 4], "granite")
    .blob([44, 36], [6, 5], "granite")
    .blob(SIGNAL, [4, 2], "needles", { only: ["granite"], roughness: 0.2 })
    .blob([20, 30], [11, 7], "grass", { roughness: 0.3 })
    .blob([30, 9], [7, 4], "bracken", { only: ["needles"] })
    .blob([10, 12], [6, 4], "bracken", { only: ["needles"] })
    .blob([36, 30], [6, 4], "bracken", { only: ["needles"] })
    .blob([24, 41], [8, 3], "bracken", { only: ["needles"] })
    .trail([[38, -2], [36, 8], [38, 18], [34, 26], [36, 36], riverOut.inward(3), riverOut.beyond], {
      tile: "water",
      radius: 1.1,
      fray: { tile: "needle-fray", on: ["needles", "bracken"] },
    })
    .blob([35, 25], [2, 1.5], "shallows", { only: ["water"], roughness: 0.1 });

  const trail = {
    tile: "path",
    radius: 1,
    fray: { tile: "needle-fray", on: ["needles", "bracken"] },
    keep: ["shallows"],
  } as const;
  zone
    .trail([toLongneck.beyond, toLongneck.inward(3), [6, 31], [14, 31]], trail)
    .trail(
      [
        [26, 30],
        [30, 27],
        [35, 25],
        [40, 22],
        [42, 16],
        [SIGNAL[0] - 2, SIGNAL[1] + 2],
      ],
      { ...trail, radius: 0.8 },
    )
    .trail([[34, 26], [32, 19], [31, 10], toStillwater.beyond, toStillwater.inward(3)], {
      ...trail,
      radius: 0.9,
    });

  zone
    .stamp(CAMP, COLDSPRING, PREFAB_LEGEND)
    .stamp(at(1, 1), HUT, PREFAB_LEGEND)
    .stamp(at(7, 1), HUT, PREFAB_LEGEND)
    .put("campfire", at(10, 7))
    .put("sign", [11, 29])
    .reserve([10, 28], [3, 3])
    .put("campfire", SIGNAL)
    .reserve([SIGNAL[0] - 3, SIGNAL[1] - 2], [7, 5]);

  zone
    .scatter("pine-base", { on: ["needles"], density: 0.2 })
    .scatter("granite-boulder", { on: ["needles"], density: 0.012 })
    .scatter("conifer-base", { on: ["grass"], density: 0.03, clearance: 2 })
    .scatter("ferns", { on: ["grass"], density: 0.06, clearance: 0 });

  // Cut after the scatter, so the heights' older trees and boulders keep their places.
  zone.trail([[40, 22], [47, 24], [54, EAST_TRAIL_Y], toAshmere.inward(3), toAshmere.beyond], {
    ...trail,
    radius: 0.8,
  });

  const west = crossTo(zone, ID, "longneck-plains", "path");
  const north = crossTo(zone, ID, "stillwater-lagoon", "path");
  const east = crossTo(zone, ID, "ashmere-woods", "path");
  const gather = placeGatherSpots(
    zone,
    [west.spawn.x, west.spawn.y],
    [
      { node: "amber-seam", near: [30, 14], on: ["needles"], beside: ["pine-base"] },
      { node: "amber-seam", near: [44, 30], on: ["needles"], beside: ["pine-base"] },
      { node: "amber-seam", near: [24, 40], on: ["needles"], beside: ["pine-base"] },
      { node: "fern-patch", near: [12, 14], on: ["needles", "grass", "ferns"] },
    ],
  );
  return placeBlueprint(
    {
      id: ID,
      name: "Greypine Heights",
      encounterTable: "greypine-heights",
      ground: "grass",
      tiles: zone.rows(),
      spawns: [west.spawn, north.spawn, east.spawn],
      warps: [west.warp, north.warp, east.warp],
      signs: [
        { x: 11, y: 29, textKey: "coldspring.camp" },
        { x: at(10, 7)[0], y: at(10, 7)[1], textKey: "coldspring.fire" },
        { x: at(9, 3)[0], y: at(9, 3)[1], textKey: "coldspring.paintings" },
        { x: SIGNAL[0], y: SIGNAL[1], textKey: "greypine.signal" },
      ],
      rests: [{ x: at(3, 3)[0], y: at(3, 3)[1], textKey: "coldspring.lodge" }],
      characters: [
        { character: "ilka", x: at(6, 6)[0], y: at(6, 6)[1], facing: "down" },
        { character: "brann", x: at(3, 6)[0], y: at(3, 6)[1], facing: "right" },
      ],
      gatherSpots: gather,
      areas: [
        { name: "Coldspring", x: CAMP[0] - 1, y: CAMP[1] - 1, width: 15, height: 11 },
        { name: "Signal Ridge", x: SIGNAL[0] - 6, y: SIGNAL[1] - 4, width: 12, height: 9 },
      ],
    },
    zone,
  );
}

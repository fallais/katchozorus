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

const ID = "ashmere-woods";
/** Drawn for a 56-tile map, centred on its two cells. */
const ORIGIN: Point = [16, 0];

/** Where the trail from Greypine Heights comes in, through the camp and on to the shore. */
const WEST_TRAIL_Y = 25;

/** Torchreed, the night-fishers' camp, swept clean of ash every morning. */
const CAMP: Point = [10, 24];
const HUT_WEST: Point = [3, 18];
const HUT_EAST: Point = [9, 18];
const FIRE: Point = [13, 23];
const JORO: Point = [15, 23];
const NET_RACK: Point = [18, 20];
const NET_RACKS: readonly Point[] = [NET_RACK, [18, 29]];
const CAMP_SIGN: Point = [4, 27];

/** The swept garden: ferns and horsetails behind a fence, the only green for a day's walk. */
const GARDEN: Point = [6, 29];
const GARDEN_ROWS = ["######", "#^^^^#", "#^^^^#", "######"];
const GARDEN_LEGEND = { ...PREFAB_LEGEND, "^": "ferns" } as const;

/** The lake itself, deep and cold, under the mountain. */
const LAKE: Point = [32, 28];

/** Where the cone-flowers grew and the eye-wings fed, now under the ash. */
const GLADE: Point = [12, 8];
const GLADE_CYCAD: Point = [11, 8];
const BURIED_CYCADS: readonly Point[] = [
  GLADE_CYCAD,
  [7, 6],
  [10, 4],
  [14, 5],
  [17, 7],
  [7, 10],
  [15, 9],
  [9, 12],
  [16, 12],
];

/** The Greyhead, the old mountain that has started breathing ash again. */
const GREYHEAD: Point = [47, 5];

/** A slope on the mountain's foot where the wind keeps the ash thin. */
const SLOPE: Point = [48, 17];

/** Where the trail south leaves the lake shore, down the outflow towards the sea. */
const SOUTH_TRAIL_X = 34;

/** The east bank, cut back by the lake into a low cliff of ash and mud. */
const BANDS: Point = [46, 31];
const BANDS_ROWS = ["BBBBBB", "BBBBBB"];
const BANDS_LEGEND = { B: "ash-bands" } as const;

/**
 * A cold lake in a pine forest under an old mountain that has begun to breathe ash. The ground and
 * the boughs are grey with it; only the night-fishers' camp is swept green.
 */
export function ashmereWoods(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "ashen-needles", 17, ORIGIN);
  const toGreypine = crossing(zone, ID, "greypine-heights", "trail");
  const toEmberstrand = crossing(zone, ID, "emberstrand", "trail");
  const outflow = crossing(zone, ID, "emberstrand", "river");
  zone
    .border("granite", 2, 3)
    .blob(GREYHEAD, [13, 7], "granite", { roughness: 0.3 })
    .blob([42, 13], [14, 6], "greyfall", { only: ["ashen-needles"], roughness: 0.4 })
    .blob(GLADE, [7, 5], "greyfall", { only: ["ashen-needles"], roughness: 0.3 })
    .blob(CAMP, [9, 7.5], "grass", { roughness: 0.2 })
    .blob(LAKE, [13, 8.5], "shallows", { roughness: 0.25 })
    .blob(LAKE, [10.5, 6.5], "water", { roughness: 0.25 })
    .blob([24, 21], [4, 2], "reeds", { only: ["shallows"] })
    .trail([[40, 33], [44, 38], outflow.inward(2), outflow.beyond], {
      tile: "water",
      radius: 1.1,
      fray: { tile: "shallows", on: ["ashen-needles"] },
    })
    .blob([41, 35], [4, 2], "reeds", { only: ["shallows"] })
    .blob([27, 9], [6, 3], "bracken", { only: ["ashen-needles"] })
    .blob([35, 40], [7, 2.5], "bracken", { only: ["ashen-needles"] })
    .blob([51, 38], [4, 3], "bracken", { only: ["ashen-needles"] })
    .blob([8, 38], [5, 2.5], "bracken", { only: ["ashen-needles"] });

  const trail = { tile: "path", radius: 0.8, keep: ["shallows"] } as const;
  zone
    .trail(
      [
        toGreypine.beyond,
        toGreypine.inward(3),
        [-6, WEST_TRAIL_Y],
        [5, WEST_TRAIL_Y],
        [10, WEST_TRAIL_Y],
        [FIRE[0] + 2, FIRE[1] + 2],
        [19, 25],
      ],
      trail,
    )
    .trail(
      [
        [JORO[0], JORO[1] - 1],
        [16, 15],
        [GLADE[0] + 2, GLADE[1] + 3],
      ],
      trail,
    )
    .trail(
      [
        [16, 15],
        [22, 16],
        [32, 17],
        [40, 18],
        [SLOPE[0] - 3, SLOPE[1] + 1],
      ],
      trail,
    )
    .trail(
      [
        [19, 25],
        [19, 33],
        [24, 38],
        [34, 39],
        [43, 38],
        [BANDS[0] + 1, BANDS[1] + 3],
      ],
      trail,
    )
    .trail(
      [
        [12, 31],
        [GARDEN[0] + 2, GARDEN[1] + 6],
      ],
      { ...trail, radius: 0.6 },
    );

  zone
    .stamp(HUT_WEST, HUT, PREFAB_LEGEND)
    .stamp(HUT_EAST, HUT, PREFAB_LEGEND)
    .put("campfire", FIRE)
    .put("net-rack", ...NET_RACKS)
    .reserve([CAMP[0] - 9, CAMP[1] - 7], [19, 15])
    .put("sign", CAMP_SIGN)
    .stamp(GARDEN, GARDEN_ROWS, GARDEN_LEGEND)
    .put("buried-cycad", ...BURIED_CYCADS)
    .reserve([GLADE[0] - 6, GLADE[1] - 4], [13, 9])
    .stamp(BANDS, BANDS_ROWS, BANDS_LEGEND);

  zone
    .scatter("fiddleheads", {
      on: ["greyfall"],
      density: 0.35,
      clearance: 0,
      within: [SLOPE[0] - 5, SLOPE[1] - 3, 11, 7],
    })
    .reserve([SLOPE[0] - 5, SLOPE[1] - 3], [11, 7])
    .scatter("ashen-pine-base", { on: ["ashen-needles"], density: 0.42 })
    .scatter("greyfall-boulder", { on: ["greyfall"], density: 0.03 });

  // Cut after the scatter, so the woods' older trees and boulders keep their places.
  zone.trail(
    [[SOUTH_TRAIL_X, 39], [SOUTH_TRAIL_X, 42], toEmberstrand.inward(3), toEmberstrand.beyond],
    trail,
  );

  const west = crossTo(zone, ID, "greypine-heights", "path");
  const south = crossTo(zone, ID, "emberstrand", "path");
  const gather = placeGatherSpots(
    zone,
    [west.spawn.x, west.spawn.y],
    [
      {
        node: "cone-flower",
        near: [12, 10],
        on: ["greyfall", "ashen-needles"],
        beside: ["buried-cycad"],
      },
      { node: "cone-flower", near: [30, 14], on: ["greyfall", "ashen-needles"] },
      { node: "cone-flower", near: [42, 36], on: ["greyfall", "ashen-needles"] },
      { node: "emberroot-tuft", near: [44, 10], on: ["greyfall"] },
      { node: "amber-seam", near: [24, 36], on: ["ashen-needles"], beside: ["ashen-pine-base"] },
    ],
  );
  return placeBlueprint(
    {
      id: ID,
      name: "Ashmere Woods",
      encounterTable: "ashmere-woods",
      ground: "grass",
      tiles: zone.rows(),
      spawns: [west.spawn, south.spawn],
      warps: [west.warp, south.warp],
      signs: [
        { x: CAMP_SIGN[0], y: CAMP_SIGN[1], textKey: "torchreed.camp" },
        { x: FIRE[0], y: FIRE[1], textKey: "torchreed.fire" },
        { x: NET_RACK[0], y: NET_RACK[1], textKey: "torchreed.nets" },
        { x: GARDEN[0] + 2, y: GARDEN[1], textKey: "torchreed.garden" },
        { x: HUT_WEST[0] + 1, y: HUT_WEST[1] + 2, textKey: "torchreed.hut" },
        { x: GLADE_CYCAD[0], y: GLADE_CYCAD[1], textKey: "ashmere.glade" },
        { x: BANDS[0] + 1, y: BANDS[1] + 1, textKey: "ashmere.bands" },
      ],
      rests: [{ x: HUT_EAST[0] + 2, y: HUT_EAST[1] + 2, textKey: "torchreed.shelter" }],
      characters: [{ character: "joro", x: JORO[0], y: JORO[1], facing: "left" }],
      setBattles: [
        {
          setBattle: "garden-mamenchisaurus",
          x: GARDEN[0] + 1,
          y: GARDEN[1] + 5,
          width: 3,
          height: 1,
          facing: "right",
        },
      ],
      gatherSpots: gather,
      areas: [
        { name: "Torchreed", x: 1, y: 16, width: 18, height: 17 },
        { name: "Ashmere", x: LAKE[0] - 13, y: LAKE[1] - 9, width: 26, height: 18 },
        { name: "Starcone Glade", x: GLADE[0] - 7, y: GLADE[1] - 5, width: 15, height: 10 },
        { name: "Fiddlehead Slope", x: SLOPE[0] - 6, y: SLOPE[1] - 4, width: 13, height: 9 },
        { name: "Banded Cliff", x: BANDS[0] - 2, y: BANDS[1] - 3, width: 10, height: 8 },
      ],
    },
    zone,
  );
}

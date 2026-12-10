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

const ID = "longneck-plains";
/** Drawn for a 66-tile map, centred on its two cells. */
const ORIGIN: Point = [11, 0];

/** Top-left corner of the Drumstone palisade, whose gates face the herd trails west and east. */
const CAMP: Point = [30, 15];
const at = (dx: number, dy: number): Point => [CAMP[0] + dx, CAMP[1] + dy];

/** Hadu keeps watch in the middle of the camp; the drum stone stands outside its east gate. */
const HADU: Point = at(7, 7);
/** Pell sits by the fire, counting calves on a tally bone. */
const PELL: Point = at(9, 9);
const DRUM: Point = [44, 20];

const DRUMSTONE = [
  "#############",
  "#===========#",
  "#===========#",
  "#===========#",
  "#===========#",
  "#===========#",
  "=============",
  "=============",
  "#===========#",
  "#===========#",
  "#===========#",
  "#############",
];

/** Where a stream of the scattered herd has wandered off to, and where the old ford crosses. */
const FORD: Point = [16, 29];
const GROVE: Point = [52, 34];

/** Warm sand south of the camp, where the long-necks bury their eggs next to the bracken. */
const SANDS: Point = [35, 30];
/** The hatched nest the player can look into; the others lie around it. */
const OPEN_NEST: Point = [35, 31];
const NESTS: readonly Point[] = [[31, 29], [33, 30], OPEN_NEST, [37, 29], [39, 30]];

/** Open fern plains crossed by long-neck herds, with Drumstone camp between their trails. */
export function longneckPlains(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "grass", 5, ORIGIN);
  const toLastwater = crossing(zone, ID, "lastwater-basin", "trail");
  const toRedcrag = crossing(zone, ID, "redcrag-badlands", "trail");
  const toGreypine = crossing(zone, ID, "greypine-heights", "trail");
  const riverIn = crossing(zone, ID, "verdant-hollow", "river");
  const riverOut = crossing(zone, ID, "lastwater-basin", "river");
  zone
    .border("conifer-base", 2, 3)
    .blob([12, 10], [9, 6], "bracken", { only: ["grass"] })
    .blob([50, 9], [9, 5], "bracken", { only: ["grass"] })
    .blob([30, 36], [11, 5], "bracken", { only: ["grass"] })
    .blob([8, 37], [5, 4], "bracken", { only: ["grass"] })
    .blob([57, 22], [5, 4], "bracken", { only: ["grass"] })
    .trail(
      [
        riverIn.beyond,
        riverIn.inward(3),
        [-2, 18],
        [7, 22],
        [14, 28],
        [17, 34],
        riverOut.inward(3),
        riverOut.beyond,
      ],
      {
        tile: "water",
        radius: 1.4,
        fray: { tile: "sand-tufts", on: ["grass", "bracken"] },
      },
    )
    .blob(FORD, [3, 2], "shallows", { only: ["water"], roughness: 0.2 })
    .blob(SANDS, [7, 2], "sand", { only: ["grass"], roughness: 0.25 })
    .put("nest", ...NESTS);

  const herdTrail = { tile: "tracks", radius: 1.2, keep: ["shallows"] } as const;
  zone
    .trail([toRedcrag.beyond, toRedcrag.inward(3), [27, 6], [32, 12], [36, 15]], {
      ...herdTrail,
      radius: 1,
    })
    .trail(
      [
        [30, 22],
        [23, 23],
        [18, 27],
        [16, 29],
        [12, 33],
      ],
      herdTrail,
    )
    .trail(
      [[42, 22], [50, 23], [58, 24], [68, 25], toGreypine.inward(3), toGreypine.beyond],
      herdTrail,
    )
    .trail(
      [
        [50, 23],
        [51, 28],
        [GROVE[0] - 3, GROVE[1] - 1],
      ],
      { ...herdTrail, radius: 0.8 },
    );

  zone
    .stamp(CAMP, DRUMSTONE, PREFAB_LEGEND)
    .stamp(at(1, 1), HUT, PREFAB_LEGEND)
    .stamp(at(7, 1), HUT, PREFAB_LEGEND)
    .stamp(at(1, 8), HUT, PREFAB_LEGEND)
    .put("boulder", DRUM)
    .reserve([DRUM[0] - 1, DRUM[1] - 1], [3, 3])
    .put("campfire", at(10, 9))
    .put("sign", [27, 21])
    .reserve([26, 20], [3, 3]);

  zone
    .scatter("cycad", {
      on: ["grass"],
      density: 0.3,
      within: [GROVE[0] - 7, GROVE[1] - 5, 14, 10],
    })
    .scatter("cycad", { on: ["grass"], density: 0.025 })
    .scatter("conifer-base", { on: ["grass"], density: 0.012, clearance: 2 })
    .scatter("boulder", { on: ["grass"], density: 0.006 })
    .scatter("ferns", { on: ["grass"], density: 0.05, clearance: 0 })
    .scatter("horsetails", { on: ["grass"], density: 0.03, clearance: 0 })
    .scatter("sand-tufts", { on: ["sand"], density: 0.1, clearance: 0 })
    .trail([[18, 30], [21, 35], [21, 40], toLastwater.inward(3), toLastwater.beyond], herdTrail);

  const north = crossTo(zone, ID, "redcrag-badlands", "tracks");
  const east = crossTo(zone, ID, "greypine-heights", "tracks");
  const south = crossTo(zone, ID, "lastwater-basin", "tracks");
  const gather = placeGatherSpots(
    zone,
    [north.spawn.x, north.spawn.y],
    [
      { node: "cycad-cone", near: [12, 12], on: ["grass"], beside: ["cycad"] },
      { node: "cycad-cone", near: [54, 30], on: ["grass"], beside: ["cycad"] },
      {
        node: "horsetail-bed",
        near: [18, 32],
        on: ["grass", "horsetails", "sand"],
        beside: ["water"],
      },
      { node: "flint-nodule", near: [50, 10], on: ["grass"] },
    ],
  );
  return placeBlueprint(
    {
      id: ID,
      name: "Longneck Plains",
      encounterTable: "longneck-plains",
      ground: "grass",
      tiles: zone.rows(),
      spawns: [north.spawn, east.spawn, south.spawn],
      warps: [north.warp, east.warp, south.warp],
      signs: [
        { x: 27, y: 21, textKey: "drumstone.camp" },
        { x: DRUM[0], y: DRUM[1], textKey: "drumstone.drum" },
        { x: at(10, 9)[0], y: at(10, 9)[1], textKey: "drumstone.fire" },
        { x: at(9, 3)[0], y: at(9, 3)[1], textKey: "drumstone.hut" },
        { x: OPEN_NEST[0], y: OPEN_NEST[1], textKey: "longneck.nest" },
      ],
      rests: [{ x: at(3, 3)[0], y: at(3, 3)[1], textKey: "drumstone.shelter" }],
      characters: [
        { character: "hadu", x: HADU[0], y: HADU[1], facing: "down" },
        { character: "pell", x: PELL[0], y: PELL[1], facing: "right" },
      ],
      gatherSpots: gather,
      areas: [
        { name: "Drumstone", x: CAMP[0] - 1, y: CAMP[1] - 1, width: 15, height: 14 },
        { name: "Bonewater Ford", x: FORD[0] - 5, y: FORD[1] - 4, width: 10, height: 8 },
        { name: "Cycad Grove", x: GROVE[0] - 8, y: GROVE[1] - 6, width: 16, height: 12 },
        { name: "Warm Sands", x: SANDS[0] - 8, y: SANDS[1] - 1, width: 17, height: 5 },
      ],
    },
    zone,
  );
}

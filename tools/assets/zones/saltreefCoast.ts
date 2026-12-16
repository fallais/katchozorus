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

const ID = "saltreef-coast";
/** Drawn for a 56-tile map; the sea stays on the continent's west coast, the land grows east. */
const ORIGIN: Point = [0, 0];

/** Ketu's hut stands on the sand at the end of the trail. */
const HUT_AT: Point = [19, 25];
const KETU: Point = [24, 24];
/** Where the storm left a sea creature stranded, south of the hut. */
const STRANDED: Point = [19, 33];

/** Asi strings her shells on the open beach north of the hut. */
const ASI: Point = [18, 21];

/** A low limestone headland at the beach's north end, with stone spirals in the blocks at its foot. */
const HEADLAND: Point = [22, 1];
const SPIRAL_STONES: readonly Point[] = [
  [18, 4],
  [22, 4],
  [26, 4],
];
const SPIRAL_SIGN: Point = [22, 4];

/** The tidewalk: a sandbar the falling tide has uncovered, from the beach to the island south. */
const TIDEWALK: readonly Point[] = [
  [25, 26],
  [24, 31],
  [23, 36],
  [18, 40],
  [15, 44],
];

/** A palm-lined beach where the jungle meets a warm, shallow sea. */
export function saltreefCoast(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "grass", 3, ORIGIN);
  const toMirefen = crossing(zone, ID, "mirefen", "trail");
  const toTidewalk = crossing(zone, ID, "tidewalk-isle", "trail");
  const tidewalk = [...TIDEWALK, toTidewalk.inward(1), toTidewalk.beyond];
  zone
    .border("tree-base", 2, 3)
    .blob([-6, 22], [39, 41], "palm-base", { only: ["tree-base"], roughness: 0.15 })
    .blob([-6, 22], [36, 38], "sand-tufts", { roughness: 0.15 })
    .blob([-6, 22], [33, 36], "sand", { roughness: 0.15 })
    .blob([-6, 22], [25, 32], "shallows", { roughness: 0.2 })
    .blob([-6, 22], [21, 30], "water", { roughness: 0.25 })
    .blob([10, 9], [3, 2], "sand", { only: ["water"], roughness: 0.2 })
    .blob([25, 37], [4, 3], "shallows", { only: ["sand"], roughness: 0.3 })
    .blob([41, 10], [6, 3], "fern-thicket", { only: ["grass"] })
    .blob([43, 34], [5, 4], "fern-thicket", { only: ["grass"] })
    .trail(
      [
        toMirefen.beyond,
        toMirefen.inward(3),
        [70, 24],
        [58, 21],
        [47, 23],
        [39, 19],
        [31, 22],
        [25, 24],
      ],
      {
        tile: "path",
        radius: 0.9,
        fray: { tile: "trail-fray", on: ["grass", "fern-thicket"] },
        keep: ["sand", "sand-tufts"],
      },
    )
    .trail(tidewalk, { tile: "sand", radius: 1.8, fray: { tile: "shallows", on: ["water"] } })
    .trail(tidewalk, { tile: "path", radius: 0.9 })
    .put("palm-base", [10, 9])
    .put("sand-boulder", [27, 15])
    .reserve([26, 14], [3, 3])
    .put("sign", [34, 20])
    .reserve([33, 19], [3, 3])
    .stamp(HUT_AT, HUT, PREFAB_LEGEND)
    .reserve([KETU[0] - 1, KETU[1] - 1], [3, 3])
    .put("sand", STRANDED, [STRANDED[0] + 1, STRANDED[1]])
    .reserve([STRANDED[0] - 2, STRANDED[1] - 2], [6, 5]);

  zone
    .scatter("palm-base", { on: ["sand"], density: 0.06 })
    .scatter("sand-boulder", { on: ["sand"], density: 0.008 })
    .scatter("tree-base", { on: ["grass"], density: 0.05 })
    .scatter("tree-fern-base", { on: ["grass"], density: 0.02 })
    .scatter("cycad", { on: ["grass"], density: 0.02 })
    .scatter("ferns", { on: ["grass"], density: 0.05, clearance: 0 });

  // Laid after the scatter, so the beach's older palms and boulders keep their places.
  zone
    .blob(HEADLAND, [6, 2.4], "limestone", {
      only: ["sand", "sand-tufts", "palm-base", "sand-boulder"],
      roughness: 0.2,
    })
    .put("sand", ...SPIRAL_STONES.map(([x, y]): Point => [x, y + 1]))
    .put("spiral-stone", ...SPIRAL_STONES);

  const east = crossTo(zone, ID, "mirefen", "path");
  const south = crossTo(zone, ID, "tidewalk-isle", "path");
  const gather = placeGatherSpots(
    zone,
    [east.spawn.x, east.spawn.y],
    [
      { node: "flint-nodule", near: [30, 8], on: ["grass", "sand"], beside: ["limestone"] },
      { node: "flint-nodule", near: [40, 30], on: ["grass", "sand"] },
      { node: "fern-patch", near: [38, 18], on: ["grass", "ferns"] },
      { node: "dark-reef-stone", near: [15, 5], on: ["sand"], beside: ["limestone"] },
      { node: "dark-reef-stone", near: [21, 6], on: ["sand"], beside: ["limestone"] },
      { node: "dark-reef-stone", near: [28, 5], on: ["sand"], beside: ["limestone"] },
    ],
  );
  return placeBlueprint(
    {
      id: ID,
      name: "Saltreef Coast",
      encounterTable: "saltreef-coast",
      ground: "grass",
      tiles: zone.rows(),
      spawns: [east.spawn, south.spawn],
      warps: [east.warp, south.warp],
      signs: [
        { x: 34, y: 20, textKey: "saltreef.shore" },
        { x: 27, y: 15, textKey: "saltreef.rock" },
        { x: HUT_AT[0] + 1, y: HUT_AT[1] + 2, textKey: "saltreef.hut" },
        { x: SPIRAL_SIGN[0], y: SPIRAL_SIGN[1], textKey: "saltreef.spirals" },
      ],
      rests: [{ x: HUT_AT[0] + 2, y: HUT_AT[1] + 2, textKey: "saltreef.hammock" }],
      characters: [
        { character: "ketu", x: KETU[0], y: KETU[1], facing: "left" },
        { character: "asi", x: ASI[0], y: ASI[1], facing: "right" },
      ],
      setBattles: [
        {
          setBattle: "stranded-plesiosaurus",
          x: STRANDED[0],
          y: STRANDED[1],
          width: 2,
          height: 1,
          facing: "left",
        },
      ],
      gatherSpots: gather,
      areas: [{ name: "Spiral Rocks", x: HEADLAND[0] - 8, y: 0, width: 17, height: 8 }],
    },
    zone,
  );
}

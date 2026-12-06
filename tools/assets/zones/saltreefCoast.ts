import { HUT, PREFAB_LEGEND } from "./prefabs";
import { link, type ZoneBlueprint } from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const WIDTH = 56;
const HEIGHT = 44;

/** Ketu's hut stands on the sand at the end of the trail. */
const HUT_AT: Point = [19, 25];
const KETU: Point = [24, 24];
/** Where the storm left a sea creature stranded, south of the hut. */
const STRANDED: Point = [19, 33];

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
  const zone = new ZoneBuilder(WIDTH, HEIGHT, "grass", 3)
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
        [57, 22],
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
    .trail(TIDEWALK, { tile: "sand", radius: 1.8, fray: { tile: "shallows", on: ["water"] } })
    .trail(TIDEWALK, { tile: "path", radius: 0.9 })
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

  const east = link(zone.exit("east", "path", 22), "from-mirefen", {
    map: "mirefen",
    spawn: "from-saltreef-coast",
  });
  const south = link(zone.exit("south", "path", 15), "from-tidewalk-isle", {
    map: "tidewalk-isle",
    spawn: "from-saltreef-coast",
  });
  return {
    id: "saltreef-coast",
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
    ],
    rests: [{ x: HUT_AT[0] + 2, y: HUT_AT[1] + 2, textKey: "saltreef.hammock" }],
    characters: [{ character: "ketu", x: KETU[0], y: KETU[1], facing: "left" }],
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
    areas: [],
  };
}

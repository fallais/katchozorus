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

const ID = "tidewalk-isle";
/** Drawn for a 54×40 map; the sea around the isle fills the rest. */
const ORIGIN: Point = [0, 0];

/** The middle of the island; the sea runs all round it. */
const ISLE: Point = [29, 25];

/** Shellmound sits on its own hill of opened shells, in the island's south-west. */
const MOUND: Point = [15, 28];
const HUT_WEST: Point = [9, 24];
const HUT_EAST: Point = [16, 24];
const FIRE: Point = [15, 30];
const ONDI: Point = [13, 30];
const SULI: Point = [17, 30];

/** Where the tidewalk comes ashore, with the tide post above the waterline. */
const LANDING: Point = [19, 14];
const TIDE_POST: Point = [22, 14];
/** The north beach, where the big prints come up out of the sea. */
const BEACH: Point = [30, 14];

/** The long-necks' feeding wood, cropped bare to the height of a hut. */
const CROPWOOD: Point = [39, 21];
const CROPPED_TREE: Point = [37, 20];

/**
 * A low island off the Saltreef Coast, reached over a sandbar the falling tide has uncovered. Its
 * shell-folk live on a mound of shells, and its long-necks are no taller than their huts.
 */
export function tidewalkIsle(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "water", 11, ORIGIN);
  const toSaltreef = crossing(zone, ID, "saltreef-coast", "trail");
  zone
    .blob(ISLE, [24, 14], "shallows", { roughness: 0.2 })
    .blob(ISLE, [21.5, 12], "sand", { roughness: 0.2 })
    .blob(ISLE, [19.5, 10.5], "sand-tufts", { roughness: 0.2 })
    .blob(ISLE, [18, 9.5], "grass", { roughness: 0.25 })
    .trail([toSaltreef.beyond, toSaltreef.inward(3), [15, 4], [17, 9], LANDING], {
      tile: "sand",
      radius: 1.8,
      fray: { tile: "shallows", on: ["water"] },
    })
    .blob(CROPWOOD, [8, 5], "fern-thicket", { only: ["grass"], roughness: 0.3 })
    .blob([27, 32], [6, 3], "fern-thicket", { only: ["grass"] })
    .blob([41, 31], [4, 3], "fern-thicket", { only: ["grass"] })
    .blob(MOUND, [7, 5], "shells", { only: ["grass", "sand-tufts"], roughness: 0.15 });

  const trail = {
    tile: "path",
    radius: 0.9,
    fray: { tile: "trail-fray", on: ["grass", "fern-thicket"] },
  } as const;
  zone
    .trail(
      [
        toSaltreef.beyond,
        toSaltreef.inward(3),
        [15, 4],
        [17, 9],
        LANDING,
        [19, 19],
        [22, 23],
        [21, 28],
      ],
      {
        ...trail,
        keep: ["shells"],
      },
    )
    .trail(
      [
        [19, 19],
        [27, 21],
        [33, 20],
      ],
      { ...trail, radius: 0.7 },
    );

  zone
    .stamp(HUT_WEST, HUT, PREFAB_LEGEND)
    .stamp(HUT_EAST, HUT, PREFAB_LEGEND)
    .put("shell-campfire", FIRE)
    .reserve([MOUND[0] - 7, MOUND[1] - 5], [15, 11])
    .put("tide-post", TIDE_POST)
    .reserve([TIDE_POST[0] - 1, TIDE_POST[1] - 1], [3, 3])
    .put("tree-fern-base", CROPPED_TREE)
    .put("sign", [24, 27])
    .reserve([23, 26], [3, 3])
    .reserve([BEACH[0] - 2, BEACH[1] - 2], [6, 4]);

  zone
    .scatter("tree-fern-base", {
      on: ["fern-thicket", "grass"],
      density: 0.4,
      clearance: 0,
      within: [CROPWOOD[0] - 8, CROPWOOD[1] - 5, 16, 10],
    })
    .scatter("cycad", { on: ["grass"], density: 0.05 })
    .scatter("palm-base", { on: ["sand"], density: 0.05 })
    .scatter("sand-boulder", { on: ["sand"], density: 0.01 })
    .scatter("ferns", { on: ["grass"], density: 0.05, clearance: 0 })
    .scatter("sand-tufts", { on: ["sand"], density: 0.06, clearance: 0 });

  const north = crossTo(zone, ID, "saltreef-coast", "path");
  const gather = placeGatherSpots(
    zone,
    [north.spawn.x, north.spawn.y],
    [
      { node: "cycad-cone", near: [36, 26], on: ["grass", "sand"], beside: ["cycad"] },
      { node: "fern-patch", near: [26, 30], on: ["grass", "ferns"] },
    ],
  );
  return placeBlueprint(
    {
      id: ID,
      name: "Tidewalk Isle",
      encounterTable: "tidewalk-isle",
      ground: "shells",
      tiles: zone.rows(),
      spawns: [north.spawn],
      warps: [north.warp],
      signs: [
        { x: 24, y: 27, textKey: "shellmound.camp" },
        { x: TIDE_POST[0], y: TIDE_POST[1], textKey: "tidewalk.post" },
        { x: CROPPED_TREE[0], y: CROPPED_TREE[1], textKey: "tidewalk.cropwood" },
        { x: FIRE[0], y: FIRE[1], textKey: "shellmound.fire" },
        { x: HUT_WEST[0] + 1, y: HUT_WEST[1] + 2, textKey: "shellmound.hut" },
      ],
      rests: [{ x: HUT_EAST[0] + 2, y: HUT_EAST[1] + 2, textKey: "shellmound.shelter" }],
      characters: [
        { character: "ondi", x: ONDI[0], y: ONDI[1], facing: "right" },
        { character: "suli", x: SULI[0], y: SULI[1], facing: "left" },
      ],
      setBattles: [
        {
          setBattle: "tidewalk-megalosaurus",
          x: BEACH[0],
          y: BEACH[1],
          width: 3,
          height: 1,
          facing: "left",
        },
      ],
      gatherSpots: gather,
      areas: [
        { name: "Tidewalk", x: 11, y: 0, width: 10, height: 12 },
        { name: "Shellmound", x: MOUND[0] - 8, y: MOUND[1] - 6, width: 17, height: 12 },
        { name: "North Beach", x: 18, y: 11, width: 20, height: 5 },
        { name: "Cropwood", x: CROPWOOD[0] - 8, y: CROPWOOD[1] - 5, width: 17, height: 11 },
      ],
    },
    zone,
  );
}

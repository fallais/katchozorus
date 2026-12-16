import { HUT, PREFAB_LEGEND } from "./prefabs";
import { STEPPING_ISLES_ID, STEPPING_ISLES_ROW } from "./steppingIsles";
import { canvasOf, crossing, crossTo, link, placeGatherSpots, type ZoneBlueprint } from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "panthalassa-reach";

/** A hamlet: two huts round a fire on the clifftop, no palisade. */
const WENNAS_HUT: Point = [35, 6];
const HUT_EAST: Point = [44, 6];
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE: Point = [42, 11];
const SPRAYCLIFF_SIGN: Point = [49, 15];

/** The top row of the sea cliff at each column; it rises and falls along the shore. */
const cliffTop = (x: number): number => 25 + Math.round(2 * Math.sin(x / 7));
const CLIFF_ROWS = 3;
const BEACH_ROWS = 2;
const beachEnd = (x: number): number => cliffTop(x) + CLIFF_ROWS + BEACH_ROWS;
/** Where a gully runs down through the cliff from the hamlet to the beach, on a low stretch of it. */
const GULLY_X = 33;
/** Where the stream falls through its cleft onto the beach, on a stretch where the cliff runs level. */
const CLEFT_X = 55;
const CLEFT_WIDTH = 2;
const STREAM_HEAD: Point = [60, 3];
/** Where the road from Cinder Gate fords the stream. */
const FORD: Point = [58, 14];
/** The bay, the headlands that pinch it to a channel, and the sandspit out to where the great bull lies. */
const BAY: Point = [50, 38];
const BULL: Point = [46, 40];
/** Where the reef the lowest tide uncovers starts, at the west end of the beach. */
const REEF_POST: Point = [6, STEPPING_ISLES_ROW - 1];
/** Where the cliff west of the gully is banded with the bones of swimmers, low enough to dig. */
const BONE_CLIFF_X = 25;

/** Clifftops above the world ocean, and below them the bay where the great swimmers calve. */
export function panthalassaReach(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "clay", 54);
  const toGate = crossing(zone, ID, "cinder-gate", "trail");
  const toFernwall = crossing(zone, ID, "fernwall-highlands", "trail");
  const toOcean = crossing(zone, ID, "panthalassa", "river");

  zone
    .border("limestone", 2, 3)
    .blob(BAY, [36, 9], "shallows", { roughness: 0.2 })
    .blob([BAY[0], BAY[1] + 2], [22, 5], "water", { roughness: 0.25 })
    .blob([20, 44], [27, 6], "limestone", { roughness: 0.25 })
    .blob([80, 44], [27, 6], "limestone", { roughness: 0.25 })
    .trail([[BAY[0], BAY[1] + 2], toOcean.inward(2), toOcean.beyond], { tile: "water", radius: 2 });
  for (let x = 0; x < zone.width; x += 1) {
    const top = cliffTop(x);
    for (let y = 0; y < zone.height; y += 1) {
      const here = zone.get(x, y);
      if (here === "limestone") continue;
      if (y < top) {
        if (here !== "clay") zone.put("clay", [x, y]);
      } else if (y < top + CLIFF_ROWS) {
        zone.put("sea-cliff", [x, y]);
      } else if (y < beachEnd(x) || here === "clay") {
        zone.put("sand", [x, y]);
      }
    }
  }
  const spit: Point[] = [
    [BULL[0] - 1, beachEnd(BULL[0] - 1) - 1],
    [BULL[0] - 1.5, BULL[1] - 6],
    [BULL[0] + 0.5, BULL[1] - 2],
  ];
  zone
    .trail([...spit, [BULL[0], BULL[1] + 1]], {
      tile: "shallows",
      radius: 2.4,
      keep: ["sea-cliff", "sand", "limestone"],
    })
    .trail(spit, { tile: "sand", radius: 1.1, keep: ["sea-cliff"] })
    .blob([18, 12], [9, 5], "dry-grass", { only: ["clay"] })
    .blob([70, 9], [9, 5], "dry-grass", { only: ["clay"] })
    .blob([66, 20], [6, 2], "dry-grass", { only: ["clay"] })
    .blob([10, 21], [5, 2], "dry-grass", { only: ["clay"] });

  zone.trail([STREAM_HEAD, [58, 10], FORD, [CLEFT_X + 0.5, cliffTop(CLEFT_X) - 1]], {
    tile: "water",
    radius: 0.9,
  });
  for (let x = CLEFT_X; x < CLEFT_X + CLEFT_WIDTH; x += 1) {
    const top = cliffTop(x);
    for (let dy = 0; dy < CLIFF_ROWS; dy += 1) zone.put("waterfall", [x, top + dy]);
    for (let y = top + CLIFF_ROWS; y < beachEnd(x); y += 1) zone.put("shallows", [x, y]);
  }
  zone
    .trail(
      [
        [REEF_POST[0] + 4, STEPPING_ISLES_ROW],
        [REEF_POST[0], STEPPING_ISLES_ROW],
        [-2, STEPPING_ISLES_ROW],
      ],
      { tile: "slabs", radius: 0.5 },
    )
    .put("tide-post", REEF_POST);
  const trail = { tile: "path", radius: 1, keep: ["water"] } as const;
  zone
    .trail(
      [
        toGate.beyond,
        toGate.inward(4),
        [72, 17],
        [FORD[0] + 3, FORD[1] + 1],
        [52, 13],
        [FIRE[0], FIRE[1] + 2],
      ],
      trail,
    )
    .blob(FORD, [1.6, 1.4], "shallows", { roughness: 0 })
    .trail([[FIRE[0] - 2, FIRE[1] + 1], [33, 9], toFernwall.inward(4), toFernwall.beyond], trail)
    .trail(
      [
        [FIRE[0] - 1, FIRE[1] + 2],
        [GULLY_X, cliffTop(GULLY_X) - 3],
        [GULLY_X, cliffTop(GULLY_X) + CLIFF_ROWS],
      ],
      { tile: "sand", radius: 0.8 },
    );

  zone
    .stamp(WENNAS_HUT, HUT, PREFAB_LEGEND)
    .stamp(HUT_EAST, HUT, PREFAB_LEGEND)
    .put("clay-campfire", FIRE)
    .put("clay-sign", SPRAYCLIFF_SIGN)
    .reserve([SPRAYCLIFF_SIGN[0] - 1, SPRAYCLIFF_SIGN[1] - 1], [3, 3])
    .put("shallows", [BULL[0] - 1, BULL[1]], BULL, [BULL[0] + 1, BULL[1]])
    .reserve([BULL[0] - 1, BULL[1] - 1], [3, 2]);

  zone
    .scatter("dead-tree-base", { on: ["clay"], density: 0.012 })
    .scatter("clay-boulder", { on: ["clay"], density: 0.008 })
    .scatter("sand-boulder", { on: ["sand"], density: 0.015 })
    .scatter("sand-driftwood", { on: ["sand"], density: 0.02 })
    .scatter("sand-tufts", { on: ["sand"], density: 0.03, clearance: 0 });

  const east = crossTo(zone, ID, "cinder-gate", "path");
  const north = crossTo(zone, ID, "fernwall-highlands", "path");
  const reef = link(zone.exit("west", "slabs", STEPPING_ISLES_ROW), "from-stepping-isles", {
    map: STEPPING_ISLES_ID,
    spawn: "from-panthalassa-reach",
  });
  const gather = placeGatherSpots(
    zone,
    [east.spawn.x, east.spawn.y],
    [
      { node: "flint-nodule", near: [24, 22], on: ["clay"], beside: ["limestone"] },
      { node: "flint-nodule", near: [76, 24], on: ["clay"], beside: ["limestone"] },
      { node: "horsetail-bed", near: [57, 9], on: ["clay", "dry-grass"], beside: ["water"] },
      { node: "fern-patch", near: [14, 8], on: ["clay", "dry-grass"] },
      { node: "forkfern-bush", near: [40, 10], on: ["clay", "dry-grass"] },
      { node: "stonewood-log", near: [50, 28], on: ["clay"], beside: ["limestone"] },
      { node: "swimmer-bones", near: [21, 29], on: ["sand"], beside: ["sea-cliff"] },
      { node: "swimmer-bones", near: [29, 27], on: ["sand"], beside: ["sea-cliff"] },
    ],
  );

  const point = ([x, y]: Point) => ({ x, y });
  const sign = (spot: Point, textKey: string) => ({ ...point(spot), textKey });
  return {
    id: ID,
    name: "Panthalassa Reach",
    encounterTable: ID,
    ground: "clay",
    tiles: zone.rows(),
    spawns: [east.spawn, north.spawn, reef.spawn],
    warps: [east.warp, north.warp, reef.warp],
    signs: [
      sign(SPRAYCLIFF_SIGN, "spraycliff.camp"),
      sign(FIRE, "spraycliff.fire"),
      sign(hutDoor(HUT_EAST), "spraycliff.hut"),
      sign([BONE_CLIFF_X, cliffTop(BONE_CLIFF_X) + CLIFF_ROWS - 1], "spraycliff.bone-cliff"),
      sign(REEF_POST, "spraycliff.reef"),
    ],
    rests: [sign(hutDoor(WENNAS_HUT), "spraycliff.shelter")],
    characters: [
      { character: "wenna", ...point([FIRE[0] + 1, FIRE[1] + 1]), facing: "left" },
      {
        character: "imke",
        ...point([hutDoor(HUT_EAST)[0] + 1, hutDoor(HUT_EAST)[1] + 1]),
        facing: "down",
      },
    ],
    setBattles: [
      {
        setBattle: "channel-shonisaurus",
        x: BULL[0] - 1,
        y: BULL[1],
        width: 3,
        height: 1,
        facing: "left",
      },
    ],
    gatherSpots: gather,
    areas: [
      { name: "Spraycliff", x: WENNAS_HUT[0] - 2, y: WENNAS_HUT[1] - 2, width: 18, height: 11 },
      // Before the bay, so the beach under the bones is the cliff's and not the bay's.
      { name: "Bone Cliff", x: BONE_CLIFF_X - 8, y: 22, width: 15, height: 10 },
      { name: "Calving Bay", x: 12, y: 26, width: 66, height: BULL[1] - 29 },
      { name: "Bay Mouth", x: 30, y: BULL[1] - 3, width: 36, height: zone.height - BULL[1] + 3 },
    ],
  };
}

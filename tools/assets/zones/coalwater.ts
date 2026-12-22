import { GREY_BAND_ID } from "./greyBand";
import { HUT, OUTCROP, PREFAB_LEGEND } from "./prefabs";
import { canvasOf, crossing, crossTo, placeGatherSpots, type ZoneBlueprint } from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "coalwater";

/** Where the pass through the clay comes out, in a knoll above the swamp. */
const KNOLL: Point = [6, 9];
const PASS_MOUTH: Point = [KNOLL[0] + 2, KNOLL[1] + 2];

/** Peatlight, a hamlet on the one dry bank: two huts round a fire of cut peat. */
const NOORS_HUT: Point = [29, 13];
const FENNS_HUT: Point = [38, 12];
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE: Point = [35, 19];
const PEATLIGHT_SIGN: Point = [42, 22];

/** The black pools where the great snakes lie. */
const POOLS: Point = [18, 34];
/** The bay the river runs out into, and the shark that came in over its bar. */
const BAY: Point = [86, 31];
const SHARK: Point = [70, 33];
const CASS_AT: Point = [62, 29];

/** A swamp as hot as a kiln, where the first big beasts after the giants grew up. */
export function coalwater(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "grass", 71);
  const toLonggrass = crossing(zone, ID, "longgrass", "trail");
  const river = crossing(zone, ID, "longgrass", "river");

  const onGrass = { only: ["grass"] } as const;
  zone
    .border("tree-base", 2, 3)
    .blob(POOLS, [14, 7], "reeds", onGrass)
    .blob([POOLS[0] - 5, POOLS[1]], [5, 3], "mud", { roughness: 0.3 })
    .blob([POOLS[0] - 5, POOLS[1]], [3, 1.6], "water", { roughness: 0.2 })
    .blob([POOLS[0] + 7, POOLS[1] + 2], [4, 2.5], "mud", { roughness: 0.3 })
    .blob([POOLS[0] + 7, POOLS[1] + 2], [2.4, 1.3], "water", { roughness: 0.2 })
    .blob([49, 8], [7, 4], "fern-thicket", onGrass)
    .blob([44, 35], [9, 4], "fern-thicket", onGrass)
    .blob([68, 10], [5, 5], "reeds", onGrass)
    .blob(BAY, [25, 12], "sand", { roughness: 0.2 })
    .blob(BAY, [20, 9.5], "shallows", { roughness: 0.2 })
    .blob([BAY[0] + 2, BAY[1]], [12, 7], "water", { roughness: 0.2 })
    .trail([river.beyond, river.inward(5), [75, 13], [77, 20], [80, 28]], {
      tile: "water",
      radius: 1.4,
    });

  const trail = { tile: "path", radius: 1, keep: ["water", "shallows"] } as const;
  const narrow = { tile: "path", radius: 0.7, keep: ["water", "shallows"] } as const;
  zone
    .trail(
      [
        [PASS_MOUTH[0], PASS_MOUTH[1] + 1],
        [12, 16],
        [22, 20],
        [FIRE[0] - 2, FIRE[1] + 1],
      ],
      trail,
    )
    .trail(
      [[FIRE[0] + 2, FIRE[1] + 1], [48, 19], [57, 14], toLonggrass.inward(5), toLonggrass.beyond],
      trail,
    )
    .trail([[48, 19], [54, 25], CASS_AT], narrow)
    .trail(
      [
        [22, 20],
        [20, 25],
        [19, 28],
      ],
      narrow,
    )
    .blob(FIRE, [6, 3], "path", { only: ["grass"] });

  zone
    .stamp(KNOLL, OUTCROP, PREFAB_LEGEND)
    .stamp(NOORS_HUT, HUT, PREFAB_LEGEND)
    .stamp(FENNS_HUT, HUT, PREFAB_LEGEND)
    .put("campfire", FIRE)
    .put("sign", PEATLIGHT_SIGN)
    .reserve([PEATLIGHT_SIGN[0] - 1, PEATLIGHT_SIGN[1] - 1], [3, 3])
    .reserve([FIRE[0] - 3, FIRE[1] - 2], [7, 5])
    .put("shallows", [SHARK[0] - 1, SHARK[1]], SHARK, [SHARK[0] + 1, SHARK[1]])
    .reserve([SHARK[0] - 3, SHARK[1] - 1], [5, 3]);

  zone
    .scatter("tree-base", { on: ["grass", "fern-thicket"], density: 0.05 })
    .scatter("palm-base", { on: ["sand"], density: 0.05 })
    .scatter("tree-fern-base", { on: ["grass"], density: 0.05 })
    .scatter("ferns", { on: ["grass"], density: 0.05, clearance: 0 })
    .scatter("shells", { on: ["sand"], density: 0.05, clearance: 0 })
    .scatter("mud-ribs", { on: ["mud"], density: 0.03, clearance: 1 });

  const north = crossTo(zone, ID, "longgrass", "path");
  const gather = placeGatherSpots(
    zone,
    [north.spawn.x, north.spawn.y],
    [
      { node: "magnolia-tree", near: [46, 12], on: ["grass", "fern-thicket", "ferns"] },
      { node: "magnolia-tree", near: [40, 32], on: ["grass", "fern-thicket", "ferns"] },
      {
        node: "water-lily",
        near: [16, 30],
        on: ["grass", "reeds", "mud"],
        beside: ["water", "mud"],
      },
      { node: "water-lily", near: [72, 16], on: ["grass", "reeds"], beside: ["water"] },
      { node: "horsetail-bed", near: [28, 34], on: ["grass", "mud", "reeds"], beside: ["mud"] },
      { node: "fern-patch", near: [24, 12], on: ["grass", "ferns"] },
      { node: "amber-seam", near: [52, 38], on: ["grass", "ferns"], beside: ["tree-base"] },
    ],
  );

  const point = ([x, y]: Point) => ({ x, y });
  const sign = (spot: Point, textKey: string) => ({ ...point(spot), textKey });
  return {
    id: ID,
    name: "Coalwater",
    encounterTable: ID,
    ground: "grass",
    tiles: zone.rows(),
    spawns: [
      north.spawn,
      { name: `from-${GREY_BAND_ID}`, x: PASS_MOUTH[0], y: PASS_MOUTH[1] + 1, facing: "down" },
    ],
    warps: [
      north.warp,
      {
        ...point(PASS_MOUTH),
        width: 1,
        height: 1,
        targetMap: GREY_BAND_ID,
        targetSpawn: `from-${ID}`,
      },
    ],
    signs: [
      sign(PEATLIGHT_SIGN, "peatlight.camp"),
      sign(FIRE, "peatlight.fire"),
      sign(hutDoor(FENNS_HUT), "peatlight.hut"),
    ],
    rests: [sign(hutDoor(NOORS_HUT), "peatlight.shelter")],
    characters: [
      { character: "noor", ...point([FIRE[0] - 1, FIRE[1] + 1]), facing: "down" },
      { character: "fenn", ...point([FIRE[0] + 3, FIRE[1] - 1]), facing: "left" },
      { character: "cass", ...point(CASS_AT), facing: "right" },
    ],
    setBattles: [
      {
        setBattle: "tooth-bay-megalodon",
        x: SHARK[0] - 1,
        y: SHARK[1],
        width: 3,
        height: 1,
        facing: "left",
      },
    ],
    gatherSpots: gather,
    areas: [
      { name: "Peatlight", x: 26, y: 9, width: 20, height: 15 },
      { name: "Coal Pools", x: 3, y: 26, width: 31, height: 16 },
      { name: "Beak Thicket", x: 36, y: 29, width: 18, height: 13 },
      { name: "Old Bank", x: 62, y: 3, width: 14, height: 14 },
      { name: "Tooth Bay", x: 58, y: 18, width: 30, height: 26 },
    ],
  };
}

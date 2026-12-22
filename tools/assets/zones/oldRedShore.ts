import { HUT, PREFAB_LEGEND } from "./prefabs";
import { canvasOf, crossTo, crossing, placeGatherSpots, type ZoneBlueprint } from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "old-red-shore";

const LANDFALL_LEGEND = { ...PREFAB_LEGEND, "#": "red-palisade", "=": "red-trail" } as const;

/** Top-left corner of Landfall's palisade, above the tide line. */
const LANDFALL_AT: Point = [20, 4];
const LANDFALL_SIZE: Point = [22, 12];
/** First of the three open tiles in the south wall. */
const SOUTH_GATE_AT = 9;
const village = (dx: number, dy: number): Point => [LANDFALL_AT[0] + dx, LANDFALL_AT[1] + dy];

function landfallRows(): string[] {
  const [width, height] = LANDFALL_SIZE;
  return Array.from({ length: height }, (_, row) =>
    Array.from({ length: width }, (_, column) => {
      if (row === height - 1) {
        return column >= SOUTH_GATE_AT && column < SOUTH_GATE_AT + 3 ? "=" : "#";
      }
      return row === 0 || column === 0 || column === width - 1 ? "#" : " ";
    }).join(""),
  );
}

const SOUTH_GATE = village(SOUTH_GATE_AT + 1, LANDFALL_SIZE[1]);
const MARLS_HUT = village(2, 2);
const REVAS_HUT = village(9, 2);
const BRAMS_HUT = village(15, 2);
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE = village(10, 8);
const LANDFALL_SIGN: Point = [27, 18];

const SHEAR_WATER: Point = [14, 32];
/** The bay's edge, where the armoured fish comes in. */
const SHEARS: Point = [20, 28];
const ELBOW_FLATS: Point = [42, 35];
const DROWNED_ROOTS: Point = [72, 11];
const CLAW_POOLS: Point = [75, 33];

/** A red river's mouth, with the first trees on its banks and fish that have begun to climb out. */
export function oldRedShore(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "red-earth", 82);
  const toSea = crossing(zone, ID, "first-sea", "trail");
  const toForest = crossing(zone, ID, "scale-forest", "trail");

  const onEarth = { only: ["red-earth"] } as const;
  zone
    .border("mesa", 2, 3)
    .blob([0, 22], [9, 9], "sand", { roughness: 0.3 })
    .blob(SHEAR_WATER, [19, 8], "sand", { roughness: 0.2 })
    .blob(SHEAR_WATER, [16, 6.5], "shallows", { roughness: 0.2 })
    .blob([SHEAR_WATER[0] - 2, SHEAR_WATER[1] + 2], [8, 2.6], "water", { roughness: 0.25 })
    .blob([44, 21], [8, 3], "first-shoots", onEarth)
    .blob([14, 18], [5, 2.5], "first-shoots", onEarth)
    .blob([56, 34], [5, 4], "first-shoots", onEarth)
    .blob(ELBOW_FLATS, [12, 6], "mud", { ...onEarth, roughness: 0.3 })
    .blob([ELBOW_FLATS[0], ELBOW_FLATS[1] + 1], [9, 3.5], "shallows", { roughness: 0.3 })
    .blob([ELBOW_FLATS[0] + 4, ELBOW_FLATS[1] - 4], [5, 2], "first-shoots", { only: ["mud"] })
    .blob(DROWNED_ROOTS, [13, 8], "mud", { ...onEarth, roughness: 0.3 })
    .blob(DROWNED_ROOTS, [11, 6], "first-shoots", { only: ["mud"] })
    .blob(DROWNED_ROOTS, [6, 3], "shallows", { roughness: 0.3 })
    .blob(CLAW_POOLS, [11, 8], "mud", { ...onEarth, roughness: 0.3 })
    .blob(CLAW_POOLS, [9, 6], "shallows", { roughness: 0.3 })
    .blob([CLAW_POOLS[0] + 2, CLAW_POOLS[1] + 1], [4, 2.5], "water", { roughness: 0.2 })
    .trail(
      [
        [66, 13],
        [60, 17],
        [54, 22],
        [48, 28],
        [44, 32],
      ],
      { tile: "water", radius: 1.2, keep: ["shallows"] },
    );

  const trail = { tile: "red-trail", radius: 1, keep: ["shallows"] } as const;
  const narrow = { tile: "red-trail", radius: 0.7, keep: ["shallows"] } as const;
  zone
    .trail(
      [
        [51, 22],
        [58, 23],
      ],
      { tile: "shallows", radius: 1.6 },
    )
    .trail(
      [toSea.beyond, toSea.inward(4), [16, 22], [30, 21], [42, 22], [54, 22.5], [60, 25]],
      trail,
    )
    .trail([[60, 25], [62, 32], toForest.inward(5), toForest.beyond], trail)
    .trail([SOUTH_GATE, [30, 21]], trail)
    .trail(
      [
        [24, 21],
        [22, 24],
        [SHEARS[0] + 2, SHEARS[1] - 2],
      ],
      narrow,
    )
    .trail(
      [
        [38, 22],
        [39, 26],
        [38, 29],
      ],
      narrow,
    )
    .trail(
      [
        [60, 25],
        [66, 21],
        [70, 18],
      ],
      narrow,
    )
    .trail(
      [
        [61, 28],
        [64, 29],
        [66, 30],
      ],
      narrow,
    );

  zone.stamp(LANDFALL_AT, landfallRows(), LANDFALL_LEGEND);
  for (const hut of [MARLS_HUT, REVAS_HUT, BRAMS_HUT]) zone.stamp(hut, HUT, PREFAB_LEGEND);
  zone
    .put("red-campfire", FIRE)
    .put("red-sign", LANDFALL_SIGN)
    .reserve([LANDFALL_SIGN[0] - 1, LANDFALL_SIGN[1] - 1], [3, 3])
    .reserve([LANDFALL_AT[0] + 1, LANDFALL_AT[1] + 1], [LANDFALL_SIZE[0] - 2, LANDFALL_SIZE[1] - 2])
    .put("shallows", SHEARS, [SHEARS[0] + 1, SHEARS[1]])
    .reserve([SHEARS[0] - 1, SHEARS[1] - 1], [4, 3]);

  zone
    .scatter("first-tree-base", {
      on: ["first-shoots", "mud"],
      density: 0.12,
      within: [58, 3, 28, 17],
    })
    .scatter("first-tree-base", { on: ["red-earth"], density: 0.05 })
    .scatter("red-boulder", { on: ["red-earth"], density: 0.015 })
    .scatter("shells", { on: ["sand"], density: 0.05, clearance: 0 });

  const west = crossTo(zone, ID, "first-sea", "red-trail");
  const south = crossTo(zone, ID, "scale-forest", "red-trail");
  const gather = placeGatherSpots(
    zone,
    [west.spawn.x, west.spawn.y],
    [
      { node: "horsetail-bed", near: [36, 28], on: ["red-earth", "mud"] },
      { node: "horsetail-bed", near: [64, 18], on: ["red-earth", "mud"] },
      { node: "shale-bank", near: [48, 12], on: ["red-earth"] },
      { node: "shale-bank", near: [80, 24], on: ["red-earth"], beside: ["mesa"] },
      { node: "dark-reef-stone", near: [8, 26], on: ["sand"] },
    ],
  );

  const point = ([x, y]: Point) => ({ x, y });
  const sign = (spot: Point, textKey: string) => ({ ...point(spot), textKey });
  return {
    id: ID,
    name: "Old Red Shore",
    encounterTable: ID,
    ground: "red-earth",
    tiles: zone.rows(),
    spawns: [west.spawn, south.spawn],
    warps: [west.warp, south.warp],
    signs: [
      sign(LANDFALL_SIGN, "landfall.camp"),
      sign(FIRE, "landfall.fire"),
      sign(hutDoor(REVAS_HUT), "landfall.hut"),
      sign(hutDoor(BRAMS_HUT), "landfall.trader"),
    ],
    rests: [sign(hutDoor(MARLS_HUT), "landfall.shelter")],
    characters: [
      { character: "marl", ...point([FIRE[0] - 1, FIRE[1]]), facing: "right" },
      {
        character: "bram",
        ...point([hutDoor(BRAMS_HUT)[0], hutDoor(BRAMS_HUT)[1] + 2]),
        facing: "down",
      },
      { character: "reva", ...point([SOUTH_GATE[0] + 2, SOUTH_GATE[1] + 1]), facing: "down" },
    ],
    setBattles: [
      { setBattle: "bay-dunkleosteus", ...point(SHEARS), width: 2, height: 1, facing: "right" },
    ],
    gatherSpots: gather,
    areas: [
      {
        name: "Landfall",
        x: LANDFALL_AT[0] - 1,
        y: LANDFALL_AT[1] - 1,
        width: LANDFALL_SIZE[0] + 2,
        height: LANDFALL_SIZE[1] + 2,
      },
      { name: "Shear Water", x: 1, y: 24, width: 29, height: 19 },
      { name: "Elbow Flats", x: 30, y: 27, width: 23, height: 15 },
      { name: "Drowned Roots", x: 58, y: 3, width: 28, height: 17 },
      { name: "Claw Pools", x: 64, y: 23, width: 22, height: 19 },
    ],
  };
}

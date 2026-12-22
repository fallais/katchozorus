import { HUT, OUTCROP, PREFAB_LEGEND } from "./prefabs";
import { canvasOf, crossing, crossTo, placeGatherSpots, type ZoneBlueprint } from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "longgrass";

/** Top-left corner of Tallgate's palisade, between the wood and the river. */
const TALLGATE_AT: Point = [20, 11];
const village = (dx: number, dy: number): Point => [TALLGATE_AT[0] + dx, TALLGATE_AT[1] + dy];
const TALLGATE_SIZE: Point = [23, 14];
const TALLGATE_GATES = { south: 9, east: 7 } as const;

function tallgateRows(): string[] {
  const [width, height] = TALLGATE_SIZE;
  const opens = (at: number, gate: number) => at >= gate && at < gate + 3;
  return Array.from({ length: height }, (_, row) =>
    Array.from({ length: width }, (_, column) => {
      if (row === height - 1) return opens(column, TALLGATE_GATES.south) ? "=" : "#";
      if (column === width - 1) return opens(row, TALLGATE_GATES.east) ? "=" : "#";
      if (row === 0 || column === 0) return "#";
      return " ";
    }).join(""),
  );
}

const SOUTH_GATE = village(TALLGATE_GATES.south + 1, TALLGATE_SIZE[1]);
const EAST_GATE = village(TALLGATE_SIZE[0], TALLGATE_GATES.east + 1);
const HALLAS_HUT = village(2, 2);
const DOVS_HUT = village(9, 2);
const JOSS_HUT = village(16, 2);
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE = village(10, 8);
const TALLGATE_SIGN: Point = village(13, TALLGATE_SIZE[1] + 1);

/** Where the road north wades the river, and the bank below it the old bull has taken. */
const FORD: Point = [48, 20];
const BULL: Point = [38, 31];
/** A tunnel in the bank as wide as a hut, dug by something with claws. */
const BURROW: Point = [66, 31];
const BURROW_MOUTH: Point = [BURROW[0] + 2, BURROW[1] + 2];

/** Open grass from edge to edge, with beasts in it as tall as trees again. */
export function longgrass(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "grass", 72);
  const toCoalwater = crossing(zone, ID, "coalwater", "trail");
  const toSteppe = crossing(zone, ID, "mammoth-steppe", "trail");
  const coldRiver = crossing(zone, ID, "mammoth-steppe", "river");
  const warmRiver = crossing(zone, ID, "coalwater", "river");

  const onGrass = { only: ["grass"] } as const;
  zone
    .border("rock-wall", 2, 3)
    .blob([10, 14], [8, 12], "fern-thicket", onGrass)
    .blob([70, 22], [14, 6], "dry-grass", onGrass)
    .blob([72, 37], [12, 4], "dry-grass", onGrass)
    .blob([54, 36], [6, 4], "dry-grass", onGrass)
    .blob([22, 37], [7, 3], "dry-grass", onGrass)
    .blob([58, 8], [5, 3], "dry-grass", onGrass)
    .trail(
      [
        coldRiver.beyond,
        coldRiver.inward(4),
        [50, 12],
        FORD,
        [46, 27],
        [41, 33],
        [36, 38],
        warmRiver.beyond,
      ],
      { tile: "water", radius: 1.4 },
    )
    .blob(FORD, [2.6, 1.8], "shallows", { roughness: 0 })
    .blob([BULL[0], BULL[1]], [4, 2], "mud", { only: ["grass", "water"] });

  const trail = { tile: "path", radius: 1, keep: ["water", "shallows"] } as const;
  const narrow = { tile: "path", radius: 0.7, keep: ["water", "shallows"] } as const;
  zone
    .trail([toCoalwater.beyond, toCoalwater.inward(5), [20, 32], [28, 29], SOUTH_GATE], trail)
    .trail([EAST_GATE, FORD, [57, 19], [66, 14], toSteppe.inward(6), toSteppe.beyond], trail)
    .trail(
      [
        [29, 28],
        [34, 29],
        [BULL[0] - 2, BULL[1]],
      ],
      narrow,
    )
    .trail(
      [
        [57, 19],
        [60, 27],
        [BURROW_MOUTH[0], BURROW_MOUTH[1] + 1],
      ],
      narrow,
    );

  zone.stamp(TALLGATE_AT, tallgateRows(), PREFAB_LEGEND);
  for (const hut of [HALLAS_HUT, DOVS_HUT, JOSS_HUT]) zone.stamp(hut, HUT, PREFAB_LEGEND);
  zone
    .stamp(BURROW, OUTCROP, PREFAB_LEGEND)
    .put("campfire", FIRE)
    .put("sign", TALLGATE_SIGN)
    .reserve([TALLGATE_SIGN[0] - 1, TALLGATE_SIGN[1] - 1], [3, 3])
    .reserve([TALLGATE_AT[0] + 1, TALLGATE_AT[1] + 1], [TALLGATE_SIZE[0] - 2, TALLGATE_SIZE[1] - 2])
    .put("mud", BULL, [BULL[0] + 1, BULL[1]])
    .reserve([BULL[0] - 1, BULL[1] - 1], [4, 3]);

  zone
    .scatter("tree-base", { on: ["grass", "fern-thicket"], density: 0.14, within: [2, 2, 17, 26] })
    .scatter("tree-base", { on: ["grass"], density: 0.008 })
    .scatter("boulder", { on: ["grass", "dry-grass"], density: 0.03, within: [50, 29, 36, 13] })
    .scatter("grass-ribs", { on: ["grass"], density: 0.003, clearance: 2 })
    .scatter("flowers", { on: ["grass"], density: 0.04, clearance: 0 });

  const south = crossTo(zone, ID, "coalwater", "path");
  const north = crossTo(zone, ID, "mammoth-steppe", "path");
  const gather = placeGatherSpots(
    zone,
    [south.spawn.x, south.spawn.y],
    [
      { node: "new-grass-tuft", near: [66, 22], on: ["dry-grass", "grass"] },
      { node: "new-grass-tuft", near: [78, 24], on: ["dry-grass", "grass"] },
      { node: "new-grass-tuft", near: [22, 36], on: ["dry-grass", "grass"] },
      { node: "flint-nodule", near: [83, 36], on: ["grass", "dry-grass"], beside: ["rock-wall"] },
      { node: "flint-nodule", near: [60, 5], on: ["grass", "dry-grass"], beside: ["rock-wall"] },
      { node: "cone-flower", near: [45, 38], on: ["grass", "flowers"] },
      { node: "amber-seam", near: [8, 22], on: ["grass", "fern-thicket"], beside: ["tree-base"] },
    ],
  );

  const point = ([x, y]: Point) => ({ x, y });
  const sign = (spot: Point, textKey: string) => ({ ...point(spot), textKey });
  return {
    id: ID,
    name: "The Longgrass",
    encounterTable: ID,
    ground: "grass",
    tiles: zone.rows(),
    spawns: [south.spawn, north.spawn],
    warps: [south.warp, north.warp],
    signs: [
      sign(TALLGATE_SIGN, "tallgate.camp"),
      sign(FIRE, "tallgate.fire"),
      sign(hutDoor(DOVS_HUT), "tallgate.trader"),
      sign(hutDoor(JOSS_HUT), "tallgate.hut"),
      sign(BURROW_MOUTH, "longgrass.burrow"),
    ],
    rests: [sign(hutDoor(HALLAS_HUT), "tallgate.shelter")],
    characters: [
      { character: "halla", ...point([FIRE[0] - 1, FIRE[1]]), facing: "right" },
      {
        character: "dov",
        ...point([hutDoor(DOVS_HUT)[0] + 1, hutDoor(DOVS_HUT)[1] + 1]),
        facing: "down",
      },
      { character: "joss", ...point([EAST_GATE[0] - 2, EAST_GATE[1] + 1]), facing: "up" },
      { character: "iben", ...point([FIRE[0] + 3, FIRE[1] + 2]), facing: "left" },
    ],
    setBattles: [
      {
        setBattle: "ford-deinotherium",
        x: BULL[0],
        y: BULL[1],
        width: 2,
        height: 1,
        facing: "left",
      },
    ],
    gatherSpots: gather,
    areas: [
      {
        name: "Tallgate",
        x: TALLGATE_AT[0] - 1,
        y: TALLGATE_AT[1] - 1,
        width: TALLGATE_SIZE[0] + 2,
        height: TALLGATE_SIZE[1] + 3,
      },
      { name: "Browse Wood", x: 2, y: 2, width: 17, height: 26 },
      { name: "Axe Flats", x: 54, y: 14, width: 32, height: 14 },
      { name: "Burrow Banks", x: 50, y: 29, width: 36, height: 13 },
    ],
  };
}

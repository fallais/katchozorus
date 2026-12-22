import { GREY_BAND_ID } from "./greyBand";
import { HUT, PREFAB_LEGEND } from "./prefabs";
import { canvasOf, crossing, crossTo, placeGatherSpots, type ZoneBlueprint } from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "titan-plains";

const STONESTEP_LEGEND = { ...PREFAB_LEGEND, "#": "clay-palisade", "=": "red-trail" } as const;

/** Top-left corner of Stonestep's palisade, on the first rise past the river. */
const STONESTEP_AT: Point = [42, 4];
const village = (dx: number, dy: number): Point => [STONESTEP_AT[0] + dx, STONESTEP_AT[1] + dy];
const STONESTEP_SIZE: Point = [21, 12];
const STONESTEP_GATES = { west: 5, south: 9 } as const;

function stonestepRows(): string[] {
  const [width, height] = STONESTEP_SIZE;
  const opens = (at: number, gate: number) => at >= gate && at < gate + 3;
  return Array.from({ length: height }, (_, row) =>
    Array.from({ length: width }, (_, column) => {
      if (row === height - 1) return opens(column, STONESTEP_GATES.south) ? "=" : "#";
      if (column === 0) return opens(row, STONESTEP_GATES.west) ? "=" : "#";
      if (row === 0 || column === width - 1) return "#";
      return " ";
    }).join(""),
  );
}

const WEST_GATE = village(-1, STONESTEP_GATES.west + 1);
const SOUTH_GATE = village(STONESTEP_GATES.south + 1, STONESTEP_SIZE[1]);
const ASKAS_HUT = village(2, 2);
const KAIS_HUT = village(8, 2);
const OLUS_HUT = village(14, 2);
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE = village(10, 8);
const STONESTEP_SIGN: Point = [39, 8];

/** A field of nests the giants share, laid in rows across the flats. */
const NESTS: readonly Point[] = [
  [36, 32],
  [40, 34],
  [44, 31],
  [47, 35],
  [38, 38],
  [43, 38],
  [50, 32],
  [52, 37],
];
const HUNTER: Point = [57, 33];
/** The last heap, where the second line ends and the giants still walk. */
const LAST_HEAP: Point = [77, 35];
/** A cleft in the mesa behind the heap, and the way up through it. */
const CLEFT: Point = [83, 36];
const CLEFT_END: Point = [84, 36];
const PASS_MOUTH: Point = [84, 35];

/** The end of the second line: red plains where the giants nest together and still walk. */
export function titanPlains(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "clay", 67);
  const fromRiver = crossing(zone, ID, "greatriver", "trail");

  const onClay = { only: ["clay"] } as const;
  zone
    .border("mesa", 2, 3)
    .blob([20, 20], [14, 7], "dry-grass", onClay)
    .blob([44, 35], [11, 4], "dry-grass", onClay)
    .blob([74, 33], [9, 5], "dry-grass", onClay)
    .blob([72, 12], [10, 6], "dry-grass", onClay)
    .blob([68, 7], [3, 2], "mesa", onClay)
    .blob([80, 16], [3, 3], "mesa", onClay)
    .blob([66, 20], [2, 2], "mesa", onClay)
    .blob([83, 33], [2, 6], "mesa", onClay);

  const trail = { tile: "red-trail", radius: 1, keep: ["mesa"] } as const;
  const narrow = { tile: "red-trail", radius: 0.7, keep: ["mesa"] } as const;
  zone
    .trail(
      [fromRiver.beyond, fromRiver.inward(2), [36, 8], [WEST_GATE[0] - 1, WEST_GATE[1]], WEST_GATE],
      {
        tile: "red-trail",
        radius: 1,
      },
    )
    .trail([SOUTH_GATE, [52, 20], [48, 26], [44, 28]], trail)
    .trail(
      [
        [48, 24],
        [36, 22],
        [26, 20],
      ],
      narrow,
    )
    .trail(
      [
        [52, 20],
        [62, 18],
        [70, 14],
      ],
      narrow,
    )
    .trail(
      [
        [52, 20],
        [60, 26],
        [68, 30],
        [LAST_HEAP[0] - 2, LAST_HEAP[1]],
      ],
      trail,
    );

  zone.stamp(STONESTEP_AT, stonestepRows(), STONESTEP_LEGEND);
  for (const hut of [ASKAS_HUT, KAIS_HUT, OLUS_HUT]) zone.stamp(hut, HUT, PREFAB_LEGEND);
  zone
    .put("clay-campfire", FIRE)
    .put("clay-sign", STONESTEP_SIGN)
    .reserve([STONESTEP_SIGN[0] - 1, STONESTEP_SIGN[1] - 1], [3, 3])
    .reserve(
      [STONESTEP_AT[0] + 1, STONESTEP_AT[1] + 1],
      [STONESTEP_SIZE[0] - 2, STONESTEP_SIZE[1] - 2],
    )
    .put("clay-eggs", ...NESTS)
    .put("clay", HUNTER, [HUNTER[0], HUNTER[1] + 1])
    .reserve([HUNTER[0] - 1, HUNTER[1] - 1], [3, 4])
    .put("clay-heap", LAST_HEAP)
    .reserve([LAST_HEAP[0] - 1, LAST_HEAP[1] - 1], [3, 3]);
  for (const nest of NESTS) zone.reserve([nest[0] - 1, nest[1] - 1], [3, 3]);

  zone
    .scatter("clay-boulder", { on: ["clay"], density: 0.008 })
    .scatter("clay-boulder", { on: ["clay", "dry-grass"], density: 0.04, within: [62, 3, 24, 18] })
    .scatter("clay-heap", { on: ["clay"], density: 0.002, clearance: 4 });

  const north = crossTo(zone, ID, "greatriver", "red-trail");
  const gather = placeGatherSpots(
    zone,
    [north.spawn.x, north.spawn.y],
    [
      { node: "flint-nodule", near: [66, 9], on: ["clay", "dry-grass"], beside: ["mesa"] },
      { node: "flint-nodule", near: [82, 26], on: ["clay"], beside: ["mesa"] },
      { node: "cycad-cone", near: [14, 30], on: ["clay"] },
      { node: "cone-flower", near: [28, 10], on: ["clay"] },
      { node: "new-grass-tuft", near: [16, 22], on: ["dry-grass", "clay"] },
      { node: "new-grass-tuft", near: [46, 35], on: ["dry-grass", "clay"] },
    ],
  );

  // Cut into solid rock once everything else is placed, so nothing on the plain moves for it.
  zone.put("red-trail", CLEFT, CLEFT_END).put("cave-mouth", PASS_MOUTH);

  const point = ([x, y]: Point) => ({ x, y });
  const sign = (spot: Point, textKey: string) => ({ ...point(spot), textKey });
  const [firstNest] = NESTS;
  if (firstNest === undefined) throw new Error(`${ID}: the nests are missing`);
  return {
    id: ID,
    name: "Titan Plains",
    encounterTable: ID,
    ground: "clay",
    tiles: zone.rows(),
    spawns: [north.spawn, { name: `from-${GREY_BAND_ID}`, ...point(CLEFT_END), facing: "left" }],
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
      sign(STONESTEP_SIGN, "stonestep.camp"),
      sign(FIRE, "stonestep.fire"),
      sign(hutDoor(KAIS_HUT), "stonestep.hut"),
      sign(hutDoor(OLUS_HUT), "stonestep.hut"),
      sign(firstNest, "titan-plains.nest"),
      sign(LAST_HEAP, "titan-plains.last-heap"),
    ],
    rests: [sign(hutDoor(ASKAS_HUT), "stonestep.shelter")],
    characters: [
      { character: "aska", ...point([FIRE[0] - 1, FIRE[1]]), facing: "right" },
      { character: "kai", ...point([SOUTH_GATE[0] + 2, SOUTH_GATE[1] + 1]), facing: "down" },
      { character: "ume", ...point([42, 28]), facing: "down" },
      {
        character: "olu",
        ...point([hutDoor(OLUS_HUT)[0], hutDoor(OLUS_HUT)[1] + 2]),
        facing: "down",
      },
      { character: "bero", ...point(CLEFT), facing: "left", leavesAfter: "the-grey-band" },
    ],
    setBattles: [
      {
        setBattle: "nest-carcharodontosaurus",
        x: HUNTER[0],
        y: HUNTER[1],
        width: 1,
        height: 2,
        facing: "left",
      },
    ],
    gatherSpots: gather,
    areas: [
      {
        name: "Stonestep",
        x: STONESTEP_AT[0] - 1,
        y: STONESTEP_AT[1] - 1,
        width: STONESTEP_SIZE[0] + 2,
        height: STONESTEP_SIZE[1] + 2,
      },
      { name: "Giants' Walk", x: 4, y: 12, width: 30, height: 16 },
      { name: "Nesting Grounds", x: 32, y: 30, width: 24, height: 11 },
      { name: "Mesa Rim", x: 62, y: 3, width: 24, height: 19 },
      { name: "Line's End", x: 64, y: 28, width: CLEFT_END[0] - 64, height: 13 },
    ],
  };
}

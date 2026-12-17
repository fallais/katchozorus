import { HUT, PREFAB_LEGEND } from "./prefabs";
import { canvasOf, crossing, crossTo, placeGatherSpots, type ZoneBlueprint } from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "flaming-cliffs";

const DUNEHOLM_LEGEND = { ...PREFAB_LEGEND, "#": "dune-palisade", "=": "dune-trail" } as const;

/** Top-left corner of Duneholm's palisade, below the road down from Hornfield. */
const DUNEHOLM_AT: Point = [31, 9];
const village = (dx: number, dy: number): Point => [DUNEHOLM_AT[0] + dx, DUNEHOLM_AT[1] + dy];
const DUNEHOLM_SIZE: Point = [21, 12];
const DUNEHOLM_GATES = { north: 8, south: 8, west: 5, east: 5 } as const;
type Side = keyof typeof DUNEHOLM_GATES;

function duneholmRows(): string[] {
  const [width, height] = DUNEHOLM_SIZE;
  const opens = (at: number, gate: number) => at >= gate && at < gate + 3;
  return Array.from({ length: height }, (_, row) =>
    Array.from({ length: width }, (_, column) => {
      if (row === 0) return opens(column, DUNEHOLM_GATES.north) ? "=" : "#";
      if (row === height - 1) return opens(column, DUNEHOLM_GATES.south) ? "=" : "#";
      if (column === 0) return opens(row, DUNEHOLM_GATES.west) ? "=" : "#";
      if (column === width - 1) return opens(row, DUNEHOLM_GATES.east) ? "=" : "#";
      return " ";
    }).join(""),
  );
}

/** The tile just outside a gate's middle. */
function gate(side: Side): Point {
  const [width, height] = DUNEHOLM_SIZE;
  const at = DUNEHOLM_GATES[side] + 1;
  switch (side) {
    case "north":
      return village(at, -1);
    case "south":
      return village(at, height);
    case "west":
      return village(-1, at);
    case "east":
      return village(width, at);
  }
}

const YARAS_HUT = village(2, 2);
const ZEKIS_HUT = village(8, 2);
const NURIS_HUT = village(14, 2);
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE = village(10, 8);
const DUNEHOLM_SIGN: Point = [43, 6];

/** The two that died fighting, still locked together where the dune fell on them. */
const FIGHTER_SKULL: Point = [20, 13];
const FIGHTER_RIBS: Point = [21, 13];
const CLUTCHES: readonly Point[] = [
  [8, 28],
  [13, 33],
  [6, 36],
  [11, 24],
];
const GIANT_EGGS: readonly Point[] = [
  [22, 34],
  [26, 36],
  [29, 33],
  [24, 38],
  [31, 37],
];
const EAST_HEAP: Point = [36, 35];
const OASIS: Point = [70, 33];
const SCYTHE_CLAWS: Point = [65, 32];

/** Red dunes under cliffs that glow at sunset, where the egg-readers dig old nests. */
export function flamingCliffs(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "dune", 65);
  const toHornfield = crossing(zone, ID, "hornfield", "trail");
  const toRiver = crossing(zone, ID, "greatriver", "trail");

  const onDune = { only: ["dune"] } as const;
  zone.border("sandstone", 2, 3);
  for (let x = 3; x <= 30; x += 1) {
    const top = 4 + Math.round(1.5 * Math.sin(x / 4));
    for (let y = 2; y < top + 3; y += 1) zone.put("sandstone", [x, y]);
  }
  zone
    .blob([62, 7], [5, 3], "sandstone", onDune)
    .blob([78, 12], [4, 3], "sandstone", onDune)
    .blob([47, 31], [3, 2], "sandstone", onDune)
    .blob([16, 15], [10, 4], "desert-scrub", onDune)
    .blob([10, 30], [6, 7], "desert-scrub", onDune)
    .blob([72, 22], [8, 3], "desert-scrub", onDune)
    .blob(OASIS, [11, 7], "desert-scrub", onDune)
    .blob(OASIS, [7, 4], "mud", { only: ["dune", "desert-scrub"] })
    .blob(OASIS, [5, 2.5], "water", { roughness: 0.2 });

  const trail = { tile: "dune-trail", radius: 1, keep: ["water"] } as const;
  const narrow = { tile: "dune-trail", radius: 0.7, keep: ["water", "sandstone"] } as const;
  zone
    .trail([toHornfield.beyond, toHornfield.inward(2), gate("north")], trail)
    .trail(
      [gate("east"), [62, 16], [74, 18], toRiver.inward(10), toRiver.inward(4), toRiver.beyond],
      trail,
    )
    .trail([gate("west"), [26, 16], [FIGHTER_SKULL[0] + 1, FIGHTER_SKULL[1] + 2]], narrow)
    .trail([gate("south"), [40, 26], [34, 31], [EAST_HEAP[0] - 1, EAST_HEAP[1] + 1]], narrow)
    .trail(
      [
        [40, 26],
        [52, 30],
        [SCYTHE_CLAWS[0] - 2, SCYTHE_CLAWS[1]],
      ],
      narrow,
    )
    .trail(
      [
        [34, 31],
        [20, 28],
        [14, 27],
      ],
      narrow,
    );

  zone.stamp(DUNEHOLM_AT, duneholmRows(), DUNEHOLM_LEGEND);
  for (const hut of [YARAS_HUT, ZEKIS_HUT, NURIS_HUT]) zone.stamp(hut, HUT, PREFAB_LEGEND);
  zone
    .put("dune-campfire", FIRE)
    .put("dune-sign", DUNEHOLM_SIGN)
    .reserve([DUNEHOLM_SIGN[0] - 1, DUNEHOLM_SIGN[1] - 1], [3, 3])
    .reserve([DUNEHOLM_AT[0] + 1, DUNEHOLM_AT[1] + 1], [DUNEHOLM_SIZE[0] - 2, DUNEHOLM_SIZE[1] - 2])
    .put("dune-skull", FIGHTER_SKULL)
    .put("dune-ribs", FIGHTER_RIBS)
    .reserve([FIGHTER_SKULL[0] - 1, FIGHTER_SKULL[1] - 1], [4, 3])
    .put("dune-clutch", ...CLUTCHES)
    .put("giant-eggs", ...GIANT_EGGS)
    .put("dune-heap", EAST_HEAP)
    .reserve([EAST_HEAP[0] - 1, EAST_HEAP[1] - 1], [3, 3])
    .put("mud", [SCYTHE_CLAWS[0], SCYTHE_CLAWS[1] - 1], SCYTHE_CLAWS, [
      SCYTHE_CLAWS[0],
      SCYTHE_CLAWS[1] + 1,
    ])
    .reserve([SCYTHE_CLAWS[0] - 1, SCYTHE_CLAWS[1] - 1], [2, 3]);
  for (const spot of [...CLUTCHES, ...GIANT_EGGS]) zone.reserve([spot[0] - 1, spot[1] - 1], [3, 3]);

  zone
    .scatter("sandstone-boulder", { on: ["dune"], density: 0.012 })
    .scatter("dune-ribs", { on: ["dune"], density: 0.002, clearance: 3 });

  const north = crossTo(zone, ID, "hornfield", "dune-trail");
  const east = crossTo(zone, ID, "greatriver", "dune-trail");
  const gather = placeGatherSpots(
    zone,
    [north.spawn.x, north.spawn.y],
    [
      { node: "flint-nodule", near: [10, 9], on: ["dune", "desert-scrub"], beside: ["sandstone"] },
      { node: "flint-nodule", near: [62, 10], on: ["dune"], beside: ["sandstone"] },
      { node: "bone-bed", near: [17, 14], on: ["dune", "desert-scrub"], beside: ["dune-skull"] },
      { node: "stone-clutch", near: [24, 10], on: ["dune", "desert-scrub"], beside: ["sandstone"] },
      { node: "stone-clutch", near: [50, 29], on: ["dune", "desert-scrub"], beside: ["sandstone"] },
      { node: "forkfern-bush", near: [76, 30], on: ["dune", "desert-scrub"], beside: ["mud"] },
      { node: "forkfern-bush", near: [66, 37], on: ["dune", "desert-scrub"], beside: ["mud"] },
    ],
  );

  const point = ([x, y]: Point) => ({ x, y });
  const sign = (spot: Point, textKey: string) => ({ ...point(spot), textKey });
  const [firstClutch] = CLUTCHES;
  const [firstEggs] = GIANT_EGGS;
  if (firstClutch === undefined || firstEggs === undefined) {
    throw new Error(`${ID}: a landmark is missing`);
  }
  return {
    id: ID,
    name: "Flaming Cliffs",
    encounterTable: ID,
    ground: "dune",
    tiles: zone.rows(),
    spawns: [north.spawn, east.spawn],
    warps: [north.warp, east.warp],
    signs: [
      sign(DUNEHOLM_SIGN, "duneholm.camp"),
      sign(FIRE, "duneholm.fire"),
      sign(hutDoor(ZEKIS_HUT), "duneholm.hut"),
      sign(hutDoor(NURIS_HUT), "duneholm.hut"),
      sign(FIGHTER_SKULL, "flaming-cliffs.fighters"),
      sign(firstClutch, "flaming-cliffs.clutch"),
      sign(firstEggs, "flaming-cliffs.eggs"),
      sign(EAST_HEAP, "flaming-cliffs.heap"),
    ],
    rests: [sign(hutDoor(YARAS_HUT), "duneholm.shelter")],
    characters: [
      { character: "yara", ...point([FIRE[0] - 1, FIRE[1]]), facing: "right" },
      { character: "zeki", ...point([FIGHTER_SKULL[0], FIGHTER_SKULL[1] + 2]), facing: "up" },
      { character: "nuri", ...point([gate("south")[0] + 2, gate("south")[1]]), facing: "down" },
      { character: "ilo", ...point([gate("east")[0] - 2, gate("east")[1] - 2]), facing: "left" },
    ],
    setBattles: [
      {
        setBattle: "oasis-therizinosaurus",
        x: SCYTHE_CLAWS[0],
        y: SCYTHE_CLAWS[1] - 1,
        width: 1,
        height: 3,
        facing: "left",
      },
    ],
    gatherSpots: gather,
    areas: [
      {
        name: "Duneholm",
        x: DUNEHOLM_AT[0] - 1,
        y: DUNEHOLM_AT[1] - 1,
        width: DUNEHOLM_SIZE[0] + 2,
        height: DUNEHOLM_SIZE[1] + 2,
      },
      { name: "Red Cliffs", x: 3, y: 6, width: 26, height: 15 },
      { name: "Egg Dunes", x: 3, y: 22, width: 15, height: 19 },
      { name: "Giants' Nest", x: 19, y: 31, width: 15, height: 10 },
      { name: "The Oasis", x: 58, y: 25, width: 26, height: 16 },
    ],
  };
}

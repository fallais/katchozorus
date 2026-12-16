import type { TileName } from "../tileset";
import { PAINTED_HOLLOW_ID } from "./paintedHollow";
import { HUT, PREFAB_LEGEND } from "./prefabs";
import { SMOKE_ROAD_ID } from "./smokeRoad";
import {
  canvasOf,
  crossing,
  crossTo,
  link,
  placeGatherSpots,
  type ZoneBlueprint,
  type ZoneCharacter,
} from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "cinder-gate";

/** Stonefire's ground is cinder and its palisade stands on ash. */
const LEGEND: Readonly<Record<string, TileName>> = {
  ...PREFAB_LEGEND,
  "#": "ash-palisade",
  "=": "cinder",
};

/** Top-left corner of the Stonefire palisade, the capital built round the cooled lava tower. */
const STONEFIRE_AT: Point = [28, 44];
const town = (dx: number, dy: number): Point => [STONEFIRE_AT[0] + dx, STONEFIRE_AT[1] + dy];
const STONEFIRE_SIZE: Point = [31, 23];
/** Where each gate opens, three tiles wide, along its side of the palisade. */
const STONEFIRE_GATES = { north: 14, south: 14, west: 5, east: 5 } as const;

/** A capital: four gates, and the old lava tower standing in the middle. */
function stonefireRows(): string[] {
  const [width, height] = STONEFIRE_SIZE;
  const opens = (at: number, gate: number) => at >= gate && at < gate + 3;
  return Array.from({ length: height }, (_, row) =>
    Array.from({ length: width }, (_, column) => {
      if (row === 0) return opens(column, STONEFIRE_GATES.north) ? "=" : "#";
      if (row === height - 1) return opens(column, STONEFIRE_GATES.south) ? "=" : "#";
      if (column === 0) return opens(row, STONEFIRE_GATES.west) ? "=" : "#";
      if (column === width - 1) return opens(row, STONEFIRE_GATES.east) ? "=" : "#";
      return "=";
    }).join(""),
  );
}

/** The cooled lava tower; the Gate-folk paint inside the hollow at its foot. */
const TOWER = [
  "   RRR   ",
  "  RRRRR  ",
  " RRRRRRR ",
  "RRRRRRRRR",
  "RRRRRRRRR",
  "RRRRMRRRR",
] as const;
const TOWER_AT = town(11, 4);
const HOLLOW_MOUTH: Point = [TOWER_AT[0] + 4, TOWER_AT[1] + 5];

/** The long hut where travellers sleep; its door is four tiles in from the left. */
const LONGHOUSE = ["<^^^^^^^>", "<^^^^^^^>", "WoWoDoWoW"] as const;
const LONGHOUSE_AT = town(19, 16);

/** Garo the ash-tracker lives in the home by the east gate, nearest the open fields. */
const EAST_HOME = town(22, 8);
const HOMES: readonly Point[] = [town(3, 2), town(3, 8), EAST_HOME];
const DIGGERS_HUT = town(3, 15);
const TRADERS_HUT = town(22, 2);
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE = town(15, 14);

/** Where the Smoke Road comes out, through a gap in the southern cliffs. */
const SMOKE_MOUTH_X = 44;

/** Ash fields round a cooled lava tower, where the Smoke Road comes out into Pangaea. */
export function cinderGate(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "ash", 40);
  const toRedbed = crossing(zone, ID, "redbed-flats", "trail");
  const toPanthalassa = crossing(zone, ID, "panthalassa-reach", "trail");
  const toDryHeart = crossing(zone, ID, "dry-heart", "trail");

  const onAsh = { only: ["ash"] } as const;
  zone
    .border("rock-wall", 2, 4)
    .blob([20, 20], [6, 5], "rock-wall", onAsh)
    .blob([74, 54], [5, 4], "rock-wall", onAsh)
    .blob([14, 76], [6, 4], "rock-wall", onAsh)
    .blob([72, 80], [5, 3], "rock-wall", onAsh)
    .blob([8, 46], [3, 6], "rock-wall", onAsh)
    .blob([68, 14], [8, 5], "lava", onAsh)
    .blob([24, 34], [9, 5], "ash-scrub", onAsh)
    .blob([34, 12], [8, 5], "ash-scrub", onAsh)
    .blob([66, 70], [8, 5], "ash-scrub", onAsh)
    .blob([20, 62], [6, 4], "ash-scrub", onAsh)
    .blob([62, 32], [5, 4], "ash-scrub", onAsh);

  const trail = { tile: "cinder", radius: 1, keep: ["lava"] } as const;
  const gate = (side: keyof typeof STONEFIRE_GATES): Point => {
    const [width, height] = STONEFIRE_SIZE;
    const at = STONEFIRE_GATES[side] + 1;
    if (side === "north") return town(at, -1);
    if (side === "south") return town(at, height);
    if (side === "west") return town(-1, at);
    return town(width, at);
  };
  zone
    .trail([[SMOKE_MOUTH_X, zone.height + 1], [SMOKE_MOUTH_X, 78], [43, 72], gate("south")], trail)
    .trail(
      [gate("north"), [44, 34], [48, 24], [52, 12], toDryHeart.inward(4), toDryHeart.beyond],
      trail,
    )
    .trail([gate("east"), [66, 46], [74, 34], [80, 28], toRedbed.inward(4), toRedbed.beyond], trail)
    .trail(
      [gate("west"), [20, 44], [14, 32], [8, 23], toPanthalassa.inward(4), toPanthalassa.beyond],
      trail,
    );

  zone.stamp(STONEFIRE_AT, stonefireRows(), LEGEND).stamp(TOWER_AT, TOWER, LEGEND);
  for (const hut of [...HOMES, DIGGERS_HUT, TRADERS_HUT]) zone.stamp(hut, HUT, LEGEND);
  zone
    .stamp(LONGHOUSE_AT, LONGHOUSE, LEGEND)
    .put("cinder-campfire", FIRE)
    .put("ash-sign", [45, 68])
    .reserve([44, 67], [3, 3]);

  zone
    .put("ash-sign", [SMOKE_MOUTH_X + 2, 80])
    .reserve([SMOKE_MOUTH_X - 3, 79], [7, 9])
    .scatter("ash-boulder", { on: ["ash"], density: 0.02 })
    .scatter("steam-vent", { on: ["ash"], density: 0.04, within: [54, 6, 28, 26] })
    .scatter("ribs", { on: ["ash"], density: 0.003, clearance: 2 });

  const south = link(zone.exit("south", "cinder", SMOKE_MOUTH_X), "from-smoke-road", {
    map: SMOKE_ROAD_ID,
    spawn: "from-cinder-gate",
  });
  const east = crossTo(zone, ID, "redbed-flats", "cinder");
  const west = crossTo(zone, ID, "panthalassa-reach", "cinder");
  const north = crossTo(zone, ID, "dry-heart", "cinder");
  const gather = placeGatherSpots(
    zone,
    [south.spawn.x, south.spawn.y],
    [
      { node: "ash-bed", near: [12, 40], on: ["ash"], beside: ["rock-wall"] },
      { node: "ash-bed", near: [12, 53], on: ["ash"], beside: ["rock-wall"] },
      { node: "ash-bed", near: [16, 26], on: ["ash"], beside: ["rock-wall"] },
      { node: "ash-bed", near: [70, 56], on: ["ash"], beside: ["rock-wall"] },
      { node: "obsidian-flow", near: [60, 14], on: ["ash"], beside: ["lava"] },
      { node: "obsidian-flow", near: [70, 20], on: ["ash"], beside: ["lava"] },
      { node: "emberroot-tuft", near: [30, 34], on: ["ash", "ash-scrub"] },
      { node: "emberroot-tuft", near: [66, 66], on: ["ash", "ash-scrub"] },
      { node: "stonewood-log", near: [40, 60], on: ["ash"], beside: ["rock-wall"] },
    ],
  );

  const at = (point: Point) => ({ x: point[0], y: point[1] });
  const sign = (point: Point, textKey: string) => ({ ...at(point), textKey });
  const people: ZoneCharacter[] = [
    { character: "abri", ...at([HOLLOW_MOUTH[0] + 2, HOLLOW_MOUTH[1] + 1]), facing: "left" },
    {
      character: "tesh",
      ...at([hutDoor(DIGGERS_HUT)[0] + 2, hutDoor(DIGGERS_HUT)[1] + 1]),
      facing: "left",
    },
    {
      character: "pahi",
      ...at([hutDoor(TRADERS_HUT)[0] - 2, hutDoor(TRADERS_HUT)[1] + 1]),
      facing: "right",
    },
    {
      character: "garo",
      ...at([hutDoor(EAST_HOME)[0] + 2, hutDoor(EAST_HOME)[1] + 1]),
      facing: "left",
    },
  ];
  return {
    id: ID,
    name: "Cinder Gate",
    encounterTable: ID,
    ground: "ash",
    tiles: zone.rows(),
    spawns: [
      south.spawn,
      east.spawn,
      west.spawn,
      north.spawn,
      {
        name: "from-painted-hollow",
        ...at([HOLLOW_MOUTH[0], HOLLOW_MOUTH[1] + 1]),
        facing: "down",
      },
    ],
    warps: [
      south.warp,
      east.warp,
      west.warp,
      north.warp,
      {
        ...at(HOLLOW_MOUTH),
        width: 1,
        height: 1,
        targetMap: PAINTED_HOLLOW_ID,
        targetSpawn: "from-cinder-gate",
      },
    ],
    signs: [
      sign([45, 68], "stonefire.camp"),
      sign([SMOKE_MOUTH_X + 2, 80], "cinder-gate.smoke"),
      sign(FIRE, "stonefire.fire"),
      sign(hutDoor(DIGGERS_HUT), "stonefire.digger"),
      sign(hutDoor(TRADERS_HUT), "stonefire.trader"),
      ...HOMES.map((hut) => sign(hutDoor(hut), "stonefire.hut")),
    ],
    rests: [sign([LONGHOUSE_AT[0] + 4, LONGHOUSE_AT[1] + 2], "stonefire.longhouse")],
    characters: people,
    gatherSpots: gather,
    areas: [
      {
        name: "Stonefire",
        x: STONEFIRE_AT[0] - 1,
        y: STONEFIRE_AT[1] - 1,
        width: STONEFIRE_SIZE[0] + 2,
        height: STONEFIRE_SIZE[1] + 4,
      },
      { name: "Smoke Mouth", x: SMOKE_MOUTH_X - 6, y: 74, width: 13, height: 14 },
      { name: "Black Flows", x: 54, y: 4, width: 30, height: 28 },
      { name: "Ash Beds", x: 4, y: 22, width: 16, height: 36 },
    ],
  };
}

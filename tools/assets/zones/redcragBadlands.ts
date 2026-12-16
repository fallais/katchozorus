import { cragTile } from "../tileset";
import { CRAG_SIZE } from "../tiles/rocks";
import { HUT, PREFAB_LEGEND } from "./prefabs";
import { SMOKE_ROAD_ID } from "./smokeRoad";
import {
  canvasOf,
  crossing,
  crossTo,
  link,
  placeBlueprint,
  placeGatherSpots,
  type ZoneBlueprint,
} from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "redcrag-badlands";
/** Drawn for a 68×48 map: centred across, its top and bottom two rows left off. */
const ORIGIN: Point = [10, -2];

/** Top-left corner of Redcrag's palisade, the capital built round the Crag. */
const REDCRAG_AT: Point = [46, 16];
const town = (dx: number, dy: number): Point => [REDCRAG_AT[0] + dx, REDCRAG_AT[1] + dy];
const REDCRAG_SIZE: Point = [27, 21];
/** Where each gate opens, three tiles wide: west to the trail from Mirefen, north to the rift. */
const REDCRAG_GATES = { west: 7, north: 17 } as const;

/** Old Kell's ledge above the south trail, and the dead-end gully where Old Scar sleeps. */
const KELL: Point = [31, 31];
const SCAR: Point = [11, 32];

/**
 * Where the Smoke Road leaves the rift: a cleft one tile wide, running up to the map's top edge.
 * Tarn stands at its foot until the player has learned the song for the road.
 */
const CLEFT: Point = [69, 2];
const CLEFT_DEPTH = 5;
const CLEFT_FOOT: Point = [CLEFT[0], CLEFT[1] + CLEFT_DEPTH];

function redcragRows(): string[] {
  const [width, height] = REDCRAG_SIZE;
  const opens = (at: number, gate: number) => at >= gate && at < gate + 3;
  return Array.from({ length: height }, (_, row) =>
    Array.from({ length: width }, (_, column) => {
      if (row === 0) return opens(column, REDCRAG_GATES.north) ? "_" : "%";
      if (column === 0) return opens(row, REDCRAG_GATES.west) ? "_" : "%";
      if (row === height - 1 || column === width - 1) return "%";
      return "_";
    }).join(""),
  );
}

/** The red spire the hunters named their home after; its flint seam is the oldest they work. */
const CRAG_AT = town(11, 2);
/** The tile just below the middle of the spire, where its flint seam can be read. */
const CRAG_FOOT: Point = [CRAG_AT[0] + 2, CRAG_AT[1] + CRAG_SIZE.rows];

/** The long hut where travellers sleep; its door is four tiles in from the left. */
const LONGHOUSE = ["<^^^^^^^>", "<^^^^^^^>", "WoWoDoWoW"] as const;
const LONGHOUSE_AT = town(2, 15);

const CHIEFS_HUT = town(2, 2);
const KNAPPERS_HUT = town(20, 2);
const TRADERS_HUT = town(20, 8);
const HOMES: readonly Point[] = [town(2, 11), town(14, 15), town(20, 15)];
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE = town(13, 12);
const GATE_SIGN: Point = [43, 22];

/** Red canyons and mesas under a hard sun, with a smoking rift in the north-east. */
export function redcragBadlands(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "red-earth", 4, ORIGIN);
  const toLongneck = crossing(zone, ID, "longneck-plains", "trail");
  const toMirefen = crossing(zone, ID, "mirefen", "trail");
  zone
    .border("mesa", 2, 4)
    .blob([20, 11], [7, 5], "mesa")
    .blob([38, 33], [6, 6], "mesa")
    .blob([12, 37], [6, 4], "mesa")
    .blob([36, 8], [4, 3], "mesa")
    .blob([30, 13], [6, 4], "dry-brush", { only: ["red-earth"] })
    .blob([22, 30], [6, 4], "dry-brush", { only: ["red-earth"] })
    .blob([50, 39], [7, 4], "dry-brush", { only: ["red-earth"] })
    .blob([8, 20], [4, 3], "dry-brush", { only: ["red-earth"] })
    .blob([58, 6], [10, 6], "ash", { only: ["red-earth", "mesa", "dry-brush"] })
    .blob([62, 4], [4, 2], "lava", { only: ["ash"] })
    .blob([54, 9], [3, 2], "ash-scrub", { only: ["ash"] });

  const trail = { tile: "red-trail", radius: 1, keep: ["ash"] } as const;
  zone
    .trail(
      [
        toMirefen.beyond,
        toMirefen.inward(3),
        [8, 24],
        [16, 22],
        [26, 21],
        [34, 23],
        [44, 23],
        town(0, REDCRAG_GATES.west + 1),
      ],
      trail,
    )
    .trail([town(REDCRAG_GATES.north + 1, 0), [64, 12], [63, 10]], { ...trail, radius: 0.8 })
    .trail(
      [
        [34, 22],
        [40, 15],
        [47, 11],
        [55, 8],
      ],
      { ...trail, radius: 0.8 },
    )
    .trail(
      [
        [16, 22],
        [14, 27],
        [11, 31],
        [SCAR[0], SCAR[1] + 1],
      ],
      { ...trail, radius: 0.8 },
    )
    .trail([[26, 22], [27, 30], [24, 38], [28, 42], toLongneck.inward(3), toLongneck.beyond], {
      ...trail,
      radius: 0.8,
    });

  zone.stamp(REDCRAG_AT, redcragRows(), PREFAB_LEGEND);
  for (let row = 0; row < CRAG_SIZE.rows; row += 1) {
    for (let column = 0; column < CRAG_SIZE.columns; column += 1) {
      zone.put(cragTile(row, column), [CRAG_AT[0] + column, CRAG_AT[1] + row]);
    }
  }
  for (const hut of [CHIEFS_HUT, KNAPPERS_HUT, TRADERS_HUT, ...HOMES]) {
    zone.stamp(hut, HUT, PREFAB_LEGEND);
  }
  zone
    .stamp(LONGHOUSE_AT, LONGHOUSE, PREFAB_LEGEND)
    .put("campfire", FIRE)
    .put("skull", [GATE_SIGN[0], GATE_SIGN[1] - 1], [GATE_SIGN[0], GATE_SIGN[1] + 5])
    .put("red-sign", GATE_SIGN)
    .reserve([GATE_SIGN[0] - 1, GATE_SIGN[1] - 2], [3, 9])
    .put("ash-boulder", [56, 6])
    .reserve([55, 5], [3, 3])
    .put("red-earth", KELL, [KELL[0] - 1, KELL[1]], [KELL[0], KELL[1] + 1])
    .put("skull", [KELL[0] + 1, KELL[1] - 1])
    .reserve([KELL[0] - 2, KELL[1] - 2], [5, 5])
    .put("red-earth", SCAR, [SCAR[0] + 1, SCAR[1]])
    .reserve([SCAR[0] - 2, SCAR[1] - 2], [6, 5]);

  zone
    .scatter("red-boulder", { on: ["red-earth"], density: 0.025 })
    .scatter("skull", { on: ["red-earth"], density: 0.004, clearance: 2 })
    .scatter("ribs", { on: ["red-earth"], density: 0.006, clearance: 2 })
    .scatter("ash-boulder", { on: ["ash"], density: 0.04 });

  zone
    .trail([[56, 9], [63, 10], [CLEFT[0], CLEFT_FOOT[1] + 2], CLEFT_FOOT], trail)
    .trail([CLEFT_FOOT, [CLEFT[0], CLEFT[1] - 2]], { tile: "red-trail", radius: 0.5 });
  for (let dy = 0; dy < CLEFT_DEPTH; dy += 1) {
    zone.put("mesa", [CLEFT[0] - 1, CLEFT[1] + dy], [CLEFT[0] + 1, CLEFT[1] + dy]);
  }
  const smoke = link(zone.exit("north", "red-trail", CLEFT[0]), "from-smoke-road", {
    map: SMOKE_ROAD_ID,
    spawn: "from-redcrag-badlands",
  });

  const west = crossTo(zone, ID, "mirefen", "red-trail");
  const south = crossTo(zone, ID, "longneck-plains", "red-trail");
  const gather = placeGatherSpots(
    zone,
    [west.spawn.x, west.spawn.y],
    [
      { node: "flint-nodule", near: [20, 12], on: ["red-earth"], beside: ["mesa"] },
      { node: "flint-nodule", near: [40, 38], on: ["red-earth"], beside: ["mesa"] },
      { node: "flint-nodule", near: [58, 32], on: ["red-earth"], beside: ["mesa"] },
      { node: "obsidian-flow", near: [30, 24], on: ["red-earth", "ash"], beside: ["lava"] },
    ],
  );
  const sign = (point: Point, textKey: string) => ({ x: point[0], y: point[1], textKey });
  const nextTo = (point: Point, dx: number, dy: number) => ({ x: point[0] + dx, y: point[1] + dy });
  return placeBlueprint(
    {
      id: ID,
      name: "Redcrag Badlands",
      encounterTable: "redcrag-badlands",
      ground: "red-earth",
      tiles: zone.rows(),
      spawns: [west.spawn, south.spawn, smoke.spawn],
      warps: [west.warp, south.warp, smoke.warp],
      signs: [
        sign(GATE_SIGN, "redcrag.gate"),
        { x: 56, y: 6, textKey: "redcrag.rift" },
        sign([CRAG_FOOT[0], CRAG_FOOT[1] - 1], "redcrag.crag"),
        sign(hutDoor(CHIEFS_HUT), "redcrag.elder"),
        sign(hutDoor(KNAPPERS_HUT), "redcrag.hut"),
        sign(hutDoor(TRADERS_HUT), "redcrag.trader"),
        sign(FIRE, "redcrag.fire"),
        ...HOMES.map((hut) => sign(hutDoor(hut), "redcrag.home")),
      ],
      rests: [sign([LONGHOUSE_AT[0] + 4, LONGHOUSE_AT[1] + 2], "redcrag.longhouse")],
      characters: [
        { character: "varga", ...nextTo(hutDoor(CHIEFS_HUT), 2, 1), facing: "left" },
        { character: "sefa", ...nextTo(FIRE, -1, 0), facing: "right" },
        { character: "oskel", ...nextTo(hutDoor(KNAPPERS_HUT), -2, 1), facing: "right" },
        { character: "tova", ...nextTo(CRAG_FOOT, 2, 0), facing: "left" },
        { character: "vado", ...nextTo(hutDoor(TRADERS_HUT), -2, 1), facing: "right" },
        { character: "kell", x: KELL[0], y: KELL[1], facing: "left" },
        {
          character: "tarn",
          x: CLEFT_FOOT[0],
          y: CLEFT_FOOT[1],
          facing: "down",
          leavesAfter: "the-song-for-the-road",
        },
      ],
      setBattles: [
        { setBattle: "rift-allosaurus", x: 59, y: 8, width: 3, height: 1, facing: "left" },
        { setBattle: "old-scar", x: SCAR[0], y: SCAR[1], width: 2, height: 1, facing: "right" },
      ],
      gatherSpots: [
        ...gather,
        { id: "crag-seam", node: "flint-nodule", x: CRAG_FOOT[0] - 2, y: CRAG_FOOT[1] },
      ],
      areas: [
        {
          name: "Redcrag",
          x: REDCRAG_AT[0] - 4,
          y: REDCRAG_AT[1] - 1,
          width: REDCRAG_SIZE[0] + 4,
          height: REDCRAG_SIZE[1] + 2,
        },
        { name: "Smoking Rift", x: 48, y: 0, width: 20, height: 13 },
        { name: "Kell's Ledge", x: KELL[0] - 3, y: KELL[1] - 3, width: 7, height: 6 },
        { name: "Scar Gully", x: SCAR[0] - 5, y: SCAR[1] - 5, width: 11, height: 9 },
      ],
    },
    zone,
  );
}

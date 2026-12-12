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

/** Top-left corner of the Redcrag stockade; its gate faces west. */
const CAMP: Point = [50, 17];
const at = (dx: number, dy: number): Point => [CAMP[0] + dx, CAMP[1] + dy];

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

const REDCRAG = [
  "%%%%%%%%%%%%%%%",
  "%_____________%",
  "%_____________%",
  "%_____________%",
  "%_____________%",
  "%_____________%",
  "______________%",
  "______________%",
  "______________%",
  "%_____________%",
  "%_____________%",
  "%_____________%",
  "%%%%%%%%%%%%%%%",
];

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
        [44, 22],
        [50, 24],
      ],
      trail,
    )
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

  zone
    .stamp(CAMP, REDCRAG, PREFAB_LEGEND)
    .stamp(at(2, 1), HUT, PREFAB_LEGEND)
    .stamp(at(8, 1), HUT, PREFAB_LEGEND)
    .stamp(at(8, 8), HUT, PREFAB_LEGEND)
    .put("campfire", at(4, 10))
    .put("skull", [48, 20], [48, 28])
    .put("red-sign", [47, 21])
    .reserve([46, 19], [3, 11])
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
        { x: 47, y: 21, textKey: "redcrag.gate" },
        { x: 56, y: 6, textKey: "redcrag.rift" },
        { x: at(10, 3)[0], y: at(10, 3)[1], textKey: "redcrag.elder" },
        { x: at(10, 10)[0], y: at(10, 10)[1], textKey: "redcrag.hut" },
        { x: at(4, 10)[0], y: at(4, 10)[1], textKey: "redcrag.fire" },
      ],
      rests: [{ x: at(4, 3)[0], y: at(4, 3)[1], textKey: "redcrag.lodge" }],
      characters: [
        { character: "varga", x: at(6, 6)[0], y: at(6, 6)[1], facing: "left" },
        { character: "sefa", x: at(3, 10)[0], y: at(3, 10)[1], facing: "right" },
        { character: "oskel", x: at(12, 7)[0], y: at(12, 7)[1], facing: "down" },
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
      gatherSpots: gather,
      areas: [
        { name: "Redcrag", x: CAMP[0] - 3, y: CAMP[1] - 1, width: 19, height: 15 },
        { name: "Smoking Rift", x: 48, y: 0, width: 20, height: 13 },
        { name: "Kell's Ledge", x: KELL[0] - 3, y: KELL[1] - 3, width: 7, height: 6 },
        { name: "Scar Gully", x: SCAR[0] - 5, y: SCAR[1] - 5, width: 11, height: 9 },
      ],
    },
    zone,
  );
}

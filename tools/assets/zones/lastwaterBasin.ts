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

const ID = "lastwater-basin";
/** Drawn for a 64-tile map, centred on its two cells. */
const ORIGIN: Point = [12, 0];

/** The plains' river comes in from the north and dies in the sand a few steps later. */
const RIVER_END: Point = [16, 7];
/** The old channel, dry from where the river ends to where it leaves the basin. */
const CHANNEL: readonly Point[] = [
  [14, -2],
  [15, 4],
  RIVER_END,
  [20, 12],
  [26, 17],
  [32, 22],
  [38, 28],
  [45, 33],
  [51, 37],
  [55, 45],
];

/** Sandwell, the well-diggers' camp, on the channel's west bank. */
const HUT_WEST: Point = [6, 15];
const HUT_EAST: Point = [12, 15];
const FIRE: Point = [11, 21];
const ORU: Point = [13, 21];
/** Dess digs the wells on the bank, nearest the old channel. */
const DESS: Point = [18, 17];
const CAMP_WELL: Point = [7, 21];
const BANK_WELLS: readonly Point[] = [
  [18, 15],
  [22, 19],
];
const CAMP_SIGN: Point = [17, 24];

/** The last pool, where every herd in the basin drinks; its only firm edge is a bank of stones. */
const POOL: Point = [32, 22];
const STONES: Point = [27, 27];

/** Pale mud east of the pool, where whatever sinks is kept: mostly hunters. */
const PIT: Point = [44, 19];
const SPIKE_BONE: Point = [45, 19];
const PIT_BONES: readonly Point[] = [
  [41, 18],
  [43, 21],
  [47, 20],
];
const PIT_SKULL: Point = [42, 20];
const PIT_SKULLS: readonly Point[] = [PIT_SKULL, [46, 17]];

/** Downstream, where the river still runs under the sand and the reeds stay green. */
const GREENLINE: Point = [52, 36];
const GREEN_CYCAD: Point = [49, 34];

/**
 * A floodplain baked dry: the plains' river dies at its north edge, and every herd for days around
 * crowds the one pool left in its old channel.
 */
export function lastwaterBasin(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "clay", 13, ORIGIN);
  const toLongneck = crossing(zone, ID, "longneck-plains", "trail");
  zone
    .border("dead-tree-base", 2, 3)
    .blob([9, 33], [5, 4], "dry-grass", { only: ["clay"], roughness: 0.5 })
    .blob([24, 37], [6, 3], "dry-grass", { only: ["clay"], roughness: 0.5 })
    .blob([36, 8], [6, 3], "dry-grass", { only: ["clay"], roughness: 0.5 })
    .blob([55, 14], [4, 5], "dry-grass", { only: ["clay"], roughness: 0.5 })
    .blob([6, 6], [3, 2.5], "dry-grass", { only: ["clay"], roughness: 0.5 })
    .blob(GREENLINE, [10, 7], "grass", { roughness: 0.3 })
    .trail(CHANNEL, { tile: "sand", radius: 1.8 })
    .trail([[14, -2], [15, 4], RIVER_END], { tile: "water", radius: 1.2 })
    .blob(RIVER_END, [2.5, 1.5], "shallows", { roughness: 0.2 })
    .trail(
      [
        [46, 32],
        [51, 37],
        [55, 45],
      ],
      { tile: "shallows", radius: 0.8 },
    )
    .blob([GREENLINE[0] + 2, GREENLINE[1] + 2], [5, 4], "reeds", { only: ["grass", "sand"] })
    .blob(POOL, [8, 5.5], "mud", { roughness: 0.3 })
    .blob(POOL, [5.5, 3.5], "shallows", { roughness: 0.25 })
    .blob(POOL, [3.5, 2], "water", { roughness: 0.2 })
    .blob([POOL[0] + 4, POOL[1] - 3], [3, 2], "reeds", { only: ["mud"] })
    .blob(STONES, [3, 1.5], "slabs", { only: ["mud", "sand", "clay"], roughness: 0.1 })
    .blob(PIT, [5, 3.5], "mud", { only: ["clay", "dry-grass"], roughness: 0.25 });

  const trail = { tile: "path", radius: 0.8, keep: ["sand", "slabs", "shallows"] } as const;
  zone
    .trail([toLongneck.beyond, toLongneck.inward(3), [21, 5], [19, 10], [15, 19]], {
      tile: "tracks",
      radius: 1,
      keep: ["sand"],
    })
    .trail(
      [
        [15, 19],
        [19, 23],
        [25, 26],
        [STONES[0], STONES[1] + 1],
      ],
      trail,
    )
    .trail(
      [
        [19, 23],
        [25, 30],
        [35, 31],
        [42, 30],
        [GREEN_CYCAD[0] - 1, GREEN_CYCAD[1] + 1],
      ],
      trail,
    )
    .trail(
      [
        [35, 31],
        [40, 26],
        [PIT[0] - 2, PIT[1] + 4],
      ],
      { ...trail, radius: 0.6 },
    );

  zone
    .stamp(HUT_WEST, HUT, PREFAB_LEGEND)
    .stamp(HUT_EAST, HUT, PREFAB_LEGEND)
    .put("clay-campfire", FIRE)
    .put("well", CAMP_WELL, ...BANK_WELLS)
    .reserve([HUT_WEST[0] - 1, HUT_WEST[1] - 1], [14, 10])
    .put("clay-sign", CAMP_SIGN)
    .reserve([CAMP_SIGN[0] - 1, CAMP_SIGN[1] - 1], [3, 3])
    .put("mud-ribs", SPIKE_BONE, ...PIT_BONES)
    .put("mud-skull", ...PIT_SKULLS)
    .reserve([PIT[0] - 5, PIT[1] - 4], [11, 9])
    .reserve([STONES[0] - 3, STONES[1] - 2], [7, 4])
    .put("cycad", GREEN_CYCAD)
    .reserve([GREEN_CYCAD[0] - 1, GREEN_CYCAD[1] - 1], [3, 3]);

  zone
    .scatter("dead-tree-base", { on: ["clay"], density: 0.025, clearance: 2 })
    .scatter("dry-grass", { on: ["clay"], density: 0.05, clearance: 0 })
    .scatter("sand-boulder", { on: ["sand"], density: 0.02 })
    .scatter("cycad", {
      on: ["grass"],
      density: 0.12,
      within: [GREENLINE[0] - 9, GREENLINE[1] - 6, 18, 12],
    })
    .scatter("horsetails", { on: ["grass"], density: 0.12, clearance: 0 })
    .scatter("ferns", { on: ["grass"], density: 0.08, clearance: 0 });

  const north = crossTo(zone, ID, "longneck-plains", "tracks");
  const gather = placeGatherSpots(
    zone,
    [north.spawn.x, north.spawn.y],
    [
      {
        node: "horsetail-bed",
        near: [34, 26],
        on: ["clay", "mud", "grass"],
        beside: ["water", "shallows"],
      },
      { node: "flint-nodule", near: [50, 10], on: ["clay"] },
      { node: "flint-nodule", near: [52, 34], on: ["clay"] },
    ],
  );
  return placeBlueprint(
    {
      id: ID,
      name: "Lastwater Basin",
      encounterTable: "lastwater-basin",
      ground: "clay",
      tiles: zone.rows(),
      spawns: [north.spawn],
      warps: [north.warp],
      signs: [
        { x: CAMP_SIGN[0], y: CAMP_SIGN[1], textKey: "sandwell.camp" },
        { x: FIRE[0], y: FIRE[1], textKey: "sandwell.fire" },
        { x: CAMP_WELL[0], y: CAMP_WELL[1], textKey: "sandwell.well" },
        { x: HUT_WEST[0] + 1, y: HUT_WEST[1] + 2, textKey: "sandwell.hut" },
        { x: RIVER_END[0], y: RIVER_END[1] - 2, textKey: "lastwater.river-end" },
        { x: SPIKE_BONE[0], y: SPIKE_BONE[1], textKey: "lastwater.spike-bone" },
        { x: PIT_SKULL[0], y: PIT_SKULL[1], textKey: "lastwater.pit" },
        { x: GREEN_CYCAD[0], y: GREEN_CYCAD[1], textKey: "lastwater.greenline" },
      ],
      rests: [{ x: HUT_EAST[0] + 2, y: HUT_EAST[1] + 2, textKey: "sandwell.shelter" }],
      characters: [
        { character: "oru", x: ORU[0], y: ORU[1], facing: "left" },
        { character: "dess", x: DESS[0], y: DESS[1], facing: "up" },
      ],
      setBattles: [
        {
          setBattle: "lastwater-torvosaurus",
          x: STONES[0] - 1,
          y: STONES[1],
          width: 3,
          height: 1,
          facing: "right",
        },
      ],
      gatherSpots: gather,
      areas: [
        { name: "Sandwell", x: 3, y: 12, width: 18, height: 14 },
        { name: "Lastwater", x: POOL[0] - 9, y: POOL[1] - 7, width: 16, height: 12 },
        { name: "Bone Pit", x: PIT[0] - 5, y: PIT[1] - 5, width: 12, height: 10 },
        { name: "Greenline", x: GREENLINE[0] - 9, y: GREENLINE[1] - 5, width: 20, height: 13 },
      ],
    },
    zone,
  );
}

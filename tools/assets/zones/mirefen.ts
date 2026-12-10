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

const ID = "mirefen";
/** Drawn for a 60-tile map, centred on its two cells. */
const ORIGIN: Point = [14, 0];

/** Top-left corner of the Mossbank palisade, which has a gate on every side. */
const CAMP: Point = [21, 16];
const at = (dx: number, dy: number): Point => [CAMP[0] + dx, CAMP[1] + dy];

const MOSSBANK = [
  "#######   #######",
  "#===============#",
  "#===============#",
  "#===============#",
  "#===============#",
  "=================",
  "=================",
  "=================",
  "#===============#",
  "#===============#",
  "#===============#",
  "#===============#",
  "#######   #######",
];

/** A fen of reed beds and still lakes, with Mossbank at the crossing of its trails. */
export function mirefen(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "grass", 2, ORIGIN);
  const toHollow = crossing(zone, ID, "verdant-hollow", "trail");
  const toSaltreef = crossing(zone, ID, "saltreef-coast", "trail");
  const toRedcrag = crossing(zone, ID, "redcrag-badlands", "trail");
  zone
    .border("tree-base", 2, 3)
    .blob([14, 11], [11, 7], "reeds", { only: ["grass"] })
    .blob([14, 11], [8, 5], "water")
    .blob([46, 33], [10, 7], "reeds", { only: ["grass"] })
    .blob([46, 33], [7, 4], "water")
    .blob([48, 10], [6, 4], "reeds", { only: ["grass"] })
    .blob([12, 34], [6, 4], "reeds", { only: ["grass"] })
    .blob([9, 37], [4, 3], "mud", { only: ["grass"] })
    .blob([40, 8], [4, 3], "mud", { only: ["grass"] })
    .blob([24, 37], [5, 3], "fern-thicket", { only: ["grass"] });

  const trail = {
    tile: "path",
    radius: 1,
    fray: { tile: "trail-fray", on: ["grass", "reeds", "fern-thicket", "mud"] },
  } as const;
  zone
    .trail(
      [
        [29, 17],
        [29, 11],
        [31, 6],
        [30, -1],
      ],
      trail,
    )
    .trail([[29, 28], [29, 33], [26, 38], toHollow.inward(3), toHollow.beyond], trail)
    .trail([[21, 22], [14, 22], [8, 19], [-4, 21], toSaltreef.inward(3), toSaltreef.beyond], trail)
    .trail([[37, 22], [44, 22], [52, 18], [64, 23], toRedcrag.inward(3), toRedcrag.beyond], trail)
    .reserve([26, 0], [8, 3]);

  // The north trail is buried under fallen rock where it would have left the fen.
  const blocked = zone.exit("north", "path", 30).warp;
  const rockslide = Array.from({ length: blocked.width }, (_, i) => blocked.x + i);
  zone.put(
    "boulder",
    ...rockslide.flatMap((x): Point[] => [
      [x, 0],
      [x, 1],
    ]),
  );

  zone
    .stamp(CAMP, MOSSBANK, PREFAB_LEGEND)
    .stamp(at(2, 1), HUT, PREFAB_LEGEND)
    .stamp(at(10, 1), HUT, PREFAB_LEGEND)
    .stamp(at(2, 8), HUT, PREFAB_LEGEND)
    .put("campfire", at(12, 9))
    .put("sign", [26, 30])
    .reserve([25, 29], [3, 3]);

  zone
    .scatter("tree-fern-base", { on: ["grass"], density: 0.05 })
    .scatter("tree-base", { on: ["grass"], density: 0.03 })
    .scatter("cycad", { on: ["grass"], density: 0.01 })
    .scatter("horsetails", { on: ["grass"], density: 0.08, clearance: 0 })
    .scatter("ferns", { on: ["grass"], density: 0.04, clearance: 0 });

  const south = crossTo(zone, ID, "verdant-hollow", "path");
  const west = crossTo(zone, ID, "saltreef-coast", "path");
  const east = crossTo(zone, ID, "redcrag-badlands", "path");
  const gather = placeGatherSpots(
    zone,
    [south.spawn.x, south.spawn.y],
    [
      { node: "fern-patch", near: [12, 34], on: ["grass", "ferns"] },
      { node: "fern-patch", near: [46, 30], on: ["grass", "ferns"] },
      {
        node: "horsetail-bed",
        near: [10, 12],
        on: ["grass", "mud", "horsetails"],
        beside: ["water"],
      },
      {
        node: "horsetail-bed",
        near: [40, 10],
        on: ["grass", "mud", "horsetails"],
        beside: ["water"],
      },
      {
        node: "horsetail-bed",
        near: [50, 36],
        on: ["grass", "mud", "horsetails"],
        beside: ["water"],
      },
      { node: "amber-seam", near: [52, 20], on: ["grass"], beside: ["tree-base"] },
    ],
  );
  return placeBlueprint(
    {
      id: ID,
      name: "Mirefen",
      encounterTable: "mirefen",
      ground: "grass",
      tiles: zone.rows(),
      spawns: [south.spawn, west.spawn, east.spawn],
      warps: [south.warp, west.warp, east.warp],
      signs: [
        { x: 26, y: 30, textKey: "mossbank.camp" },
        { x: at(12, 3)[0], y: at(12, 3)[1], textKey: "mossbank.house" },
        { x: at(4, 10)[0], y: at(4, 10)[1], textKey: "mossbank.trader" },
        { x: at(12, 9)[0], y: at(12, 9)[1], textKey: "mossbank.fire" },
        ...rockslide.map((x) => ({ x, y: 1, textKey: "mirefen.rockslide" })),
      ],
      rests: [{ x: at(4, 3)[0], y: at(4, 3)[1], textKey: "mossbank.shelter" }],
      characters: [
        { character: "ossa", x: at(12, 8)[0], y: at(12, 8)[1], facing: "down" },
        { character: "ren", x: at(14, 4)[0], y: at(14, 4)[1], facing: "left" },
      ],
      gatherSpots: gather,
      areas: [
        { name: "Mossbank", x: CAMP[0] - 1, y: CAMP[1] - 1, width: 19, height: 15 },
        { name: "Far Lake", x: 37, y: 27, width: 19, height: 13 },
        { name: "North Trail", x: 25, y: 0, width: 10, height: 7 },
      ],
    },
    zone,
  );
}

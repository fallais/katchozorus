import { HUT, PREFAB_LEGEND } from "./prefabs";
import { canvasOf, crossing, crossTo, placeGatherSpots, type ZoneBlueprint } from "./zone";
import { ZoneBuilder, type Point } from "./ZoneBuilder";

const ID = "hornfield";

/** Top-left corner of Hornwatch's palisade, a village on a rise above the horned herds. */
const HORNWATCH_AT: Point = [36, 5];
const village = (dx: number, dy: number): Point => [HORNWATCH_AT[0] + dx, HORNWATCH_AT[1] + dy];
const HORNWATCH_SIZE: Point = [21, 13];
const HORNWATCH_GATES = { south: 9, east: 5 } as const;

function hornwatchRows(): string[] {
  const [width, height] = HORNWATCH_SIZE;
  const opens = (at: number, gate: number) => at >= gate && at < gate + 3;
  return Array.from({ length: height }, (_, row) =>
    Array.from({ length: width }, (_, column) => {
      if (row === height - 1) return opens(column, HORNWATCH_GATES.south) ? "=" : "#";
      if (column === width - 1) return opens(row, HORNWATCH_GATES.east) ? "=" : "#";
      if (row === 0 || column === 0) return "#";
      return " ";
    }).join(""),
  );
}

const BRISAS_HUT = village(2, 2);
const ODDOS_HUT = village(8, 2);
const TORS_HUT = village(14, 2);
const hutDoor = (hut: Point): Point => [hut[0] + 2, hut[1] + 2];
const FIRE = village(10, 8);
const HORNWATCH_SIGN: Point = village(13, HORNWATCH_SIZE[1] + 1);

/** The lake where the herds drink, and the old tyrant waits for them. */
const HORNWATER: Point = [20, 29];
const TYRANT: Point = [30, 32];
const BITTEN_SKULL: Point = [56, 27];
const SOUTH_HEAPS: readonly Point[] = [
  [36, 34],
  [33, 36],
  [39, 37],
];

/** Open floodplain at the feet of the mountains, grazed by horned herds and watched by a tyrant. */
export function hornfield(): ZoneBlueprint {
  const zone = new ZoneBuilder(...canvasOf(ID), "grass", 64);
  const toLongnight = crossing(zone, ID, "longnight-forest", "trail");
  const toCliffs = crossing(zone, ID, "flaming-cliffs", "trail");

  const onGrass = { only: ["grass"] } as const;
  zone
    .border("rock-wall", 2, 3)
    .blob([50, 30], [16, 7], "dry-grass", onGrass)
    .blob([72, 10], [9, 5], "dry-grass", onGrass)
    .blob([72, 36], [9, 5], "fern-thicket", onGrass)
    .blob([12, 12], [6, 4], "dry-grass", onGrass)
    .blob([68, 8], [3, 2], "rock-wall", onGrass)
    .blob([78, 13], [2, 2], "rock-wall", onGrass)
    .blob(HORNWATER, [10, 5], "mud", onGrass)
    .blob(HORNWATER, [7, 3.5], "water", { roughness: 0.2 })
    .blob([HORNWATER[0] - 8, HORNWATER[1] + 4], [4, 2], "reeds", { only: ["grass", "mud"] });

  const trail = { tile: "path", radius: 1, keep: ["water"] } as const;
  const gate = (side: keyof typeof HORNWATCH_GATES): Point => {
    const [width, height] = HORNWATCH_SIZE;
    const at = HORNWATCH_GATES[side] + 1;
    return side === "south" ? village(at, height) : village(width, at);
  };
  zone
    .trail([toLongnight.beyond, toLongnight.inward(4), [74, 24], [64, 16], gate("east")], trail)
    .trail(
      [gate("south"), [46, 26], [40, 32], [38, 38], toCliffs.inward(4), toCliffs.beyond],
      trail,
    )
    .trail(
      [
        [46, 26],
        [36, 30],
        [TYRANT[0] + 3, TYRANT[1]],
      ],
      { tile: "path", radius: 0.7, keep: ["water"] },
    )
    .trail(
      [
        [64, 16],
        [70, 14],
      ],
      { tile: "path", radius: 0.7 },
    );

  zone.stamp(HORNWATCH_AT, hornwatchRows(), PREFAB_LEGEND);
  for (const hut of [BRISAS_HUT, ODDOS_HUT, TORS_HUT]) zone.stamp(hut, HUT, PREFAB_LEGEND);
  zone
    .put("campfire", FIRE)
    .put("sign", HORNWATCH_SIGN)
    .reserve([HORNWATCH_SIGN[0] - 1, HORNWATCH_SIGN[1] - 1], [3, 3])
    .reserve(
      [HORNWATCH_AT[0] + 1, HORNWATCH_AT[1] + 1],
      [HORNWATCH_SIZE[0] - 2, HORNWATCH_SIZE[1] - 2],
    )
    .put("grass-heap", ...SOUTH_HEAPS)
    .put("grass-skull", BITTEN_SKULL)
    .reserve([BITTEN_SKULL[0] - 1, BITTEN_SKULL[1] - 1], [3, 3])
    .put("mud", [TYRANT[0] - 1, TYRANT[1]], TYRANT, [TYRANT[0] + 1, TYRANT[1]])
    .reserve([TYRANT[0] - 1, TYRANT[1] - 1], [3, 2]);

  zone
    .scatter("boulder", { on: ["grass"], density: 0.08, within: [62, 3, 24, 16] })
    .scatter("boulder", { on: ["grass"], density: 0.006 })
    .scatter("tree-base", { on: ["grass"], density: 0.012 })
    .scatter("tree-fern-base", { on: ["grass"], density: 0.04, within: [62, 30, 24, 12] })
    .scatter("grass-ribs", { on: ["grass"], density: 0.003, clearance: 2 });

  const east = crossTo(zone, ID, "longnight-forest", "path");
  const south = crossTo(zone, ID, "flaming-cliffs", "path");
  const gather = placeGatherSpots(
    zone,
    [east.spawn.x, east.spawn.y],
    [
      { node: "flint-nodule", near: [66, 6], on: ["grass", "dry-grass"], beside: ["rock-wall"] },
      { node: "flint-nodule", near: [8, 36], on: ["grass"], beside: ["rock-wall"] },
      { node: "horsetail-bed", near: [12, 27], on: ["grass", "mud"], beside: ["water"] },
      { node: "fern-patch", near: [80, 30], on: ["grass"] },
      { node: "cone-flower", near: [24, 12], on: ["grass"] },
      { node: "cycad-cone", near: [58, 38], on: ["grass"] },
      { node: "new-grass-tuft", near: [52, 31], on: ["dry-grass", "grass"] },
      { node: "drowned-herd", near: [14, 31], on: ["grass", "mud"], beside: ["water"] },
    ],
  );

  const point = ([x, y]: Point) => ({ x, y });
  const sign = (spot: Point, textKey: string) => ({ ...point(spot), textKey });
  const [firstHeap] = SOUTH_HEAPS;
  if (firstHeap === undefined) throw new Error(`${ID}: the heaps are missing`);
  return {
    id: ID,
    name: "Hornfield",
    encounterTable: ID,
    ground: "grass",
    tiles: zone.rows(),
    spawns: [east.spawn, south.spawn],
    warps: [east.warp, south.warp],
    signs: [
      sign(HORNWATCH_SIGN, "hornwatch.camp"),
      sign(FIRE, "hornwatch.fire"),
      sign(hutDoor(ODDOS_HUT), "hornwatch.hut"),
      sign(hutDoor(TORS_HUT), "hornwatch.hut"),
      sign(firstHeap, "hornfield.heap"),
      sign(BITTEN_SKULL, "hornfield.skull"),
    ],
    rests: [sign(hutDoor(BRISAS_HUT), "hornwatch.shelter")],
    characters: [
      { character: "brisa", ...point([FIRE[0] - 1, FIRE[1]]), facing: "right" },
      { character: "oddo", ...point([gate("south")[0] + 2, gate("south")[1] + 1]), facing: "down" },
      {
        character: "tor",
        ...point([hutDoor(TORS_HUT)[0] + 2, hutDoor(TORS_HUT)[1] + 1]),
        facing: "left",
      },
      { character: "wren", ...point([60, 22]), facing: "down" },
    ],
    setBattles: [
      {
        setBattle: "hornwater-tyrannosaurus",
        x: TYRANT[0] - 1,
        y: TYRANT[1],
        width: 3,
        height: 1,
        facing: "left",
      },
    ],
    gatherSpots: gather,
    areas: [
      {
        name: "Hornwatch",
        x: HORNWATCH_AT[0] - 1,
        y: HORNWATCH_AT[1] - 1,
        width: HORNWATCH_SIZE[0] + 2,
        height: HORNWATCH_SIZE[1] + 4,
      },
      // Clear of the way in from the south, so only walking up to the heaps counts.
      { name: "South Heaps", x: 28, y: 31, width: 14, height: 8 },
      { name: "Hornwater", x: 6, y: 22, width: 28, height: 14 },
      { name: "Dome Rocks", x: 62, y: 2, width: 24, height: 17 },
      { name: "Club Thicket", x: 62, y: 30, width: 24, height: 12 },
      { name: "Horn Plain", x: 34, y: 22, width: 32, height: 14 },
    ],
  };
}

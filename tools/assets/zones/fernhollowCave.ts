import type { TileName } from "../tileset";
import type { ZoneBlueprint } from "./zone";

/**
 * `.` floor, `#` rock, `B` the bed, `E` the way out and `T` a torch. Rock with floor right below it
 * shows its face as a wall; the rest is the rock above the cave, seen from overhead.
 */
const LAYOUT = [
  "##################",
  "###T######T#######",
  "##.............###",
  "#...............##",
  "#..B............##",
  "#...............##",
  "##..............##",
  "##.............###",
  "###............###",
  "#####........#####",
  "#######...########",
  "########E#########",
] as const;

const CELLS: Readonly<Record<string, TileName>> = {
  ".": "cave-floor",
  B: "bedroll",
  E: "cave-exit",
  T: "torch",
};

function find(char: string): { readonly x: number; readonly y: number } {
  const y = LAYOUT.findIndex((row) => row.includes(char));
  const row = LAYOUT[y];
  if (row === undefined) throw new Error(`Fernhollow cave has no "${char}"`);
  return { x: row.indexOf(char), y };
}

const isOpen = (char: string | undefined): boolean =>
  char !== undefined && char !== "#" && char !== "T";

function tiles(): TileName[][] {
  return LAYOUT.map((row, y) =>
    [...row].map((char, x): TileName => {
      const tile = CELLS[char];
      if (tile !== undefined) return tile;
      return isOpen(LAYOUT[y + 1]?.[x]) ? "cave-wall" : "cave-ceiling";
    }),
  );
}

export const FERNHOLLOW_CAVE_ID = "fernhollow-cave";

/** The player's home: a torchlit cave next to Fernhollow camp, where the journey starts. */
export function fernhollowCave(): ZoneBlueprint {
  const bed = find("B");
  const exit = find("E");
  const painting = { x: 7, y: 1 };
  return {
    id: FERNHOLLOW_CAVE_ID,
    name: "Fernhollow Cave",
    dark: true,
    ground: "cave-floor",
    tiles: tiles(),
    spawns: [
      { name: "start", x: bed.x, y: bed.y + 1, facing: "up" },
      { name: "from-verdant-hollow", x: exit.x, y: exit.y - 1, facing: "up" },
    ],
    warps: [
      {
        ...exit,
        width: 1,
        height: 1,
        targetMap: "verdant-hollow",
        targetSpawn: "from-fernhollow-cave",
      },
    ],
    signs: [{ ...painting, textKey: "fernhollow-cave.painting" }],
    rests: [{ ...bed, textKey: "fernhollow-cave.bed" }],
    characters: [],
    areas: [],
  };
}

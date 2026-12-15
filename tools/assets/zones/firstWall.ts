import type { TileName } from "../tileset";
import type { ZoneBlueprint } from "./zone";

/**
 * `.` floor, `#` rock, `P` the painted wall, `E` the way out and `T` a torch. Rock with floor right
 * below it shows its face as a wall; the rest is the rock above the cave, seen from overhead.
 */
const LAYOUT = [
  "###############",
  "#T####P#P####T#",
  "#.............#",
  "##...........##",
  "##...........##",
  "###.........###",
  "#####.....#####",
  "#######E#######",
] as const;

const CELLS: Readonly<Record<string, TileName>> = {
  ".": "cave-floor",
  E: "cave-exit",
  T: "torch",
};

function findAll(char: string): readonly { readonly x: number; readonly y: number }[] {
  return LAYOUT.flatMap((row, y) =>
    [...row].flatMap((cell, x) => (cell === char ? [{ x, y }] : [])),
  );
}

const isOpen = (char: string | undefined): boolean =>
  char !== undefined && char !== "#" && char !== "T" && char !== "P";

function tiles(): TileName[][] {
  return LAYOUT.map((row, y) =>
    [...row].map((char, x): TileName => {
      const tile = CELLS[char];
      if (tile !== undefined) return tile;
      return isOpen(LAYOUT[y + 1]?.[x]) ? "cave-wall" : "cave-ceiling";
    }),
  );
}

export const FIRST_WALL_ID = "first-wall";

/** The cave under Fernwall's ridge, where Teru's people keep the oldest painting of the giants. */
export function firstWall(): ZoneBlueprint {
  const [exit] = findAll("E");
  const [leaving, staying] = findAll("P");
  if (exit === undefined || leaving === undefined || staying === undefined) {
    throw new Error("The First Wall needs a way out and two paintings");
  }
  return {
    id: FIRST_WALL_ID,
    name: "The First Wall",
    dark: true,
    ground: "cave-floor",
    tiles: tiles(),
    spawns: [{ name: "from-fernwall-highlands", x: exit.x, y: exit.y - 1, facing: "up" }],
    warps: [
      {
        ...exit,
        width: 1,
        height: 1,
        targetMap: "fernwall-highlands",
        targetSpawn: `from-${FIRST_WALL_ID}`,
      },
    ],
    signs: [
      { ...leaving, textKey: "first-wall.leaving" },
      { ...staying, textKey: "first-wall.nests" },
    ],
    rests: [],
    characters: [],
    // Arriving never counts as walking in, so the doorway is left out of the chamber.
    areas: [{ name: "The First Wall", x: 0, y: 0, width: LAYOUT[0].length, height: exit.y - 2 }],
  };
}

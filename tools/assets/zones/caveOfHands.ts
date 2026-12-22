import type { TileName } from "../tileset";
import type { ZoneBlueprint } from "./zone";

/**
 * `.` floor, `#` rock, `H` the wall of hands, `B` the painted beasts, `L` the empty place left on the
 * wall, `O` where Etta paints, `E` the way out and `T` a torch. Rock with floor right below it shows
 * its face as a wall; the rest is the rock above the cave, seen from overhead.
 */
const LAYOUT = [
  "#################",
  "###BBTHHLHHTBB###",
  "#...............#",
  "#.....O.........#",
  "##.............##",
  "###...........###",
  "####........#####",
  "######....#######",
  "#######E#########",
] as const;

const CELLS: Readonly<Record<string, TileName>> = {
  ".": "cave-floor",
  O: "cave-floor",
  H: "cave-hands",
  B: "cave-herd",
  E: "snow-cave-exit",
  T: "torch",
};

function find(char: string): { readonly x: number; readonly y: number } {
  const y = LAYOUT.findIndex((row) => row.includes(char));
  const row = LAYOUT[y];
  if (row === undefined) throw new Error(`The Cave of Hands has no "${char}"`);
  return { x: row.indexOf(char), y };
}

function findAll(char: string): { readonly x: number; readonly y: number }[] {
  return LAYOUT.flatMap((row, y) =>
    [...row].flatMap((cell, x) => (cell === char ? [{ x, y }] : [])),
  );
}

const OPEN: ReadonlySet<string> = new Set([".", "O", "E"]);

function tiles(): TileName[][] {
  return LAYOUT.map((row, y) =>
    [...row].map((char, x): TileName => {
      const tile = CELLS[char];
      if (tile !== undefined) return tile;
      return OPEN.has(LAYOUT[y + 1]?.[x] ?? "#") ? "cave-wall" : "cave-ceiling";
    }),
  );
}

export const CAVE_OF_HANDS_ID = "cave-of-hands";

/** The painted cave under the ice, where everyone who ever wintered here left a hand on the wall. */
export function caveOfHands(): ZoneBlueprint {
  const exit = find("E");
  const place = find("L");
  return {
    id: CAVE_OF_HANDS_ID,
    name: "The Cave of Hands",
    dark: true,
    ground: "cave-floor",
    tiles: tiles(),
    spawns: [{ name: "from-mammoth-steppe", x: exit.x, y: exit.y - 1, facing: "up" }],
    warps: [
      {
        ...exit,
        width: 1,
        height: 1,
        targetMap: "mammoth-steppe",
        targetSpawn: `from-${CAVE_OF_HANDS_ID}`,
      },
    ],
    signs: [
      ...findAll("B").map((beast) => ({ ...beast, textKey: "cave-of-hands.beasts" })),
      ...findAll("H").map((hand) => ({ ...hand, textKey: "cave-of-hands.hands" })),
      { ...place, textKey: "cave-of-hands.place" },
    ],
    rests: [],
    characters: [{ character: "etta", ...find("O"), facing: "up" }],
    // Arriving never counts as walking in, so the passage is left out of the chamber.
    areas: [{ name: "The Cave of Hands", x: 0, y: 0, width: LAYOUT[0].length, height: 6 }],
  };
}

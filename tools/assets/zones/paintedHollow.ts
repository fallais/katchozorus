import type { TileName } from "../tileset";
import type { ZoneBlueprint } from "./zone";

/**
 * `.` floor, `#` rock, `P` the painted wall, `E` the way out and `T` a torch. Rock with floor right
 * below it shows its face as a wall; the rest is the rock above the hollow, seen from overhead.
 */
const LAYOUT = [
  "#############",
  "##T###P###T##",
  "#...........#",
  "#...........#",
  "#...........#",
  "##.........##",
  "####.....####",
  "######E######",
] as const;

const CELLS: Readonly<Record<string, TileName>> = {
  ".": "cave-floor",
  E: "cave-exit",
  T: "torch",
};

function find(char: string): { readonly x: number; readonly y: number } {
  const y = LAYOUT.findIndex((row) => row.includes(char));
  const row = LAYOUT[y];
  if (row === undefined) throw new Error(`The Painted Hollow has no "${char}"`);
  return { x: row.indexOf(char), y };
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

export const PAINTED_HOLLOW_ID = "painted-hollow";

/** The hollow in the foot of Stonefire's lava tower, where the Gate-folk paint the giants. */
export function paintedHollow(): ZoneBlueprint {
  const exit = find("E");
  const painting = find("P");
  return {
    id: PAINTED_HOLLOW_ID,
    name: "Painted Hollow",
    dark: true,
    ground: "cave-floor",
    tiles: tiles(),
    spawns: [{ name: "from-cinder-gate", x: exit.x, y: exit.y - 1, facing: "up" }],
    warps: [
      {
        ...exit,
        width: 1,
        height: 1,
        targetMap: "cinder-gate",
        targetSpawn: "from-painted-hollow",
      },
    ],
    signs: [{ ...painting, textKey: "painted-hollow.painting" }],
    rests: [],
    characters: [],
    // Arriving never counts as walking in, so the doorway is left out of the chamber.
    areas: [{ name: "Painted Hollow", x: 0, y: 0, width: LAYOUT[0].length, height: exit.y - 2 }],
  };
}

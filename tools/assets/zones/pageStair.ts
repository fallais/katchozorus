import type { TileName } from "../tileset";
import type { ZoneBlueprint } from "./zone";

/**
 * `.` floor, `#` rock, `F` a page split open on a creature, `T` a torch, `R` where Rusk digs, `E` the
 * way back up to the lagoon and `N` the mouth on the far side. Rock with floor right below it shows
 * its pages; the rest is the rock above the stair, seen from overhead.
 */
const LAYOUT = [
  "######FNF######",
  "######...######",
  "##FTF#...######",
  "##...........##",
  "##...........##",
  "####.....######",
  "####...FTF#####",
  "####.........##",
  "####.........##",
  "####...R..#####",
  "######...######",
  "#######E#######",
] as const;

const CELLS: Readonly<Record<string, TileName>> = {
  ".": "cave-floor",
  R: "cave-floor",
  F: "page-fossil",
  T: "torch",
  E: "cave-exit",
  N: "cave-mouth",
};

const OPEN: ReadonlySet<string> = new Set([".", "R", "E"]);

function findAll(char: string): { readonly x: number; readonly y: number }[] {
  return LAYOUT.flatMap((row, y) =>
    [...row].flatMap((cell, x) => (cell === char ? [{ x, y }] : [])),
  );
}

function find(char: string): { readonly x: number; readonly y: number } {
  const [found] = findAll(char);
  if (found === undefined) throw new Error(`The Page Stair has no "${char}"`);
  return found;
}

function tiles(): TileName[][] {
  return LAYOUT.map((row, y) =>
    [...row].map((char, x): TileName => {
      const tile = CELLS[char];
      if (tile !== undefined) return tile;
      return OPEN.has(LAYOUT[y + 1]?.[x] ?? "#") ? "page-stone" : "cave-ceiling";
    }),
  );
}

export const PAGE_STAIR_ID = "page-stair";

/** The digger's stair from Stillwater's reef down through the page stone, to the sea it was laid in. */
export function pageStair(): ZoneBlueprint {
  const back = find("E");
  const on = find("N");
  return {
    id: PAGE_STAIR_ID,
    name: "The Page Stair",
    dark: true,
    ground: "cave-floor",
    tiles: tiles(),
    spawns: [
      { name: "from-stillwater-lagoon", x: back.x, y: back.y - 1, facing: "up" },
      { name: "from-first-sea", x: on.x, y: on.y + 1, facing: "down" },
    ],
    warps: [
      {
        ...back,
        width: 1,
        height: 1,
        targetMap: "stillwater-lagoon",
        targetSpawn: `from-${PAGE_STAIR_ID}`,
      },
      { ...on, width: 1, height: 1, targetMap: "first-sea", targetSpawn: `from-${PAGE_STAIR_ID}` },
    ],
    signs: findAll("F").map((page) => ({ ...page, textKey: "page-stair.page" })),
    rests: [],
    characters: [
      { character: "rusk", ...find("R"), facing: "down", appearsAfter: "the-first-hand" },
    ],
    // Clear of both ways in, so only going down through it counts.
    areas: [{ name: "Among the Pages", x: 2, y: 3, width: 11, height: 6 }],
  };
}

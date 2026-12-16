import type { TileName } from "../tileset";
import type { ZoneBlueprint } from "./zone";

/**
 * The reef the year's lowest tide lifts out of the sea west of Panthalassa Reach: bars of flat rock
 * from islet to islet, each with a heap of the giants' stones on it, to the Chalk Coast.
 *
 * `~` sea, `.` sand, `,` reef rock, `s` shells, `L` a rock, `H` a heap of stones (`F` the first, `G` the last), `T` where Tuo
 * keeps the reef, `U` where he waits at its end, `E` the way back to the Reach and `W` the way on.
 */
const LAYOUT = [
  "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
  "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
  "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
  "~~L...~~~~~~~~~~~~~~.....L~~~~~~~~~~~~~~~~~~~~",
  "~L....L~~~~~~~~~~~.....H...~~~~~~~~~~~~~~~~~~~",
  "~..G....~~~~~~,,,,.........,,,,~~~~~~~~~~~~~~~",
  "~.......~~~~~~,~~~..s...s..~~~,~~~~~~~~~~~~~~~",
  "W........~~~~~,~~~~~.....~~~~~T~~~~~...L~~~~~~",
  "~.......,~~~~~,~~~~~~~~~~~~~~~,~~~....F..~~~~~",
  "~.s..U..,~~~~~,~~~~~~~~~~~~~~~,,,,.......~~~~~",
  "~~.....~,,,,,,,~~~~~~~~~~~~~~~~~~~..s....,,,,E",
  "~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~",
  "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
  "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
  "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
] as const;

const CELLS: Readonly<Record<string, TileName>> = {
  "~": "water",
  ".": "sand",
  ",": "slabs",
  s: "shells",
  L: "sand-boulder",
  H: "sand-heap",
  F: "sand-heap",
  G: "sand-heap",
  T: "slabs",
  U: "sand",
  E: "slabs",
  W: "slabs",
};

function find(char: string): { readonly x: number; readonly y: number } {
  const y = LAYOUT.findIndex((row) => row.includes(char));
  const row = LAYOUT[y];
  if (row === undefined) throw new Error(`The Stepping Isles have no "${char}"`);
  return { x: row.indexOf(char), y };
}

function tiles(): TileName[][] {
  return LAYOUT.map((row) =>
    [...row].map((char): TileName => {
      const tile = CELLS[char];
      if (tile === undefined) throw new Error(`The Stepping Isles have an unknown cell "${char}"`);
      return tile;
    }),
  );
}

export const STEPPING_ISLES_ID = "stepping-isles";

/** Where the Stepping Isles' reef leaves Panthalassa Reach's beach. */
export const STEPPING_ISLES_ROW = 34;

export function steppingIsles(): ZoneBlueprint {
  const back = find("E");
  const on = find("W");
  const keeps = find("T");
  const waits = find("U");
  const firstHeap = find("F");
  const lastHeap = find("G");
  return {
    id: STEPPING_ISLES_ID,
    name: "The Stepping Isles",
    ground: "water",
    tiles: tiles(),
    spawns: [
      { name: "from-panthalassa-reach", x: back.x - 1, y: back.y, facing: "left" },
      { name: "from-chalk-coast", x: on.x + 1, y: on.y, facing: "right" },
    ],
    warps: [
      {
        ...back,
        width: 1,
        height: 1,
        targetMap: "panthalassa-reach",
        targetSpawn: "from-stepping-isles",
      },
      { ...on, width: 1, height: 1, targetMap: "chalk-coast", targetSpawn: "from-stepping-isles" },
    ],
    signs: [
      { ...firstHeap, textKey: "stepping-isles.first-heap" },
      { ...lastHeap, textKey: "stepping-isles.last-heap" },
    ],
    rests: [],
    characters: [
      { character: "tuo", ...keeps, facing: "right", leavesAfter: "the-other-line" },
      { character: "tuo", ...waits, facing: "left", appearsAfter: "the-other-line" },
    ],
    // Clear of the way in from the Chalk Coast, so only walking out to it counts.
    areas: [{ name: "The Last Reef", x: 2, y: 2, width: 8, height: 11 }],
  };
}

import type { TileName } from "../tileset";
import type { ZoneBlueprint } from "./zone";

/**
 * The way through the mesa at the end of the second line, walked from the bottom: red rock full of
 * giants' bones, then one line of grey clay all along the walls, then ash with nothing in it but the
 * first ferns, then grass.
 *
 * `#` red rock, `=` the rock with the grey line in it, `@` plain rock above it, `.` red earth, `,` the
 * trail, `B` ribs, `K` a skull (`S` the last one), `a` the grey ash, `f` ferns coming up through it, `g` grass,
 * `t` ferns in the grass, `O` where Bero sits, `P` the band seen close, `E` the way back and `N` the way on.
 */
const LAYOUT = [
  "@@@@@@N@@@@@@",
  "@@@@ggggg@@@@",
  "@@@gtgggtg@@@",
  "@@ggggOggtg@@",
  "@@tggggggg@@@",
  "@@@fgggfgg@@@",
  "@@faaffaaf@@@",
  "@@@afaafaaf@@",
  "@@@aafaaaaa@@",
  "===Paaaaaa===",
  "####..,..####",
  "###..S,...###",
  "###...,,..###",
  "##.....,B..##",
  "##.B...,...##",
  "###...,,..###",
  "###K..,..####",
  "####..,.B.###",
  "###..,,...###",
  "####.,...####",
  "#####E#######",
] as const;

const CELLS: Readonly<Record<string, TileName>> = {
  "#": "mesa",
  "=": "grey-band",
  "@": "rock-wall",
  ".": "red-earth",
  ",": "red-trail",
  B: "ribs",
  K: "skull",
  S: "skull",
  a: "greyfall",
  f: "fiddleheads",
  g: "grass",
  t: "ferns",
  O: "grass",
  P: "grey-band",
  E: "red-trail",
  N: "path",
};

function find(char: string): { readonly x: number; readonly y: number } {
  const y = LAYOUT.findIndex((row) => row.includes(char));
  const row = LAYOUT[y];
  if (row === undefined) throw new Error(`The Grey Band has no "${char}"`);
  return { x: row.indexOf(char), y };
}

function tiles(): TileName[][] {
  return LAYOUT.map((row) =>
    [...row].map((char): TileName => {
      const tile = CELLS[char];
      if (tile === undefined) throw new Error(`The Grey Band has an unknown cell "${char}"`);
      return tile;
    }),
  );
}

export const GREY_BAND_ID = "grey-band";

/** The way from the Titan Plains to Beringia, up through the rock the giants' last days are in. */
export function greyBand(): ZoneBlueprint {
  const back = find("E");
  const on = find("N");
  const lastSkull = find("S");
  const clay = find("P");
  const fern = find("f");
  return {
    id: GREY_BAND_ID,
    name: "The Grey Band",
    ground: "red-earth",
    tiles: tiles(),
    spawns: [
      { name: "from-titan-plains", x: back.x, y: back.y - 1, facing: "up" },
      { name: "from-coalwater", x: on.x, y: on.y + 1, facing: "down" },
    ],
    warps: [
      {
        ...back,
        width: 1,
        height: 1,
        targetMap: "titan-plains",
        targetSpawn: `from-${GREY_BAND_ID}`,
      },
      { ...on, width: 1, height: 1, targetMap: "coalwater", targetSpawn: `from-${GREY_BAND_ID}` },
    ],
    signs: [
      { ...lastSkull, textKey: "grey-band.skull" },
      { ...clay, textKey: "grey-band.clay" },
      { ...fern, textKey: "grey-band.ferns" },
    ],
    rests: [],
    characters: [
      { character: "bero", ...find("O"), facing: "down", appearsAfter: "the-grey-band" },
    ],
    // Clear of both ways in, so only climbing through it counts.
    areas: [{ name: "Above the Band", x: 2, y: 2, width: 9, height: 8 }],
  };
}

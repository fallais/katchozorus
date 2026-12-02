import { TILESET } from "../../src/presentation/game/sprites/sheetLayouts";
import { INK, PALETTE, WHITE } from "./palette";
import { PixelImage, type Rgba } from "./pixelImage";

export const TILE_SIZE = TILESET.tileSize;
export const TILESET_COLUMNS = TILESET.columns;

interface TileDefinition {
  readonly name: string;
  readonly collides?: true;
  readonly encounter?: true;
  readonly draw: (tile: PixelImage) => void;
}

const box = (tile: PixelImage, x: number, y: number, w: number, h: number, fill: Rgba): void => {
  tile.fillRect(x, y, w, h, INK);
  tile.fillRect(x + 1, y + 1, w - 2, h - 2, fill);
};

/** Fixed pseudo-random speckles so regenerated art is byte-identical. */
const speckle = (tile: PixelImage, color: Rgba, seed: number, count: number): void => {
  let state = seed;
  for (let i = 0; i < count; i += 1) {
    state = (state * 1103515245 + 12345) & 0x7fffffff;
    const x = state % TILE_SIZE;
    state = (state * 1103515245 + 12345) & 0x7fffffff;
    const y = state % TILE_SIZE;
    tile.set(x, y, color);
  }
};

const grass = (tile: PixelImage): void => {
  tile.fillRect(0, 0, TILE_SIZE, TILE_SIZE, PALETTE.grass);
  tile.pattern(0, 0, GRASS_TUFTS, { ".": null, ",": PALETTE.grassDark });
};

const GRASS_TUFTS = [
  "................",
  "..,.............",
  ".,,.......,.....",
  "..........,,....",
  "................",
  "......,.........",
  ".....,,.........",
  "............,...",
  "...........,,...",
  "................",
  "..,.............",
  ".,,......,......",
  ".........,,.....",
  "................",
  "..............,.",
  ".............,,.",
];

const TALL_GRASS = [
  "................",
  ".T...T...T...T..",
  "TtT.TtT.TtT.TtT.",
  "tTt.tTt.tTt.tTt.",
  "................",
  "...T...T...T...T",
  "..TtT.TtT.TtT.Tt",
  "..tTt.tTt.tTt.tT",
  "................",
  ".T...T...T...T..",
  "TtT.TtT.TtT.TtT.",
  "tTt.tTt.tTt.tTt.",
  "................",
  "...T...T...T...T",
  "..TtT.TtT.TtT.Tt",
  "..tTt.tTt.tTt.tT",
];

const TREE = [
  "....kkkkkkkk....",
  "..kkhhhGGGGGkk..",
  ".khhhGGGGGGGGgk.",
  ".khhGGGGGGGGGgk.",
  "khhGGGGGGGGGGggk",
  "khGGGGGGGGGGGggk",
  "kGGGGGGGGGGGgggk",
  "kGGGGGGGGGGggggk",
  "kgGGGGGGGGgggggk",
  ".kgGGGGGGgggggk.",
  ".kggGGGggggggk..",
  "..kkggggggggkk..",
  "....kkkbbkkk....",
  "......kbbk......",
  "......kbbk......",
  ".....,kkkk,.....",
];

const roof = (edge: "left" | "middle" | "right") => (tile: PixelImage) => {
  tile.fillRect(0, 0, TILE_SIZE, TILE_SIZE, PALETTE.roof);
  for (let y = 3; y < TILE_SIZE; y += 4) tile.fillRect(0, y, TILE_SIZE, 1, PALETTE.roofDark);
  tile.fillRect(0, 0, TILE_SIZE, 1, INK);
  tile.fillRect(0, 14, TILE_SIZE, 2, INK);
  if (edge === "left") tile.fillRect(0, 0, 1, TILE_SIZE, INK);
  if (edge === "right") tile.fillRect(TILE_SIZE - 1, 0, 1, TILE_SIZE, INK);
};

const wall = (tile: PixelImage): void => {
  tile.fillRect(0, 0, TILE_SIZE, TILE_SIZE, PALETTE.wall);
  tile.fillRect(0, 7, TILE_SIZE, 1, PALETTE.wallDark);
  tile.fillRect(0, 15, TILE_SIZE, 1, INK);
};

/** Order defines tile indices; append new tiles at the end so existing maps keep working. */
export const TILES = [
  { name: "grass", draw: grass },
  {
    name: "flowers",
    draw: (tile) => {
      grass(tile);
      for (const [x, y, color] of [
        [3, 3, PALETTE.flowerYellow],
        [11, 5, PALETTE.flowerPink],
        [6, 10, PALETTE.flowerPink],
        [13, 12, PALETTE.flowerYellow],
      ] as const) {
        tile.set(x, y - 1, color);
        tile.set(x - 1, y, color);
        tile.set(x + 1, y, color);
        tile.set(x, y + 1, color);
        tile.set(x, y, WHITE);
      }
    },
  },
  {
    name: "tall-grass",
    encounter: true,
    draw: (tile) => {
      tile.fillRect(0, 0, TILE_SIZE, TILE_SIZE, PALETTE.grass);
      tile.pattern(0, 0, TALL_GRASS, { ".": null, T: PALETTE.tall, t: PALETTE.tallDark });
    },
  },
  {
    name: "path",
    draw: (tile) => {
      tile.fillRect(0, 0, TILE_SIZE, TILE_SIZE, PALETTE.path);
      speckle(tile, PALETTE.pathDark, 7, 10);
    },
  },
  {
    name: "tree",
    collides: true,
    draw: (tile) => {
      tile.pattern(0, 0, TREE, {
        ".": PALETTE.grass,
        ",": PALETTE.grassDark,
        k: INK,
        b: PALETTE.trunk,
        g: PALETTE.treeDark,
        G: PALETTE.tree,
        h: PALETTE.treeLight,
      });
    },
  },
  {
    name: "water",
    collides: true,
    draw: (tile) => {
      tile.fillRect(0, 0, TILE_SIZE, TILE_SIZE, PALETTE.water);
      for (const [x, y] of [
        [2, 2],
        [9, 5],
        [4, 9],
        [11, 12],
      ] as const) {
        tile.fillRect(x, y, 3, 1, PALETTE.waterLight);
        tile.set(x + 3, y - 1, PALETTE.waterLight);
      }
    },
  },
  {
    name: "fence",
    collides: true,
    draw: (tile) => {
      grass(tile);
      box(tile, 0, 5, TILE_SIZE, 3, PALETTE.fence);
      box(tile, 0, 10, TILE_SIZE, 3, PALETTE.fence);
      box(tile, 2, 2, 4, 13, PALETTE.fence);
      box(tile, 10, 2, 4, 13, PALETTE.fence);
    },
  },
  {
    name: "sign",
    collides: true,
    draw: (tile) => {
      grass(tile);
      box(tile, 7, 8, 3, 7, PALETTE.trunk);
      box(tile, 2, 2, 13, 8, PALETTE.wood);
      tile.fillRect(4, 4, 9, 1, PALETTE.trunk);
      tile.fillRect(4, 6, 7, 1, PALETTE.trunk);
    },
  },
  { name: "roof-left", collides: true, draw: roof("left") },
  { name: "roof", collides: true, draw: roof("middle") },
  { name: "roof-right", collides: true, draw: roof("right") },
  { name: "wall", collides: true, draw: wall },
  {
    name: "window",
    collides: true,
    draw: (tile) => {
      wall(tile);
      box(tile, 3, 2, 10, 10, PALETTE.glass);
      tile.fillRect(8, 3, 1, 8, PALETTE.wall);
      tile.fillRect(4, 6, 8, 1, PALETTE.wall);
      tile.set(5, 4, WHITE);
    },
  },
  {
    name: "door",
    collides: true,
    draw: (tile) => {
      wall(tile);
      box(tile, 3, 3, 10, 13, PALETTE.wood);
      tile.fillRect(4, 8, 8, 1, PALETTE.trunk);
      tile.set(10, 10, PALETTE.flowerYellow);
    },
  },
] as const satisfies readonly TileDefinition[];

export type TileName = (typeof TILES)[number]["name"];

export function tileIndex(name: TileName): number {
  return TILES.findIndex((tile) => tile.name === name);
}

export function drawTileset(): PixelImage {
  const rows = Math.ceil(TILES.length / TILESET_COLUMNS);
  const image = new PixelImage(TILESET_COLUMNS * TILE_SIZE, rows * TILE_SIZE);
  TILES.forEach((definition, index) => {
    const tile = new PixelImage(TILE_SIZE, TILE_SIZE);
    definition.draw(tile);
    image.blit(
      tile,
      (index % TILESET_COLUMNS) * TILE_SIZE,
      Math.floor(index / TILESET_COLUMNS) * TILE_SIZE,
    );
  });
  return image;
}

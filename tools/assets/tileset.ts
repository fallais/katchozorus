import { TILESET } from "../../src/presentation/game/sprites/sheetLayouts";
import { crop, noise, outline, Painter, shadeVolume, speckle } from "./painter";
import { INK, PALETTE, WHITE } from "./palette";
import { mix, PixelImage, type Rgba } from "./pixelImage";

export const TILE_SIZE = TILESET.tileSize;
export const TILESET_COLUMNS = TILESET.columns;
export const WATER_FRAME_MS = 500;

interface TileDefinition {
  readonly name: string;
  readonly collides?: true;
  readonly encounter?: true;
  /** Frames (tile names, including this one) cycled by Tiled/Phaser tile animation. */
  readonly animation?: readonly string[];
  readonly draw: (tile: PixelImage) => void;
}

const S = TILE_SIZE;

function grass(tile: PixelImage): void {
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const n = noise(x, y, 11);
      tile.set(x, y, n < 0.07 ? PALETTE.grassDark : n > 0.95 ? PALETTE.grassLight : PALETTE.grass);
    }
  }
  for (const [x, y] of [
    [5, 7],
    [20, 4],
    [12, 18],
    [27, 15],
    [3, 26],
    [22, 27],
  ] as const) {
    tile.set(x, y, PALETTE.grassDark);
    tile.set(x + 2, y, PALETTE.grassDark);
    tile.set(x + 1, y + 1, PALETTE.grassDark);
    tile.set(x + 1, y - 1, PALETTE.grassLight);
  }
}

/** Two rows of blade clumps; the front row alone also serves as the overlay over the player's legs. */
function tallGrassBlades(tile: PixelImage, rows: readonly ("back" | "front")[]): void {
  const baselines = { back: 17, front: 31 } as const;
  for (const row of rows) {
    const base = baselines[row];
    const offset = row === "back" ? 0 : 4;
    for (let cx = offset; cx < S + 4; cx += 8) {
      for (const [dx, height, lean] of [
        [-2, 11, -1],
        [0, 14, 0],
        [2, 11, 1],
      ] as const) {
        for (let h = 0; h < height; h += 1) {
          const x = (cx + dx + Math.round((lean * h) / 5) + S) % S;
          const y = base - h;
          const tip = h >= height - 2;
          tile.set(x, y, tip ? PALETTE.tallLight : PALETTE.tall);
          tile.set((x + 1) % S, y, tip ? PALETTE.tall : PALETTE.tallDark);
        }
      }
    }
  }
}

function path(tile: PixelImage): void {
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const n = noise(x, y, 23);
      tile.set(x, y, n < 0.06 ? PALETTE.pathDark : n > 0.94 ? PALETTE.pathLight : PALETTE.path);
    }
  }
  for (const [x, y] of [
    [6, 5],
    [22, 9],
    [13, 21],
    [27, 26],
    [3, 28],
  ] as const) {
    tile.fillRect(x, y, 3, 2, PALETTE.pathDark);
    tile.fillRect(x, y, 2, 1, PALETTE.pathLight);
  }
}

function water(phase: number) {
  return (tile: PixelImage): void => {
    for (let y = 0; y < S; y += 1) {
      tile.fillRect(
        0,
        y,
        S,
        1,
        y % 16 < 8 ? PALETTE.water : mix(PALETTE.water, PALETTE.waterDeep, 0.5),
      );
    }
    for (const [x, y] of [
      [3, 4],
      [18, 9],
      [8, 19],
      [24, 24],
    ] as const) {
      const wx = (x + phase * 2) % S;
      for (let i = 0; i < 6; i += 1) {
        const lift = i === 0 || i === 5 ? 1 : 0;
        tile.set((wx + i) % S, y + lift, PALETTE.waterLight);
      }
      tile.set((wx + 2) % S, y - 1, WHITE);
    }
  };
}

/** Full tree drawn on a two-tile canvas: the canopy row goes overhead, the trunk row stays on the ground. */
function drawTree(): PixelImage {
  const canvas = new PixelImage(S, S * 2);
  const canopy = new PixelImage(S, S * 2);
  const p = new Painter(canopy);
  const clumps: readonly (readonly [number, number, number])[] = [
    [16, 12, 10],
    [8, 22, 9],
    [24, 22, 9],
    [16, 28, 11],
    [9, 35, 8],
    [23, 35, 8],
    [16, 38, 9],
  ];
  for (const [x, y, r] of clumps) p.ellipse([x, y], r, r * 0.9, PALETTE.treeDark);
  for (const [x, y, r] of clumps) p.ellipse([x - 1, y - 1], r - 2, (r - 2) * 0.9, PALETTE.tree);
  for (const [x, y, r] of clumps) p.ellipse([x - 3, y - 3], r * 0.45, r * 0.4, PALETTE.treeLight);
  speckle(canopy, 41, 0.08, 0.25);

  const trunk = new PixelImage(S, S * 2);
  const t = new Painter(trunk);
  t.polygon(
    [
      [12, 40],
      [20, 40],
      [21, 55],
      [24, 58],
      [8, 58],
      [11, 55],
    ],
    PALETTE.trunk,
  );
  t.rect(17, 41, 3, 15, PALETTE.trunkDark);
  t.rect(12, 42, 2, 12, mix(PALETTE.trunk, WHITE, 0.2));
  outline(trunk);

  const shadow = new Painter(canvas);
  shadow.ellipse([17, 57], 13, 4, mix(PALETTE.grass, INK, 0.35));
  canvas.blit(trunk, 0, 0);
  outline(canopy);
  canvas.blit(canopy, 0, 0);
  return canvas;
}

const TREE = drawTree();

function roof(edge: "left" | "middle" | "right") {
  return (tile: PixelImage): void => {
    tile.fillRect(0, 0, S, S, PALETTE.roof);
    for (let band = 0; band < 4; band += 1) {
      const top = band * 8;
      tile.fillRect(0, top, S, 1, PALETTE.roofLight);
      tile.fillRect(0, top + 7, S, 1, PALETTE.roofDark);
      for (let x = band % 2 === 0 ? 3 : 7; x < S; x += 8)
        tile.fillRect(x, top + 1, 1, 6, PALETTE.roofDark);
    }
    tile.fillRect(0, 0, S, 1, INK);
    tile.fillRect(0, S - 3, S, 3, INK);
    tile.fillRect(0, S - 3, S, 1, PALETTE.roofDark);
    if (edge === "left") {
      tile.fillRect(0, 0, 3, S, PALETTE.woodDark);
      tile.fillRect(0, 0, 1, S, INK);
    }
    if (edge === "right") {
      tile.fillRect(S - 3, 0, 3, S, PALETTE.woodDark);
      tile.fillRect(S - 1, 0, 1, S, INK);
    }
  };
}

function wall(tile: PixelImage): void {
  tile.fillRect(0, 0, S, S, PALETTE.wall);
  for (let y = 0; y < 22; y += 1) {
    for (let x = 0; x < S; x += 1) {
      if (noise(x, y, 61) < 0.05) tile.set(x, y, PALETTE.wallDark);
    }
  }
  tile.fillRect(0, 0, S, 2, PALETTE.wallDark);
  for (let x = 0; x < S; x += 1) {
    for (let y = 22; y < S - 1; y += 1) {
      const course = Math.floor((y - 22) / 4);
      const joint = (x + (course % 2) * 5) % 10 === 0 || (y - 22) % 4 === 3;
      tile.set(x, y, joint ? PALETTE.stoneDark : PALETTE.stone);
    }
  }
  tile.fillRect(0, 21, S, 1, PALETTE.stoneDark);
  tile.fillRect(0, S - 1, S, 1, INK);
}

function box(
  tile: PixelImage,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: Rgba,
  light: Rgba,
  dark: Rgba,
): void {
  tile.fillRect(x, y, w, h, INK);
  tile.fillRect(x + 1, y + 1, w - 2, h - 2, fill);
  tile.fillRect(x + 1, y + 1, w - 2, 1, light);
  tile.fillRect(x + 1, y + 1, 1, h - 2, light);
  tile.fillRect(x + 1, y + h - 2, w - 2, 1, dark);
  tile.fillRect(x + w - 2, y + 1, 1, h - 2, dark);
}

function fence(tile: PixelImage): void {
  grass(tile);
  tile.fillRect(0, 26, S, 3, mix(PALETTE.grass, INK, 0.3));
  for (const y of [10, 18]) box(tile, -1, y, S + 2, 5, PALETTE.fence, WHITE, PALETTE.fenceDark);
  for (const x of [4, 21]) {
    box(tile, x, 4, 7, 24, PALETTE.fence, WHITE, PALETTE.fenceDark);
    tile.fillRect(x + 1, 4, 5, 1, INK);
    tile.set(x + 3, 3, INK);
  }
}

function sign(tile: PixelImage): void {
  grass(tile);
  new Painter(tile).ellipse([16, 29], 9, 2.5, mix(PALETTE.grass, INK, 0.35));
  box(tile, 14, 16, 5, 14, PALETTE.wood, PALETTE.woodLight, PALETTE.woodDark);
  box(tile, 3, 4, 26, 15, PALETTE.wood, PALETTE.woodLight, PALETTE.woodDark);
  for (const [x, y, w] of [
    [7, 8, 17],
    [7, 11, 13],
    [7, 14, 15],
  ] as const) {
    tile.fillRect(x, y, w, 1, PALETTE.woodDark);
  }
}

function windowTile(tile: PixelImage): void {
  wall(tile);
  box(tile, 6, 3, 20, 17, PALETTE.wood, PALETTE.woodLight, PALETTE.woodDark);
  tile.fillRect(8, 5, 16, 13, PALETTE.glass);
  for (let i = 0; i < 6; i += 1) tile.set(10 + i, 15 - i, PALETTE.glassLight);
  for (let i = 0; i < 4; i += 1) tile.set(17 + i, 12 - i, PALETTE.glassLight);
  tile.fillRect(15, 5, 2, 13, PALETTE.wood);
  tile.fillRect(8, 11, 16, 1, PALETTE.wood);
  box(tile, 4, 19, 24, 3, PALETTE.wood, PALETTE.woodLight, PALETTE.woodDark);
}

function door(tile: PixelImage): void {
  wall(tile);
  tile.fillRect(6, 3, 20, 29, INK);
  const p = new Painter(tile);
  p.ellipse([16, 9], 9, 6, INK);
  p.ellipse([16, 9.5], 8, 5, PALETTE.wood);
  tile.fillRect(7, 9, 18, 22, PALETTE.wood);
  for (const x of [11, 16, 21]) tile.fillRect(x, 5, 1, 26, PALETTE.woodDark);
  tile.fillRect(7, 9, 1, 22, PALETTE.woodLight);
  tile.fillRect(20, 19, 2, 2, PALETTE.flowerYellow);
  tile.fillRect(4, S - 2, 24, 2, PALETTE.stoneDark);
}

function flowers(tile: PixelImage): void {
  grass(tile);
  for (const [x, y, color] of [
    [6, 6, PALETTE.flowerYellow],
    [22, 9, PALETTE.flowerPink],
    [12, 19, PALETTE.flowerBlue],
    [26, 24, PALETTE.flowerYellow],
    [5, 27, PALETTE.flowerPink],
  ] as const) {
    tile.set(x, y + 2, PALETTE.grassDark);
    tile.set(x, y + 3, PALETTE.grassDark);
    for (const [dx, dy] of [
      [0, -1],
      [-1, 0],
      [1, 0],
      [0, 1],
    ] as const) {
      tile.set(x + dx, y + dy, color);
    }
    tile.set(x - 1, y - 1, mix(color, WHITE, 0.4));
    tile.set(x, y, WHITE);
  }
}

/** Order defines tile indices; append new tiles at the end so existing maps keep working. */
export const TILES = [
  { name: "grass", draw: grass },
  { name: "flowers", draw: flowers },
  {
    name: "tall-grass",
    encounter: true,
    draw: (tile) => {
      tile.fillRect(0, 0, S, S, mix(PALETTE.grass, PALETTE.tallDark, 0.35));
      tallGrassBlades(tile, ["back", "front"]);
    },
  },
  { name: "path", draw: path },
  {
    name: "tree",
    collides: true,
    draw: (tile) => {
      grass(tile);
      const small = new PixelImage(S, S);
      const p = new Painter(small);
      p.ellipse([16, 29], 11, 3, mix(PALETTE.grass, INK, 0.35));
      tile.blit(small, 0, 0);
      const tree = new PixelImage(S, S);
      const t = new Painter(tree);
      t.rect(13, 18, 6, 10, PALETTE.trunk);
      for (const [x, y, r] of [
        [16, 10, 9],
        [9, 15, 6],
        [23, 15, 6],
      ] as const) {
        t.ellipse([x, y], r, r * 0.9, PALETTE.tree);
      }
      shadeVolume(tree, { highlightDepth: 2, shadowDepth: 3 });
      outline(tree);
      tile.blit(tree, 0, 0);
    },
  },
  { name: "water", collides: true, animation: ["water", "water-2", "water-3"], draw: water(0) },
  { name: "fence", collides: true, draw: fence },
  { name: "sign", collides: true, draw: sign },
  { name: "roof-left", collides: true, draw: roof("left") },
  { name: "roof", collides: true, draw: roof("middle") },
  { name: "roof-right", collides: true, draw: roof("right") },
  { name: "wall", collides: true, draw: wall },
  { name: "window", collides: true, draw: windowTile },
  { name: "door", collides: true, draw: door },
  { name: "tree-top", draw: (tile) => tile.blit(crop(TREE, 0, 0, S, S), 0, 0) },
  {
    name: "tree-base",
    collides: true,
    draw: (tile) => {
      grass(tile);
      tile.blit(crop(TREE, 0, S, S, S), 0, 0);
    },
  },
  { name: "water-2", collides: true, draw: water(1) },
  { name: "water-3", collides: true, draw: water(2) },
  { name: "tall-grass-front", draw: (tile) => tallGrassBlades(tile, ["front"]) },
] as const satisfies readonly TileDefinition[];

export type TileName = (typeof TILES)[number]["name"];

export function tileIndex(name: string): number {
  const index = TILES.findIndex((tile) => tile.name === name);
  if (index === -1) throw new Error(`Unknown tile: ${name}`);
  return index;
}

export function drawTileset(): PixelImage {
  if (tileIndex("tall-grass-front") !== TILESET.frames.tallGrassFront) {
    throw new Error("TILESET.frames.tallGrassFront is out of sync with the tile order");
  }
  const rows = Math.ceil(TILES.length / TILESET_COLUMNS);
  const image = new PixelImage(TILESET_COLUMNS * S, rows * S);
  TILES.forEach((definition, index) => {
    const tile = new PixelImage(S, S);
    definition.draw(tile);
    image.blit(tile, (index % TILESET_COLUMNS) * S, Math.floor(index / TILESET_COLUMNS) * S);
  });
  return image;
}

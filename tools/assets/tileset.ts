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

function speckledGround(tile: PixelImage, seed: number, base: Rgba, dark: Rgba, light: Rgba): void {
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const n = noise(x, y, seed);
      tile.set(x, y, n < 0.07 ? dark : n > 0.95 ? light : base);
    }
  }
}

/** Short shallow arcs, two pixels lower at the ends, used for sand ripples and water wavelets. */
function arcs(
  tile: PixelImage,
  starts: readonly (readonly [number, number])[],
  length: number,
  color: Rgba,
): void {
  for (const [x, y] of starts) {
    for (let i = 0; i < length; i += 1) {
      const lift = i === 0 || i === length - 1 ? 1 : 0;
      tile.set((x + i) % S, y + lift, color);
    }
  }
}

interface Cells {
  /** Index of the nearest seed point. */
  readonly nearest: number;
  readonly offsetX: number;
  readonly offsetY: number;
  /** Distance to the second-nearest seed minus distance to the nearest: small near cell edges. */
  readonly edge: number;
}

/** Shortest offset between two coordinates on a tile that wraps around at its edges. */
const wrapOffset = (d: number): number => (Math.abs(d) > S / 2 ? d - Math.sign(d) * S : d);

/** Voronoi cells that wrap around the tile edges, so stones tile seamlessly. */
function cellsAt(x: number, y: number, seeds: readonly (readonly [number, number])[]): Cells {
  let best = { nearest: 0, offsetX: 0, offsetY: 0, distance: Infinity };
  let second = Infinity;
  seeds.forEach(([sx, sy], index) => {
    const offsetX = wrapOffset(x + 0.5 - sx);
    const offsetY = wrapOffset(y + 0.5 - sy);
    const distance = Math.hypot(offsetX, offsetY);
    if (distance < best.distance) {
      second = best.distance;
      best = { nearest: index, offsetX, offsetY, distance };
    } else if (distance < second) {
      second = distance;
    }
  });
  return { ...best, edge: second - best.distance };
}

function sand(tile: PixelImage): void {
  speckledGround(tile, 71, PALETTE.sand, PALETTE.sandDark, PALETTE.sandLight);
  arcs(
    tile,
    [
      [3, 7],
      [18, 4],
      [9, 19],
      [22, 25],
    ],
    7,
    PALETTE.sandDark,
  );
  tile.fillRect(25, 12, 3, 2, PALETTE.shell);
  tile.set(25, 12, PALETTE.sandLight);
  tile.set(5, 27, PALETTE.sandLight);
  tile.set(6, 27, PALETTE.sandDark);
}

function shallows(tile: PixelImage): void {
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const n = noise(x, y, 97);
      tile.set(
        x,
        y,
        n < 0.06
          ? mix(PALETTE.shallows, PALETTE.sand, 0.45)
          : n > 0.97
            ? PALETTE.shallowsDark
            : PALETTE.shallows,
      );
    }
  }
  arcs(
    tile,
    [
      [4, 5],
      [19, 11],
      [7, 22],
      [23, 27],
    ],
    5,
    PALETTE.shallowsLight,
  );
}

/** Water around the actor's shins, with a ring of ripples where it meets the legs. */
function shallowsFront(tile: PixelImage): void {
  const water = new PixelImage(S, S);
  shallows(water);
  const ring = new Painter(water);
  ring.ellipse([16, 23], 11, 3, PALETTE.shallowsLight);
  ring.ellipse([16, 23.5], 9, 2, PALETTE.shallows);
  tile.blit(crop(water, 0, 20, S, S - 20), 0, 20);
}

function mud(tile: PixelImage): void {
  speckledGround(tile, 83, PALETTE.mud, PALETTE.mudDark, PALETTE.mudLight);
  const p = new Painter(tile);
  for (const [x, y, r] of [
    [9, 9, 5],
    [23, 22, 4],
  ] as const) {
    p.ellipse([x, y], r, r / 2, PALETTE.mudDark);
    tile.fillRect(x - 2, y - 1, 2, 1, PALETTE.shallowsLight);
  }
}

/** Dense upright reed stalks, some topped with a cattail; same row scheme as tall grass. */
function reedStalks(tile: PixelImage, rows: readonly ("back" | "front")[]): void {
  const baselines = { back: 17, front: 31 } as const;
  const heights = [13, 16, 14, 15] as const;
  for (const row of rows) {
    const base = baselines[row];
    const offset = row === "back" ? 1 : 3;
    for (let cx = offset, n = 0; cx < S; cx += 4, n += 1) {
      const height = heights[n % heights.length] ?? heights[0];
      const top = base - height;
      tile.fillRect(cx, top, 1, height, PALETTE.reed);
      tile.fillRect(cx + 1, top + 2, 1, height - 2, PALETTE.reedDark);
      tile.set(cx, top, PALETTE.reedLight);
      tile.set(cx, top + 1, PALETTE.reedLight);
      if (n % 3 === 1) {
        tile.fillRect(cx, top + 2, 2, 4, PALETTE.cattail);
        tile.set(cx, top + 2, mix(PALETTE.cattail, WHITE, 0.3));
      }
    }
  }
}

function fernClump(image: PixelImage, x: number, y: number): void {
  const p = new Painter(image);
  for (const [dx, dy] of [
    [-10, -5],
    [-6, -11],
    [0, -13],
    [6, -11],
    [10, -5],
  ] as const) {
    p.line([x, y], [x + dx, y + dy], 1.2, PALETTE.fern);
    const length = Math.hypot(dx, dy);
    const [nx, ny] = [-dy / length, dx / length];
    for (let t = 0.25; t < 0.95; t += 0.18) {
      const reach = 3 * (1 - t) + 1;
      const [px, py] = [x + dx * t, y + dy * t];
      p.line([px, py], [px + nx * reach, py + ny * reach - 1], 1, PALETTE.fernLight);
      p.line([px, py], [px - nx * reach, py - ny * reach - 1], 1, PALETTE.fern);
    }
  }
}

function ferns(tile: PixelImage): void {
  grass(tile);
  const clumps = [
    [9, 27],
    [23, 15],
  ] as const;
  const shadow = new Painter(tile);
  for (const [x, y] of clumps) shadow.ellipse([x, y], 9, 2.5, mix(PALETTE.grass, INK, 0.3));
  const fronds = new PixelImage(S, S);
  for (const [x, y] of clumps) fernClump(fronds, x, y);
  outline(fronds, PALETTE.treeDark);
  tile.blit(fronds, 0, 0);
}

function ash(tile: PixelImage): void {
  speckledGround(tile, 101, PALETTE.ash, PALETTE.ashDark, PALETTE.ashLight);
  for (const [x, y] of [
    [7, 6],
    [24, 18],
    [13, 27],
  ] as const) {
    tile.set(x, y, PALETTE.ember);
  }
  new Painter(tile).line([4, 15], [12, 18], 1, PALETTE.ashDark);
  tile.set(13, 19, PALETTE.ashDark);
}

function cinder(tile: PixelImage): void {
  speckledGround(tile, 109, PALETTE.cinder, PALETTE.cinderDark, PALETTE.cinderLight);
  for (const [x, y] of [
    [5, 4],
    [21, 8],
    [12, 20],
    [26, 25],
    [3, 27],
  ] as const) {
    tile.fillRect(x, y, 3, 2, PALETTE.cinderDark);
    tile.fillRect(x, y, 2, 1, PALETTE.cinderLight);
  }
}

/** Dry, thorny bushes; same row scheme as tall grass. Drawn wrapped so the tile repeats seamlessly. */
function scrubClumps(tile: PixelImage, rows: readonly ("back" | "front")[]): void {
  const baselines = { back: 17, front: 31 } as const;
  const shrub = new PixelImage(S, S);
  const p = new Painter(shrub);
  for (const row of rows) {
    const base = baselines[row];
    const offset = row === "back" ? 8 : 0;
    for (let cx = offset - S; cx <= S; cx += 16) {
      p.ellipse([cx, base - 5], 7, 5, PALETTE.scrub);
      p.line([cx - 4, base - 7], [cx - 8, base - 12], 1, PALETTE.scrubDark);
      p.line([cx + 1, base - 9], [cx + 2, base - 14], 1, PALETTE.scrubDark);
      p.line([cx + 4, base - 7], [cx + 8, base - 11], 1, PALETTE.scrubDark);
    }
  }
  speckle(shrub, 137, 0.15, 0.3);
  shadeVolume(shrub, { highlightDepth: 2, shadowDepth: 2 });
  outline(shrub);
  tile.blit(shrub, 0, 0);
}

/** Solid crust islands drifting on the melt, as `[x, y, radius]`. */
const LAVA_CRUST: readonly (readonly [number, number, number])[] = [
  [7, 8, 5],
  [23, 21, 6],
  [27, 4, 3],
  [10, 26, 3],
];

function lava(tile: PixelImage): void {
  const turn = (value: number) => (2 * Math.PI * value) / S;
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const crust = Math.min(
        ...LAVA_CRUST.map(
          ([cx, cy, r]) =>
            Math.hypot(wrapOffset(x + 0.5 - cx), wrapOffset(y + 0.5 - cy)) -
            r -
            noise(x, y, 131) * 1.5,
        ),
      );
      const flow = Math.sin(turn(x + 2 * y) + 1.6 * Math.sin(turn(y)));
      const color =
        crust < -1
          ? noise(x, y, 139) < 0.15
            ? mix(PALETTE.lavaCrust, INK, 0.3)
            : PALETTE.lavaCrust
          : crust < 0.5
            ? mix(PALETTE.lavaCrust, PALETTE.lava, 0.5)
            : flow > 0.75
              ? PALETTE.lavaLight
              : flow < -0.6
                ? mix(PALETTE.lava, PALETTE.lavaCrust, 0.25)
                : PALETTE.lava;
      tile.set(x, y, color);
    }
  }
}

const ROCK_STONES: readonly (readonly [number, number])[] = [
  [5, 5],
  [19, 3],
  [28, 14],
  [12, 16],
  [4, 26],
  [20, 26],
];

function rockWall(tile: PixelImage): void {
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const { nearest, offsetX, offsetY, edge } = cellsAt(x, y, ROCK_STONES);
      const face = nearest % 3 === 0 ? mix(PALETTE.rock, PALETTE.rockDark, 0.3) : PALETTE.rock;
      const litSide = offsetX + offsetY < 0;
      const color =
        edge < 1.2
          ? mix(PALETTE.rockDark, INK, 0.5)
          : edge < 2.6
            ? litSide
              ? PALETTE.rockLight
              : PALETTE.rockDark
            : noise(x, y, 113) < 0.08
              ? PALETTE.rockDark
              : face;
      tile.set(x, y, color);
    }
  }
}

function boulder(drawGround: (tile: PixelImage) => void, groundColor: Rgba) {
  return (tile: PixelImage): void => {
    drawGround(tile);
    new Painter(tile).ellipse([17, 27], 13, 4, mix(groundColor, INK, 0.35));
    const rock = new PixelImage(S, S);
    new Painter(rock).polygon(
      [
        [5, 27],
        [3, 19],
        [7, 10],
        [15, 5],
        [24, 7],
        [29, 15],
        [29, 24],
        [25, 28],
      ],
      PALETTE.rock,
    );
    speckle(rock, 127, 0.1, 0.2);
    shadeVolume(rock, { highlightDepth: 3, shadowDepth: 4 });
    new Painter(rock).line([18, 11], [21, 18], 1, PALETTE.rockDark);
    rock.set(22, 19, PALETTE.rockDark);
    outline(rock);
    tile.blit(rock, 0, 0);
  };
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
  { name: "sand", draw: sand },
  { name: "shallows", encounter: true, draw: shallows },
  { name: "shallows-front", draw: shallowsFront },
  { name: "mud", draw: mud },
  {
    name: "reeds",
    encounter: true,
    draw: (tile) => {
      for (let y = 0; y < S; y += 1) {
        const murk = mix(PALETTE.waterDeep, PALETTE.reedDark, 0.55);
        tile.fillRect(0, y, S, 1, y % 8 < 4 ? murk : mix(murk, PALETTE.mud, 0.25));
      }
      reedStalks(tile, ["back", "front"]);
    },
  },
  { name: "reeds-front", draw: (tile) => reedStalks(tile, ["front"]) },
  { name: "ferns", draw: ferns },
  { name: "ash", draw: ash },
  {
    name: "ash-scrub",
    encounter: true,
    draw: (tile) => {
      ash(tile);
      scrubClumps(tile, ["back", "front"]);
    },
  },
  { name: "ash-scrub-front", draw: (tile) => scrubClumps(tile, ["front"]) },
  { name: "lava", collides: true, draw: lava },
  { name: "rock-wall", collides: true, draw: rockWall },
  { name: "boulder", collides: true, draw: boulder(grass, PALETTE.grass) },
  { name: "ash-boulder", collides: true, draw: boulder(ash, PALETTE.ash) },
  { name: "sand-boulder", collides: true, draw: boulder(sand, PALETTE.sand) },
  { name: "cinder", draw: cinder },
] as const satisfies readonly TileDefinition[];

export type TileName = (typeof TILES)[number]["name"];

export function tileIndex(name: string): number {
  const index = TILES.findIndex((tile) => tile.name === name);
  if (index === -1) throw new Error(`Unknown tile: ${name}`);
  return index;
}

export function drawTileset(): PixelImage {
  for (const [name, index] of Object.entries(TILESET.frames)) {
    if (tileIndex(name) !== index) {
      throw new Error(`TILESET.frames["${name}"] is out of sync with the tile order`);
    }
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

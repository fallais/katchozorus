import { crop, noise, outline, Painter, speckle, type Point } from "../painter";
import { INK, PALETTE, WHITE } from "../palette";
import { hex, mix, PixelImage, type Rgba } from "../pixelImage";
import { S, twoTiles, type Draw } from "./common";
import { ashenNeedles, clay, grass, needles, redEarth, sand, snow } from "./ground";

const H = S * 2;

function groundShadow(canvas: PixelImage, ground: Rgba, rx: number): void {
  new Painter(canvas).ellipse([17, H - 6], rx, 4, mix(ground, INK, 0.35));
}

/** Broad, layered jungle crown with hanging vines over a buttressed trunk. */
export const JUNGLE_TREE = twoTiles(grass, (canvas) => {
  groundShadow(canvas, PALETTE.grass, 14);
  const trunk = new PixelImage(S, H);
  new Painter(trunk).polygon(
    [
      [12, 38],
      [20, 38],
      [21, 54],
      [27, 59],
      [19, 58],
      [16, 60],
      [13, 58],
      [5, 59],
      [11, 54],
    ],
    PALETTE.trunk,
  );
  new Painter(trunk).rect(17, 40, 3, 15, PALETTE.trunkDark);
  new Painter(trunk).rect(12, 41, 2, 12, mix(PALETTE.trunk, WHITE, 0.2));
  outline(trunk);
  canvas.blit(trunk, 0, 0);

  const crown = new PixelImage(S, H);
  const p = new Painter(crown);
  const clumps: readonly (readonly [number, number, number])[] = [
    [16, 11, 10],
    [7, 20, 8],
    [25, 19, 8],
    [16, 25, 12],
    [6, 32, 7],
    [26, 32, 7],
    [16, 36, 9],
  ];
  for (const [x, y, r] of clumps) p.ellipse([x, y], r, r * 0.85, PALETTE.treeDark);
  for (const [x, y, r] of clumps) p.ellipse([x - 1, y - 1], r - 2, (r - 2) * 0.85, PALETTE.tree);
  for (const [x, y, r] of clumps) p.ellipse([x - 3, y - 3], r * 0.45, r * 0.35, PALETTE.treeLight);
  speckle(crown, 41, 0.1, 0.3);
  for (const [x, top, length] of [
    [5, 36, 8],
    [11, 40, 6],
    [24, 37, 9],
    [28, 34, 5],
  ] as const) {
    crown.fillRect(x, top, 1, length, PALETTE.vine);
    crown.set(x - 1, top + length - 2, PALETTE.treeLight);
    crown.set(x + 1, top + Math.floor(length / 2), PALETTE.treeLight);
  }
  outline(crown);
  canvas.blit(crown, 0, 0);
});

/** Long arching fronds from one crown point, drooping at the tips. */
function frondCrown(
  image: PixelImage,
  crown: Point,
  tips: readonly Point[],
  colors: { readonly frond: Rgba; readonly dark: Rgba; readonly light: Rgba },
): void {
  const p = new Painter(image);
  for (const [tx, ty] of tips) {
    const [cx, cy] = crown;
    const mid: Point = [(cx + tx) / 2, Math.min(cy, ty) - 4];
    for (const [from, to] of [
      [crown, mid],
      [mid, [tx, ty] as Point],
    ] as const) {
      p.line(from, to, 3, colors.frond);
      const steps = 4;
      for (let i = 1; i <= steps; i += 1) {
        const t = i / (steps + 1);
        const px = from[0] + (to[0] - from[0]) * t;
        const py = from[1] + (to[1] - from[1]) * t;
        p.line([px, py], [px - 1, py + 3], 1, colors.dark);
        p.line([px, py], [px + 1, py + 3], 1, colors.light);
      }
    }
  }
}

/** A coastal palm leaning slightly, with a ringed trunk. */
export const PALM = twoTiles(sand, (canvas) => {
  groundShadow(canvas, PALETTE.sand, 9);
  const tree = new PixelImage(S, H);
  const p = new Painter(tree);
  p.polygon(
    [
      [13, 60],
      [19, 60],
      [20, 40],
      [21, 20],
      [17, 20],
      [15, 40],
    ],
    PALETTE.palmTrunk,
  );
  for (let y = 24; y < 60; y += 4) p.line([14, y], [20, y - 1], 1, PALETTE.palmTrunkDark);
  frondCrown(
    tree,
    [19, 18],
    [
      [2, 28],
      [5, 10],
      [16, 3],
      [28, 8],
      [31, 26],
      [24, 32],
      [10, 33],
    ],
    { frond: PALETTE.palm, dark: PALETTE.palmDark, light: PALETTE.fernLight },
  );
  outline(tree);
  canvas.blit(tree, 0, 0);
});

/** A tree fern: a thin fibrous trunk under a parasol of long fronds. */
export const TREE_FERN = twoTiles(grass, (canvas) => {
  groundShadow(canvas, PALETTE.grass, 10);
  const plant = new PixelImage(S, H);
  const p = new Painter(plant);
  p.rect(14, 22, 5, 38, PALETTE.trunkDark);
  for (let y = 24; y < 60; y += 3) {
    plant.set(14 + ((y / 3) % 2) * 3, y, PALETTE.trunk);
    plant.set(15 + ((y / 3) % 2), y + 1, PALETTE.cattail);
  }
  frondCrown(
    plant,
    [16, 20],
    [
      [1, 30],
      [3, 12],
      [12, 4],
      [22, 4],
      [30, 12],
      [31, 30],
      [16, 34],
    ],
    { frond: PALETTE.fern, dark: PALETTE.fernDark, light: PALETTE.fernLight },
  );
  outline(plant);
  canvas.blit(plant, 0, 0);
});

/** A tall conifer of the monkey-puzzle kind: tiers of spiky branches around a straight trunk. */
export const CONIFER = twoTiles(grass, (canvas) => {
  groundShadow(canvas, PALETTE.grass, 11);
  const tree = new PixelImage(S, H);
  const p = new Painter(tree);
  p.rect(14, 30, 4, 30, PALETTE.trunk);
  p.rect(16, 30, 2, 30, PALETTE.trunkDark);
  const tiers = [
    [4, 5],
    [12, 8],
    [20, 11],
    [29, 13],
    [38, 14],
    [46, 12],
  ] as const;
  for (const [y, rx] of tiers) p.ellipse([16, y + 1], rx, 4, PALETTE.coniferDark);
  for (const [y, rx] of tiers) p.ellipse([15, y], rx - 1, 3, PALETTE.conifer);
  for (const [y, rx] of tiers) {
    p.line([16 - rx * 0.8, y - 1], [16 - rx * 0.2, y - 2], 1, PALETTE.coniferLight);
    tree.set(Math.round(16 - rx), y + 2, PALETTE.coniferDark);
    tree.set(Math.round(16 + rx), y + 2, PALETTE.coniferDark);
  }
  outline(tree);
  canvas.blit(tree, 0, 0);
});

/**
 * A highland pine: drooping, flat-tiered boughs that thin out towards a pointed tip. With `dust`,
 * each tier carries a ridge of fallen ash or snow along its top.
 */
function pine(canvas: PixelImage, dust?: Rgba, ground: Rgba = PALETTE.needles): void {
  groundShadow(canvas, ground, 12);
  const tree = new PixelImage(S, H);
  const p = new Painter(tree);
  p.rect(14, 40, 4, 20, PALETTE.trunk);
  p.rect(16, 40, 2, 20, PALETTE.trunkDark);
  const tiers = [
    [4, 3],
    [10, 7],
    [17, 10],
    [25, 13],
    [33, 15],
    [41, 14],
  ] as const;
  for (const [y, rx] of tiers) {
    p.polygon(
      [
        [16 - rx, y + 4],
        [16, y - 3],
        [16 + rx, y + 4],
        [16, y + 2],
      ],
      PALETTE.pineDark,
    );
  }
  for (const [y, rx] of tiers) {
    p.polygon(
      [
        [17 - rx, y + 2],
        [16, y - 3],
        [15 + rx, y + 2],
        [16, y + 1],
      ],
      PALETTE.pine,
    );
    p.line([16 - rx * 0.8, y + 1], [16, y - 2], 1, dust ?? PALETTE.pineLight);
    if (dust) p.line([16, y - 2], [16 + rx * 0.7, y + 1], 1, mix(dust, PALETTE.pine, 0.35));
  }
  outline(tree);
  canvas.blit(tree, 0, 0);
}

export const PINE = twoTiles(needles, (canvas) => pine(canvas));

/** A pine in an ashfall, standing on dusted needles. */
export const ASHEN_PINE = twoTiles(ashenNeedles, (canvas) => pine(canvas, PALETTE.greyfallLight));

/** A pine out on the snow, each bough carrying a load of it. */
export const SNOW_PINE = twoTiles(snow, (canvas) =>
  pine(canvas, PALETTE.snowLight, PALETTE.snowDark),
);

/** A tree the drought killed: a bleached trunk and bare, crooked branches. */
export const DEAD_TREE = twoTiles(clay, (canvas) => {
  groundShadow(canvas, PALETTE.clay, 8);
  const tree = new PixelImage(S, H);
  const p = new Painter(tree);
  const branch = (from: Point, to: Point, width: number): void => {
    p.line(from, to, width, PALETTE.deadwood);
  };
  p.polygon(
    [
      [12, 60],
      [14, 30],
      [18, 30],
      [21, 60],
    ],
    PALETTE.deadwood,
  );
  p.rect(17, 32, 2, 27, PALETTE.deadwoodDark);
  branch([15, 34], [6, 22], 3);
  branch([6, 22], [3, 12], 2);
  branch([6, 22], [10, 15], 1.5);
  branch([17, 30], [15, 14], 3);
  branch([15, 14], [11, 5], 2);
  branch([15, 14], [19, 4], 1.5);
  branch([17, 38], [26, 26], 2.5);
  branch([26, 26], [29, 16], 1.5);
  branch([26, 26], [30, 25], 1);
  for (const [x, y] of [
    [14, 44],
    [15, 52],
    [7, 21],
    [16, 20],
  ] as const) {
    tree.set(x, y, PALETTE.deadwoodLight);
  }
  outline(tree);
  canvas.blit(tree, 0, 0);
});

/** Tiles across and down covered by the great monkey-puzzle tree; only its bottom row stands on the ground. */
export const GREAT_TREE_SIZE = { columns: 5, rows: 6 } as const;

const BARK = mix(PALETTE.trunk, hex("#8a8274"), 0.45);
const BARK_DARK = mix(PALETTE.trunkDark, hex("#4a4640"), 0.4);

/**
 * An ancient monkey-puzzle: a tall, straight trunk ringed with old branch scars, and whorls of
 * rope-like branches spread into a flat umbrella crown. Returns one drawing per tile, by row then
 * column; the bottom row draws grass under the roots.
 */
export function greatTree(): readonly (readonly Draw[])[] {
  const { columns, rows } = GREAT_TREE_SIZE;
  const width = columns * S;
  const height = rows * S;
  const middle = width / 2;
  const canvas = new PixelImage(width, height);
  new Painter(canvas).ellipse([middle, height - 9], 62, 7, mix(PALETTE.grass, INK, 0.35));

  const trunk = new PixelImage(width, height);
  const t = new Painter(trunk);
  t.polygon(
    [
      [middle - 22, height - 3],
      [middle - 13, height - 10],
      [middle - 9, height - 34],
      [middle - 4, 12],
      [middle + 4, 12],
      [middle + 9, height - 34],
      [middle + 13, height - 10],
      [middle + 22, height - 3],
      [middle + 10, height - 5],
      [middle + 4, height - 1],
      [middle - 4, height - 4],
      [middle - 11, height - 1],
    ],
    BARK,
  );
  t.polygon(
    [
      [middle + 1, 12],
      [middle + 4, 12],
      [middle + 9, height - 34],
      [middle + 13, height - 10],
      [middle + 4, height - 6],
    ],
    BARK_DARK,
  );
  t.rect(middle - 6, 104, 2, height - 140, mix(BARK, WHITE, 0.25));
  for (let y = 108; y < height - 20; y += 7) {
    const half = 6 + ((y - 12) / (height - 46)) * 3;
    t.line([middle - half + 1, y], [middle + half - 1, y + 1], 1, BARK_DARK);
  }
  outline(trunk);
  canvas.blit(trunk, 0, 0);

  // Whorls of branches, widest low down, each a flat layer of rope-like foliage with drooping tips.
  const tiers = [
    [94, 64, 6],
    [74, 72, 7],
    [54, 66, 7],
    [36, 52, 7],
    [20, 36, 6],
    [8, 16, 5],
  ] as const;
  const crown = new PixelImage(width, height);
  const c = new Painter(crown);
  for (const [y, rx] of tiers) {
    for (const side of [-1, 1]) {
      c.line([middle, y + 4], [middle + side * rx * 0.9, y + 1], 2, BARK_DARK);
    }
  }
  for (const [y, rx, ry] of tiers) {
    c.ellipse([middle + 1, y + 2], rx, ry, PALETTE.coniferDark);
    for (const side of [-1, 1]) {
      c.ellipse([middle + side * (rx - 5), y + ry - 1], 6, 4, PALETTE.coniferDark);
      c.ellipse([middle + side * (rx - 6), y + ry - 2], 4, 2.5, PALETTE.conifer);
    }
    c.ellipse([middle, y], rx - 2, ry - 2, PALETTE.conifer);
    for (let x = middle - rx + 6; x < middle + rx - 8; x += 5) {
      const lift = Math.abs(x - middle) / rx;
      const top = y - (ry - 2) * (1 - lift * lift) * 0.8;
      c.line([x, top], [x + 3, top + 2], 1, PALETTE.coniferLight);
    }
  }
  speckle(crown, 73, 0.08, 0.25);
  outline(crown);
  canvas.blit(crown, 0, 0);

  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: columns }, (_, column): Draw => {
      const piece = crop(canvas, column * S, row * S, S, S);
      if (row < rows - 1) return (tile) => tile.blit(piece, 0, 0);
      return (tile) => {
        grass(tile);
        tile.blit(piece, 0, 0);
      };
    }),
  );
}

export const BLOOM_TREE_SIZE = { columns: 5, rows: 5 } as const;

const BLOOM_BARK = hex("#948e86");
const BLOOM_BARK_DARK = hex("#625c56");
const PETAL = hex("#f8eef2");
const PETAL_SHADE = hex("#e2b4c8");
const PETAL_HEART = hex("#c76a92");

/**
 * The first tree to flower, spread over Firstbloom: smooth grey limbs under a broad crown of glossy
 * leaves, dotted with big cupped blooms like a magnolia's, the oldest kind of flower there is.
 */
export function bloomTree(): readonly (readonly Draw[])[] {
  const { columns, rows } = BLOOM_TREE_SIZE;
  const width = columns * S;
  const height = rows * S;
  const middle = width / 2;
  const canvas = new PixelImage(width, height);
  new Painter(canvas).ellipse([middle, height - 9], 58, 7, mix(PALETTE.grass, INK, 0.35));

  const limbs = new PixelImage(width, height);
  const l = new Painter(limbs);
  l.line([middle, height - 2], [middle, height - 58], 12, BLOOM_BARK);
  l.line([middle - 9, height - 2], [middle - 3, height - 14], 4, BLOOM_BARK);
  l.line([middle + 9, height - 2], [middle + 3, height - 14], 4, BLOOM_BARK);
  l.line([middle, height - 54], [middle - 34, 62], 7, BLOOM_BARK);
  l.line([middle, height - 56], [middle + 32, 58], 7, BLOOM_BARK);
  l.line([middle, height - 58], [middle + 2, 44], 6, BLOOM_BARK);
  l.line([middle + 4, height - 6], [middle + 4, height - 56], 3, BLOOM_BARK_DARK);
  outline(limbs);
  canvas.blit(limbs, 0, 0);

  const clusters = [
    [middle, 58, 52, 26],
    [middle - 42, 74, 26, 18],
    [middle + 40, 72, 28, 18],
    [middle - 24, 38, 30, 20],
    [middle + 22, 36, 30, 20],
    [middle, 24, 26, 16],
  ] as const;
  const crown = new PixelImage(width, height);
  const c = new Painter(crown);
  for (const [x, y, rx, ry] of clusters) c.ellipse([x + 2, y + 3], rx, ry, PALETTE.treeDark);
  for (const [x, y, rx, ry] of clusters) c.ellipse([x, y], rx - 2, ry - 2, PALETTE.tree);
  for (const [x, y, rx, ry] of clusters) {
    c.ellipse([x - rx * 0.3, y - ry * 0.35], rx * 0.45, ry * 0.35, PALETTE.treeLight);
  }
  speckle(crown, 79, 0.1, 0.22);
  const inCrown = (x: number, y: number): boolean =>
    clusters.some(([cx, cy, rx, ry]) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 0.8);
  for (let y = 12; y < 96; y += 7) {
    for (let x = 16; x < width - 16; x += 9) {
      const at: Point = [
        x + Math.round(noise(x, y, 401) * 6) - 3,
        y + Math.round(noise(x, y, 409) * 4),
      ];
      if (!inCrown(...at) || noise(x, y, 419) < 0.45) continue;
      c.ellipse([at[0], at[1] + 1], 3.5, 2.5, PETAL_SHADE);
      c.ellipse([at[0], at[1]], 3, 2, PETAL);
      c.rect(at[0], at[1], 1, 1, PETAL_HEART);
    }
  }
  outline(crown);
  canvas.blit(crown, 0, 0);

  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: columns }, (_, column): Draw => {
      const piece = crop(canvas, column * S, row * S, S, S);
      if (row < rows - 1) return (tile) => tile.blit(piece, 0, 0);
      return (tile) => {
        grass(tile);
        tile.blit(piece, 0, 0);
      };
    }),
  );
}

/** The first tree: a straight woody trunk under tiers of flat branches leaved like ferns. */
export const FIRST_TREE = twoTiles(redEarth, (canvas) => {
  groundShadow(canvas, PALETTE.redEarth, 10);
  const tree = new PixelImage(S, H);
  const p = new Painter(tree);
  p.polygon(
    [
      [11, 60],
      [21, 60],
      [18, 12],
      [15, 12],
    ],
    PALETTE.trunk,
  );
  p.rect(17, 24, 2, 34, PALETTE.trunkDark);
  const colors = {
    frond: PALETTE.horsetail,
    dark: PALETTE.horsetailDark,
    light: PALETTE.reedLight,
  };
  for (const [y, reach] of [
    [38, 13],
    [27, 14],
    [17, 11],
    [9, 7],
  ] as const) {
    frondCrown(
      tree,
      [16, y],
      [
        [16 - reach, y + 6],
        [16 + reach, y + 6],
      ],
      colors,
    );
  }
  outline(tree);
  canvas.blit(tree, 0, 0);
});

const SCALE_BARK = hex("#7c7a5c");
const SCALE_BARK_DARK = hex("#4e4c38");
const SCALE_BARK_LIGHT = hex("#a09c76");

/** The diamond scars old leaves leave behind, cut into whatever bark is already drawn. */
function leafScars(image: PixelImage): void {
  for (let y = 0; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      if (!image.get(x, y)) continue;
      const rising = (x + y) % 6 === 0;
      const falling = (((x - y) % 6) + 6) % 6 === 0;
      if (rising || falling) image.set(x, y, SCALE_BARK_DARK);
      else if ((x + y) % 6 === 3 && (((x - y) % 6) + 6) % 6 === 3) {
        image.set(x, y, SCALE_BARK_LIGHT);
      }
    }
  }
}

/** A scale tree: one bare trunk patterned like a lizard, forking only at the top into grassy tufts. */
export const SCALE_TREE = twoTiles(needles, (canvas) => {
  groundShadow(canvas, PALETTE.needles, 11);
  const trunk = new PixelImage(S, H);
  const t = new Painter(trunk);
  t.polygon(
    [
      [8, 60],
      [24, 60],
      [20, 50],
      [19, 18],
      [13, 18],
      [12, 50],
    ],
    SCALE_BARK,
  );
  leafScars(trunk);
  t.line([15, 20], [8, 12], 3, SCALE_BARK);
  t.line([17, 20], [24, 11], 3, SCALE_BARK);
  outline(trunk);
  canvas.blit(trunk, 0, 0);

  const crown = new PixelImage(S, H);
  const p = new Painter(crown);
  for (const [cx, cy] of [
    [7, 11],
    [25, 10],
    [16, 8],
  ] as const) {
    for (const [dx, dy] of [
      [-7, 4],
      [-6, -2],
      [-3, -6],
      [0, -8],
      [3, -6],
      [6, -2],
      [7, 4],
    ] as const) {
      p.line([cx, cy], [cx + dx, cy + dy], 2, PALETTE.conifer);
      p.line([cx, cy - 1], [cx + dx * 0.8, cy + dy * 0.8 - 1], 1, PALETTE.fernLight);
    }
  }
  outline(crown);
  canvas.blit(crown, 0, 0);
});

/** A length of fallen scale tree lying across the forest floor. */
export function scaleLog(tile: PixelImage): void {
  needles(tile);
  new Painter(tile).ellipse([16, 26], 16, 3, mix(PALETTE.needles, INK, 0.35));
  const log = new PixelImage(S, S);
  new Painter(log).line([6, 17], [26, 17], 14, SCALE_BARK);
  leafScars(log);
  const p = new Painter(log);
  p.ellipse([26, 17], 4, 7, SCALE_BARK_LIGHT);
  p.ellipse([26, 17], 2.5, 5, mix(PALETTE.trunkDark, INK, 0.4));
  outline(log);
  tile.blit(log, 0, 0);
}

/** The middle of a fallen scale tree, so long trunks can be laid end to end before their broken end. */
export function scaleTrunk(tile: PixelImage): void {
  needles(tile);
  new Painter(tile).rect(0, 23, S, 6, mix(PALETTE.needles, INK, 0.35));
  const log = new PixelImage(S, S);
  new Painter(log).rect(0, 10, S, 14, SCALE_BARK);
  leafScars(log);
  outline(log);
  tile.blit(log, 0, 0);
}

/** The stump of a scale tree, rotted hollow, with a dry floor inside. */
export function scaleStump(tile: PixelImage): void {
  needles(tile);
  new Painter(tile).ellipse([16, 28], 13, 3, mix(PALETTE.needles, INK, 0.35));
  const stump = new PixelImage(S, S);
  new Painter(stump).polygon(
    [
      [6, 9],
      [26, 9],
      [29, 29],
      [3, 29],
    ],
    SCALE_BARK,
  );
  leafScars(stump);
  const p = new Painter(stump);
  p.ellipse([16, 9], 10, 4.5, SCALE_BARK_LIGHT);
  p.ellipse([16, 9], 7.5, 3, mix(PALETTE.trunkDark, INK, 0.4));
  p.ellipse([15, 10], 2, 1.2, PALETTE.bone);
  outline(stump);
  tile.blit(stump, 0, 0);
}

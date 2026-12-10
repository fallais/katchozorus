import { outline, Painter, speckle, type Point } from "../painter";
import { INK, PALETTE, WHITE } from "../palette";
import { mix, PixelImage, type Rgba } from "../pixelImage";
import { S, twoTiles } from "./common";
import { ashenNeedles, clay, grass, needles, sand } from "./ground";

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
 * each tier carries a ridge of fallen ash along its top.
 */
function pine(canvas: PixelImage, dust?: Rgba): void {
  groundShadow(canvas, PALETTE.needles, 12);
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

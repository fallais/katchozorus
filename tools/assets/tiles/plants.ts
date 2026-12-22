import { outline, Painter, shadeVolume, speckle } from "../painter";
import { INK, PALETTE, WHITE } from "../palette";
import { mix, PixelImage, type Rgba } from "../pixelImage";
import { ROW_BASELINES, S, wrapped, type PlantRow } from "./common";
import { blackSand, clay, grass, greyfall, snow } from "./ground";

interface FrondColors {
  readonly stem: Rgba;
  readonly leaf: Rgba;
}

/** A fan of fronds from one root, each with leaflets that shorten towards the tip. */
function fernClump(
  image: PixelImage,
  x: number,
  y: number,
  fronds: readonly (readonly [number, number])[],
  colors: FrondColors,
): void {
  const p = new Painter(image);
  for (const [dx, dy] of fronds) {
    p.line([x, y], [x + dx, y + dy], 1.2, colors.stem);
    const length = Math.hypot(dx, dy);
    const [nx, ny] = [-dy / length, dx / length];
    for (let t = 0.25; t < 0.95; t += 0.18) {
      const reach = 3 * (1 - t) + 1;
      const [px, py] = [x + dx * t, y + dy * t];
      p.line([px, py], [px + nx * reach, py + ny * reach - 1], 1, colors.leaf);
      p.line([px, py], [px - nx * reach, py - ny * reach - 1], 1, colors.stem);
    }
  }
}

const LOW_FRONDS = [
  [-10, -5],
  [-6, -11],
  [0, -13],
  [6, -11],
  [10, -5],
] as const;

/** Decorative ferns on open ground; walkable. */
export function ferns(tile: PixelImage): void {
  grass(tile);
  const clumps = [
    [9, 27],
    [23, 15],
  ] as const;
  const shadow = new Painter(tile);
  for (const [x, y] of clumps) shadow.ellipse([x, y], 9, 2.5, mix(PALETTE.grass, INK, 0.3));
  const fronds = new PixelImage(S, S);
  for (const [x, y] of clumps) {
    fernClump(fronds, x, y, LOW_FRONDS, { stem: PALETTE.fern, leaf: PALETTE.fernLight });
  }
  outline(fronds, PALETTE.fernDark);
  tile.blit(fronds, 0, 0);
}

/** Waist-high fern undergrowth where wild creatures hide; same row scheme as the other wading tiles. */
export function fernThicket(tile: PixelImage, rows: readonly PlantRow[]): void {
  const fronds = new PixelImage(S, S);
  for (const row of rows) {
    const base = ROW_BASELINES[row];
    const offset = row === "back" ? 8 : 0;
    const clump = wrapped(S, (x) =>
      fernClump(fronds, x, base, LOW_FRONDS, { stem: PALETTE.fern, leaf: PALETTE.fernLight }),
    );
    for (let x = offset; x < S; x += 16) clump(x);
  }
  outline(fronds, PALETTE.fernDark);
  tile.blit(fronds, 0, 0);
}

export function fernThicketGround(tile: PixelImage): void {
  tile.fillRect(0, 0, S, S, mix(PALETTE.grassDark, PALETTE.fernDark, 0.5));
  fernThicket(tile, ["back", "front"]);
}

/** Jointed horsetail stems in small clumps. */
export function horsetails(tile: PixelImage): void {
  grass(tile);
  for (const [x, y] of [
    [7, 12],
    [22, 7],
    [15, 26],
    [27, 22],
  ] as const) {
    for (const [dx, height] of [
      [-2, 7],
      [0, 10],
      [2, 8],
    ] as const) {
      const stemX = x + dx;
      tile.fillRect(stemX, y - height, 1, height, PALETTE.horsetail);
      for (let joint = y - 2; joint > y - height; joint -= 3) {
        tile.set(stemX, joint, PALETTE.horsetailDark);
        tile.set(stemX - 1, joint - 1, PALETTE.horsetailDark);
        tile.set(stemX + 1, joint - 1, PALETTE.horsetailDark);
      }
      tile.set(stemX, y - height, mix(PALETTE.cattail, WHITE, 0.2));
    }
    tile.fillRect(x - 3, y, 7, 1, PALETTE.grassDark);
  }
}

/** Knee-high golden bracken of the open plains, where small creatures hide from the herds' feet. */
export function bracken(tile: PixelImage, rows: readonly PlantRow[]): void {
  const fronds = new PixelImage(S, S);
  for (const row of rows) {
    const base = ROW_BASELINES[row];
    const offset = row === "back" ? 4 : 12;
    const clump = wrapped(S, (x) =>
      fernClump(fronds, x, base, TALL_FRONDS, {
        stem: PALETTE.bracken,
        leaf: PALETTE.brackenLight,
      }),
    );
    for (let x = offset; x < S; x += 16) clump(x);
  }
  outline(fronds, PALETTE.brackenDark);
  tile.blit(fronds, 0, 0);
}

const TALL_FRONDS = [
  [-11, -7],
  [-5, -13],
  [1, -15],
  [7, -12],
  [11, -6],
] as const;

export function brackenGround(tile: PixelImage): void {
  tile.fillRect(0, 0, S, S, PALETTE.brackenFloor);
  bracken(tile, ["back", "front"]);
}

/** Dense upright reed stalks, some topped with a cattail. */
export function reedStalks(tile: PixelImage, rows: readonly PlantRow[]): void {
  const heights = [13, 16, 14, 15] as const;
  for (const row of rows) {
    const base = ROW_BASELINES[row];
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

export function reedsGround(tile: PixelImage): void {
  const murk = mix(PALETTE.waterDeep, PALETTE.reedDark, 0.55);
  for (let y = 0; y < S; y += 1) {
    tile.fillRect(0, y, S, 1, y % 8 < 4 ? murk : mix(murk, PALETTE.mud, 0.25));
  }
  reedStalks(tile, ["back", "front"]);
}

/** Tufts of grass burnt to straw by the dry season, still tall enough for small creatures to hide in. */
export function strawTufts(tile: PixelImage, rows: readonly PlantRow[]): void {
  const blades = new PixelImage(S, S);
  const p = new Painter(blades);
  for (const row of rows) {
    const base = ROW_BASELINES[row];
    const offset = row === "back" ? 2 : 10;
    const tuft = wrapped(S, (x) => {
      for (const [dx, height, lean] of [
        [-4, 9, -4],
        [-2, 13, -2],
        [0, 15, 1],
        [2, 12, 3],
        [4, 8, 5],
      ] as const) {
        p.line([x + dx, base], [x + dx + lean, base - height], 1, PALETTE.straw);
        blades.set(Math.round(x + dx + lean), base - height, PALETTE.strawLight);
      }
      p.line([x - 1, base], [x - 3, base - 10], 1, PALETTE.strawDark);
    });
    for (let x = offset; x < S; x += 16) tuft(x);
  }
  outline(blades, PALETTE.strawDark);
  tile.blit(blades, 0, 0);
}

/** Last summer's grass, dried where it stood and still showing through the snow. */
export function steppeGround(tile: PixelImage): void {
  snow(tile);
  strawTufts(tile, ["back", "front"]);
}

export function strawGround(tile: PixelImage): void {
  clay(tile);
  strawTufts(tile, ["back", "front"]);
}

interface ShrubColors {
  readonly body: Rgba;
  readonly twig: Rgba;
}

/** Dry, thorny bushes. */
export function shrubs(tile: PixelImage, rows: readonly PlantRow[], colors: ShrubColors): void {
  const shrub = new PixelImage(S, S);
  const p = new Painter(shrub);
  for (const row of rows) {
    const base = ROW_BASELINES[row];
    const offset = row === "back" ? 8 : 0;
    const bush = wrapped(S, (cx) => {
      for (const [dx, dy, rx, ry] of [
        [-4, -4, 5, 4],
        [4, -4, 5, 4],
        [0, -7, 5, 5],
      ] as const) {
        p.ellipse([cx + dx, base + dy], rx, ry, colors.body);
      }
      for (const [fromX, fromY, toX, toY] of [
        [-6, -6, -9, -11],
        [-2, -10, -4, -14],
        [2, -10, 3, -15],
        [5, -7, 9, -12],
        [7, -4, 10, -6],
      ] as const) {
        p.line([cx + fromX, base + fromY], [cx + toX, base + toY], 1, colors.twig);
      }
    });
    for (let cx = offset; cx < S; cx += 16) bush(cx);
  }
  speckle(shrub, 137, 0.15, 0.3);
  shadeVolume(shrub, { highlightDepth: 2, shadowDepth: 2 });
  outline(shrub);
  tile.blit(shrub, 0, 0);
}

export const ASH_SCRUB: ShrubColors = { body: PALETTE.scrub, twig: PALETTE.scrubDark };
export const DRY_BRUSH: ShrubColors = { body: PALETTE.brush, twig: PALETTE.brushDark };
export const DESERT_SCRUB: ShrubColors = { body: PALETTE.sage, twig: PALETTE.sageDark };

/** A squat cycad: a scaly trunk crowned with stiff, palm-like fronds. Blocks movement. */
export function cycad(tile: PixelImage): void {
  grass(tile);
  new Painter(tile).ellipse([16, 28], 10, 3, mix(PALETTE.grass, INK, 0.35));
  const plant = new PixelImage(S, S);
  const p = new Painter(plant);
  p.ellipse([16, 22], 5, 7, PALETTE.cycadTrunk);
  for (let y = 16; y < 29; y += 3) {
    for (let x = 12; x < 21; x += 3) plant.set(x + ((y / 3) % 2), y, PALETTE.trunkDark);
  }
  for (const [dx, dy] of [
    [-13, 2],
    [-11, -6],
    [-5, -12],
    [3, -13],
    [10, -8],
    [13, 1],
  ] as const) {
    p.line([16, 15], [16 + dx, 15 + dy], 2.2, PALETTE.fern);
    p.line([16, 15], [16 + dx * 0.8, 15 + dy * 0.8 - 1], 1, PALETTE.fernLight);
  }
  outline(plant, PALETTE.fernDark);
  tile.blit(plant, 0, 0);
}

/** A cone-flower buried to its crown in ash, its fronds bowed grey under the weight. */
export function buriedCycad(tile: PixelImage): void {
  greyfall(tile);
  new Painter(tile).ellipse([16, 25], 11, 3, PALETTE.greyfallDark);
  const plant = new PixelImage(S, S);
  const p = new Painter(plant);
  const frond = mix(PALETTE.fernDark, PALETTE.greyfallDark, 0.45);
  const dusted = PALETTE.greyfallLight;
  for (const [dx, dy] of [
    [-14, 6],
    [-10, -2],
    [-3, -7],
    [5, -6],
    [11, -1],
    [14, 7],
  ] as const) {
    p.line([16, 20], [16 + dx, 20 + dy], 2.2, frond);
    p.line([16, 19], [16 + dx * 0.8, 19 + dy * 0.8], 1, dusted);
  }
  p.ellipse([16, 21], 4, 2.5, mix(PALETTE.cycadTrunk, PALETTE.greyfall, 0.5));
  p.ellipse([16, 25], 9, 2.5, PALETTE.greyfall);
  outline(plant, mix(PALETTE.fernDark, INK, 0.4));
  tile.blit(plant, 0, 0);
}

/** The first ferns back after an ashfall: tight green coils pushing up through the grey. */
export function fiddleheads(tile: PixelImage): void {
  greyfall(tile);
  const ground = new Painter(tile);
  const shoots = new PixelImage(S, S);
  const p = new Painter(shoots);
  for (const [x, y, height, side] of [
    [6, 27, 7, 1],
    [10, 28, 5, -1],
    [14, 26, 8, 1],
    [21, 15, 6, -1],
    [25, 16, 8, 1],
    [27, 29, 4, -1],
  ] as const) {
    ground.ellipse([x, y + 1], 2.5, 1, PALETTE.greyfallDark);
    p.line([x, y], [x, y - height + 2], 1, PALETTE.fern);
    const cx = x + side * 2;
    const cy = y - height;
    for (let step = 0; step <= 10; step += 1) {
      const angle = Math.PI + (side * step * Math.PI * 1.6) / 10;
      const radius = 2.4 - step * 0.12;
      shoots.set(
        Math.round(cx + side * Math.cos(angle) * radius),
        Math.round(cy + Math.sin(angle) * radius),
        step < 6 ? PALETTE.fern : PALETTE.fernLight,
      );
    }
  }
  p.line([14, 22], [11, 20], 1, PALETTE.fernLight);
  p.line([14, 22], [17, 20], 1, PALETTE.fernLight);
  outline(shoots, PALETTE.fernDark);
  tile.blit(shoots, 0, 0);
}

/** Tough marram tufts that bind the black dunes, leaning away from the sea wind. */
export function marramTufts(tile: PixelImage, rows: readonly PlantRow[]): void {
  const blades = new PixelImage(S, S);
  const p = new Painter(blades);
  for (const row of rows) {
    const base = ROW_BASELINES[row];
    const offset = row === "back" ? 5 : 13;
    const tuft = wrapped(S, (x) => {
      for (const [dx, height, lean] of [
        [-4, 10, -3],
        [-2, 14, 1],
        [0, 16, 3],
        [2, 13, 5],
        [4, 9, 6],
      ] as const) {
        p.line([x + dx, base], [x + dx + lean, base - height], 1, PALETTE.marram);
        blades.set(Math.round(x + dx + lean), base - height, PALETTE.marramLight);
      }
      p.line([x - 1, base], [x + 1, base - 11], 1, PALETTE.marramDark);
    });
    for (let x = offset; x < S; x += 16) tuft(x);
  }
  outline(blades, PALETTE.marramDark);
  tile.blit(blades, 0, 0);
}

export function duneGrassGround(tile: PixelImage): void {
  blackSand(tile);
  marramTufts(tile, ["back", "front"]);
}

/** A few low marram tufts on the black sand, where the dunes begin to hold together. */
export function blackSandTufts(tile: PixelImage): void {
  blackSand(tile);
  const p = new Painter(tile);
  for (const [x, y] of [
    [7, 11],
    [22, 7],
    [15, 24],
    [27, 26],
  ] as const) {
    for (const [dx, height, lean] of [
      [-2, 4, -2],
      [0, 6, 1],
      [2, 4, 3],
    ] as const) {
      p.line([x + dx, y], [x + dx + lean, y - height], 1, PALETTE.marram);
    }
    tile.set(x + 1, y - 6, PALETTE.marramLight);
    tile.fillRect(x - 3, y + 1, 7, 1, PALETTE.blackSandDark);
  }
}

/** The first plants on land: bare green stalks that fork and fork again, each tip a spore case. */
export function firstShoots(tile: PixelImage, rows: readonly PlantRow[]): void {
  const shoots = new PixelImage(S, S);
  const p = new Painter(shoots);
  for (const row of rows) {
    const base = ROW_BASELINES[row];
    const offset = row === "back" ? 3 : 7;
    const shoot = wrapped(S, (x) => {
      p.line([x, base], [x, base - 7], 1, PALETTE.horsetailDark);
      for (const side of [-1, 1]) {
        const fork = [x + side * 2, base - 11] as const;
        p.line([x, base - 7], fork, 1, PALETTE.reed);
        for (const twig of [-1, 1]) {
          const tip = [fork[0] + twig, base - 14] as const;
          p.line(fork, tip, 1, PALETTE.reedLight);
          shoots.set(tip[0], tip[1] - 1, PALETTE.cattail);
        }
      }
    });
    for (let x = offset; x < S; x += 8) shoot(x);
  }
  tile.blit(shoots, 0, 0);
}

export function firstShootsGround(tile: PixelImage): void {
  const silt = mix(PALETTE.redEarthDark, PALETTE.mud, 0.5);
  for (let y = 0; y < S; y += 1) {
    tile.fillRect(0, y, S, 1, y % 8 < 4 ? silt : mix(silt, INK, 0.06));
  }
  firstShoots(tile, ["back", "front"]);
}

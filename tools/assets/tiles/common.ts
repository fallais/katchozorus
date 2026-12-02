import { TILESET } from "../../../src/presentation/game/sprites/sheetLayouts";
import { crop, noise } from "../painter";
import { INK } from "../palette";
import { PixelImage, type Rgba } from "../pixelImage";

export const S = TILESET.tileSize;

export type Draw = (tile: PixelImage) => void;

/** Tall-grass-style tiles draw a back row of plants and a front row; the front row alone covers legs. */
export type PlantRow = "back" | "front";
export const ROW_BASELINES: Readonly<Record<PlantRow, number>> = { back: 17, front: 31 };

export function speckledGround(
  tile: PixelImage,
  seed: number,
  base: Rgba,
  dark: Rgba,
  light: Rgba,
): void {
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const n = noise(x, y, seed);
      tile.set(x, y, n < 0.07 ? dark : n > 0.95 ? light : base);
    }
  }
}

/** Short shallow arcs, two pixels lower at the ends, used for sand ripples and water wavelets. */
export function arcs(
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

/** Shortest offset between two coordinates on a tile that wraps around at its edges. */
export const wrapOffset = (d: number): number => (Math.abs(d) > S / 2 ? d - Math.sign(d) * S : d);

export interface Cells {
  /** Index of the nearest seed point. */
  readonly nearest: number;
  readonly offsetX: number;
  readonly offsetY: number;
  /** Distance to the second-nearest seed minus distance to the nearest: small near cell edges. */
  readonly edge: number;
}

/** Voronoi cells that wrap around the tile edges, so stones tile seamlessly. */
export function cellsAt(
  x: number,
  y: number,
  seeds: readonly (readonly [number, number])[],
): Cells {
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

/** A bevelled rectangle with an ink border, lit from the top left. */
export function box(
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

/** Draws at `x` and one tile width to each side, so shapes crossing a tile edge wrap seamlessly. */
export function wrapped(width: number, draw: (x: number) => void): (x: number) => void {
  return (x) => {
    for (const shift of [-width, 0, width]) draw(x + shift);
  };
}

/**
 * Something two tiles tall, drawn once on a 1×2 canvas over its ground: the top tile goes on the
 * overhead layer so actors walk behind it, the base tile stays on the ground and blocks.
 */
export function twoTiles(drawGround: Draw, drawObject: (canvas: PixelImage) => void) {
  const canvas = new PixelImage(S, S * 2);
  drawObject(canvas);
  const top = crop(canvas, 0, 0, S, S);
  const base = crop(canvas, 0, S, S, S);
  return {
    top: (tile: PixelImage) => tile.blit(top, 0, 0),
    base: (tile: PixelImage) => {
      drawGround(tile);
      tile.blit(base, 0, 0);
    },
  };
}

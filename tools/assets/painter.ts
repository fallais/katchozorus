import { INK, WHITE } from "./palette";
import { mix, PixelImage, type Rgba } from "./pixelImage";

export type Point = readonly [number, number];

/** Maps design coordinates to pixels: `origin + (point - anchor) × scale`. */
export interface Transform {
  readonly scale: number;
  readonly anchor: Point;
  readonly origin: Point;
}

/** A pixel-space rectangle; shapes only test pixels inside theirs. */
export interface Bounds {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

const IDENTITY: Transform = { scale: 1, anchor: [0, 0], origin: [0, 0] };

/** Deterministic per-pixel noise in [0, 1), so regenerated art is byte-identical. */
export function noise(x: number, y: number, seed: number): number {
  let h =
    Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(seed | 0, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1103515245);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** Rasterises anti-alias-free shapes, sampling each pixel at its centre. */
export class Painter {
  constructor(
    readonly image: PixelImage,
    private readonly transform: Transform = IDENTITY,
  ) {}

  point([x, y]: Point): Point {
    const { scale, anchor, origin } = this.transform;
    return [origin[0] + (x - anchor[0]) * scale, origin[1] + (y - anchor[1]) * scale];
  }

  length(value: number): number {
    return value * this.transform.scale;
  }

  /** Sets every pixel whose centre is `inside`, testing only those within `bounds` when given. */
  fill(color: Rgba, inside: (x: number, y: number) => boolean, bounds?: Bounds): void {
    const left = Math.max(0, Math.floor(bounds?.left ?? 0));
    const top = Math.max(0, Math.floor(bounds?.top ?? 0));
    const right = Math.min(this.image.width, Math.ceil(bounds?.right ?? this.image.width));
    const bottom = Math.min(this.image.height, Math.ceil(bounds?.bottom ?? this.image.height));
    for (let y = top; y < bottom; y += 1) {
      for (let x = left; x < right; x += 1) {
        if (inside(x + 0.5, y + 0.5)) this.image.set(x, y, color);
      }
    }
  }

  ellipse(center: Point, rx: number, ry: number, color: Rgba): void {
    const [cx, cy] = this.point(center);
    const sx = Math.max(0.6, this.length(rx));
    const sy = Math.max(0.6, this.length(ry));
    this.fill(color, (x, y) => ((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2 <= 1, {
      left: cx - sx - 1,
      top: cy - sy - 1,
      right: cx + sx + 1,
      bottom: cy + sy + 1,
    });
  }

  polygon(points: readonly Point[], color: Rgba): void {
    const scaled = points.map((p) => this.point(p));
    const xs = scaled.map(([x]) => x);
    const ys = scaled.map(([, y]) => y);
    const bounds = {
      left: Math.min(...xs) - 1,
      top: Math.min(...ys) - 1,
      right: Math.max(...xs) + 1,
      bottom: Math.max(...ys) + 1,
    };
    this.fill(
      color,
      (x, y) => {
        let inside = false;
        for (let i = 0, j = scaled.length - 1; i < scaled.length; j = i, i += 1) {
          const [xi, yi] = scaled[i] as Point;
          const [xj, yj] = scaled[j] as Point;
          if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
        }
        return inside;
      },
      bounds,
    );
  }

  rect(x: number, y: number, width: number, height: number, color: Rgba): void {
    this.polygon(
      [
        [x, y],
        [x + width, y],
        [x + width, y + height],
        [x, y + height],
      ],
      color,
    );
  }

  line(from: Point, to: Point, thickness: number, color: Rgba): void {
    const [ax, ay] = this.point(from);
    const [bx, by] = this.point(to);
    const radius = Math.max(0.6, this.length(thickness) / 2);
    const dx = bx - ax;
    const dy = by - ay;
    const lengthSquared = dx * dx + dy * dy || 1;
    this.fill(
      color,
      (x, y) => {
        const t = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / lengthSquared));
        return Math.hypot(x - (ax + t * dx), y - (ay + t * dy)) <= radius;
      },
      {
        left: Math.min(ax, bx) - radius - 1,
        top: Math.min(ay, by) - radius - 1,
        right: Math.max(ax, bx) + radius + 1,
        bottom: Math.max(ay, by) + radius + 1,
      },
    );
  }
}

function snapshot(image: PixelImage): PixelImage {
  const copy = new PixelImage(image.width, image.height);
  copy.blit(image, 0, 0);
  return copy;
}

export interface Lighting {
  /** How many pixels in from the top-left edge get the highlight. */
  readonly highlightDepth: number;
  /** How many pixels in from the bottom-right edge get the shadow. */
  readonly shadowDepth: number;
  readonly highlight?: number;
  readonly shadow?: number;
}

/** Rim-lights opaque shapes as if lit from the top left. */
export function shadeVolume(image: PixelImage, lighting: Lighting): void {
  const source = snapshot(image);
  const { highlightDepth, shadowDepth, highlight = 0.28, shadow = 0.3 } = lighting;
  const reaches = (x: number, y: number, dx: number, dy: number, depth: number) => {
    for (let k = 1; k <= depth; k += 1) if (!source.get(x + dx * k, y + dy * k)) return true;
    return false;
  };
  for (let y = 0; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      const color = source.get(x, y);
      if (!color) continue;
      if (reaches(x, y, -1, -1, highlightDepth) || reaches(x, y, 0, -1, highlightDepth)) {
        image.set(x, y, mix(color, WHITE, highlight));
      } else if (reaches(x, y, 1, 1, shadowDepth) || reaches(x, y, 0, 1, shadowDepth)) {
        image.set(x, y, mix(color, INK, shadow));
      }
    }
  }
}

/** Darkens a sparse, deterministic scatter of opaque pixels to suggest scales, bark or grain. */
export function speckle(image: PixelImage, seed: number, density: number, amount = 0.18): void {
  for (let y = 0; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      const color = image.get(x, y);
      if (color && noise(x, y, seed) < density) image.set(x, y, mix(color, INK, amount));
    }
  }
}

/** Draws a one-pixel border around every opaque region. */
export function outline(image: PixelImage, color: Rgba = INK): void {
  const source = snapshot(image);
  for (let y = 0; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      if (source.get(x, y)) continue;
      if (
        source.get(x - 1, y) ||
        source.get(x + 1, y) ||
        source.get(x, y - 1) ||
        source.get(x, y + 1)
      ) {
        image.set(x, y, color);
      }
    }
  }
}

/** Copies a rectangular region into a new image. */
export function crop(
  image: PixelImage,
  x: number,
  y: number,
  width: number,
  height: number,
): PixelImage {
  const result = new PixelImage(width, height);
  for (let py = 0; py < height; py += 1) {
    for (let px = 0; px < width; px += 1) result.set(px, py, image.get(x + px, y + py));
  }
  return result;
}

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { PNG } from "pngjs";

export type Rgba = readonly [number, number, number, number];

export function hex(value: string): Rgba {
  const match = /^#([0-9a-f]{6})$/i.exec(value);
  if (!match?.[1]) throw new Error(`Invalid colour: ${value}`);
  const n = Number.parseInt(match[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 255];
}

export function mix(a: Rgba, b: Rgba, amount: number): Rgba {
  const channel = (i: 0 | 1 | 2) => Math.round(a[i] + (b[i] - a[i]) * amount);
  return [channel(0), channel(1), channel(2), 255];
}

export class PixelImage {
  readonly data: Uint8Array;

  constructor(
    readonly width: number,
    readonly height: number,
  ) {
    this.data = new Uint8Array(width * height * 4);
  }

  inBounds(x: number, y: number): boolean {
    return x >= 0 && y >= 0 && x < this.width && y < this.height;
  }

  get(x: number, y: number): Rgba | null {
    if (!this.inBounds(x, y)) return null;
    const i = (y * this.width + x) * 4;
    const alpha = this.data[i + 3] ?? 0;
    if (alpha === 0) return null;
    return [this.data[i] ?? 0, this.data[i + 1] ?? 0, this.data[i + 2] ?? 0, alpha];
  }

  set(x: number, y: number, color: Rgba | null): void {
    if (!this.inBounds(x, y)) return;
    const i = (y * this.width + x) * 4;
    this.data.set(color ?? [0, 0, 0, 0], i);
  }

  fillRect(x: number, y: number, width: number, height: number, color: Rgba): void {
    for (let py = y; py < y + height; py += 1) {
      for (let px = x; px < x + width; px += 1) this.set(px, py, color);
    }
  }

  /** Draws ASCII art; every row must have the same width and every character a legend entry. */
  pattern(
    x: number,
    y: number,
    rows: readonly string[],
    legend: Readonly<Record<string, Rgba | null>>,
  ): void {
    const width = rows[0]?.length ?? 0;
    rows.forEach((row, rowIndex) => {
      if (row.length !== width) {
        throw new Error(
          `Pattern row ${rowIndex} is ${row.length} wide, expected ${width}: "${row}"`,
        );
      }
      [...row].forEach((char, column) => {
        if (!(char in legend)) throw new Error(`No legend entry for "${char}"`);
        const color = legend[char] ?? null;
        if (color) this.set(x + column, y + rowIndex, color);
      });
    });
  }

  blit(source: PixelImage, x: number, y: number): void {
    for (let sy = 0; sy < source.height; sy += 1) {
      for (let sx = 0; sx < source.width; sx += 1) {
        const color = source.get(sx, sy);
        if (color) this.set(x + sx, y + sy, color);
      }
    }
  }

  flippedHorizontally(): PixelImage {
    const flipped = new PixelImage(this.width, this.height);
    for (let y = 0; y < this.height; y += 1) {
      for (let x = 0; x < this.width; x += 1) flipped.set(this.width - 1 - x, y, this.get(x, y));
    }
    return flipped;
  }

  save(path: string): void {
    const png = new PNG({ width: this.width, height: this.height });
    png.data.set(this.data);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, PNG.sync.write(png));
  }
}

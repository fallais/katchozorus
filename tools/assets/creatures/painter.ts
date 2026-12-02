import type { CreatureType } from "../../../src/domain/creature/creatureType";
import type { GrowthStage } from "../../../src/domain/creature/species";
import { CREATURE_SHEET } from "../../../src/presentation/game/sprites/sheetLayouts";
import { INK, WHITE } from "../palette";
import { outline, Painter, shadeVolume, speckle, type Point } from "../painter";
import { hex, mix, type PixelImage, type Rgba } from "../pixelImage";

export const CREATURE_FRAME_SIZE = CREATURE_SHEET.frameSize;

const ANCHOR_X = 32;
const ANCHOR_Y = 60;
export const STAGE_SCALE: Readonly<Record<GrowthStage, number>> = {
  hatchling: 0.6,
  juvenile: 0.8,
  adult: 1,
};

export const TYPE_COLORS: Readonly<Record<CreatureType, Rgba>> = {
  predator: hex("#c0503a"),
  herbivore: hex("#6aa84f"),
  armored: hex("#8d7b5a"),
  sky: hex("#e0a85a"),
  aquatic: hex("#3d85c6"),
  volcanic: hex("#e06633"),
  swamp: hex("#5b7f3a"),
  iceAge: hex("#9fc5e8"),
};

export interface Colors {
  readonly body: Rgba;
  readonly accent: Rgba;
  readonly belly: Rgba;
}

/** Recipes are authored in a 64-pixel design space and rendered at the sheet's resolution. */
const DESIGN_SIZE = 64;
const RESOLUTION = CREATURE_FRAME_SIZE / DESIGN_SIZE;

/**
 * Records which shape painted each pixel, so edges where a nearer body part overlaps a farther
 * one can get a contour line. Without those lines, legs and heads melt into the body.
 */
export class CreaturePainter extends Painter {
  private readonly eyes: Point[] = [];
  private readonly parts: Int32Array;
  private readonly patches = new Set<number>();
  private part = 0;

  constructor(
    image: PixelImage,
    private readonly stageScale: number,
  ) {
    super(image, {
      scale: RESOLUTION * stageScale,
      anchor: [ANCHOR_X, ANCHOR_Y],
      origin: [ANCHOR_X * RESOLUTION, ANCHOR_Y * RESOLUTION],
    });
    this.parts = new Int32Array(image.width * image.height).fill(-1);
  }

  override fill(color: Rgba, inside: (x: number, y: number) => boolean): void {
    this.part += 1;
    if (color === this.patchColor) this.patches.add(this.part);
    for (let y = 0; y < this.image.height; y += 1) {
      for (let x = 0; x < this.image.width; x += 1) {
        if (!inside(x + 0.5, y + 0.5)) continue;
        this.image.set(x, y, color);
        this.parts[y * this.image.width + x] = this.part;
      }
    }
  }

  /** Shapes in this colour are markings on the skin, not separate body parts. */
  patchColor: Rgba | null = null;

  private contourParts(): void {
    const { width, height } = this.image;
    const contour: number[] = [];
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const own = this.parts[y * width + x] ?? -1;
        if (own < 0 || this.patches.has(own)) continue;
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ] as const) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
          const other = this.parts[ny * width + nx] ?? -1;
          if (other >= 0 && other < own && !this.patches.has(other)) {
            contour.push(x, y);
            break;
          }
        }
      }
    }
    for (let i = 0; i < contour.length; i += 2) {
      const x = contour[i] ?? 0;
      const y = contour[i + 1] ?? 0;
      const color = this.image.get(x, y);
      if (color) this.image.set(x, y, mix(color, INK, 0.55));
    }
  }

  eye(position: Point): void {
    this.eyes.push(this.point(position));
  }

  finish(stage: GrowthStage, seed: number): void {
    const depth = Math.max(1, Math.round(RESOLUTION * this.stageScale));
    speckle(this.image, seed, 0.025, 0.12);
    shadeVolume(this.image, {
      highlightDepth: depth * 3,
      shadowDepth: depth * 5,
      highlight: 0.12,
      shadow: 0.16,
    });
    shadeVolume(this.image, { highlightDepth: depth, shadowDepth: depth + 1 });
    this.contourParts();
    outline(this.image);
    // Young creatures get proportionally bigger eyes, which reads as "baby" at a glance.
    const size = Math.round(RESOLUTION * (stage === "hatchling" ? 3 : 2.5));
    for (const [ex, ey] of this.eyes) {
      const x = Math.round(ex - size / 2);
      const y = Math.round(ey - size / 2);
      this.image.fillRect(x - 1, y - 1, size + 2, size + 2, INK);
      this.image.fillRect(x, y, size, size, WHITE);
      this.image.fillRect(x + 1, y + 1, size - 1, size - 1, INK);
      this.image.set(x + 1, y + 1, WHITE);
    }
  }
}

export type Recipe = (p: CreaturePainter, c: Colors) => void;

export interface CreatureArt {
  /** Hex colours; when omitted, they come from the species' types. */
  readonly palette?: { readonly body: string; readonly accent: string; readonly belly: string };
  /**
   * Draws the adult facing left, in a 64×64 design space with the feet on y = 60.
   * Later shapes cover earlier ones, so draw far limbs first and the head last.
   */
  readonly draw: Recipe;
}

export const theropodLegs = (p: CreaturePainter, c: Colors): void => {
  p.line([30, 42], [30, 57], 3, mix(c.body, INK, 0.25));
  p.rect(26, 57, 7, 3, mix(c.body, INK, 0.25));
  p.ellipse([38, 40], 6, 9, c.body);
  p.line([38, 46], [36, 57], 4, c.body);
  p.rect(30, 57, 10, 3, c.body);
};

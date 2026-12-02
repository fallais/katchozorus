import type { GameObjects, Scene } from "phaser";
import { UI_COLORS } from "./colors";

export type BarColor = (ratio: number) => number;

export const HP_COLOR: BarColor = (ratio) =>
  ratio > 0.5 ? UI_COLORS.hpHigh : ratio > 0.2 ? UI_COLORS.hpMid : UI_COLORS.hpLow;

/** A framed gauge redrawn only when its value changes. */
export class Bar {
  readonly graphics: GameObjects.Graphics;
  private filled = -1;

  constructor(
    scene: Scene,
    x: number,
    y: number,
    private readonly width: number,
    private readonly height: number,
    private readonly color: BarColor,
  ) {
    this.graphics = scene.add.graphics({ x, y });
  }

  set(ratio: number): void {
    const clamped = Math.min(1, Math.max(0, ratio));
    // Any non-zero value shows at least one pixel, so "almost empty" never reads as empty.
    const filled = clamped > 0 ? Math.max(1, Math.round(this.width * clamped)) : 0;
    if (filled === this.filled) return;
    this.filled = filled;
    this.graphics
      .clear()
      .fillStyle(UI_COLORS.ink)
      .fillRect(-1, -1, this.width + 2, this.height + 2)
      .fillStyle(UI_COLORS.barEmpty)
      .fillRect(0, 0, this.width, this.height)
      .fillStyle(this.color(clamped))
      .fillRect(0, 0, filled, this.height);
  }
}

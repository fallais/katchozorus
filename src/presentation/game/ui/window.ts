import type { GameObjects, Scene } from "phaser";
import { UI_COLORS } from "./colors";

/** Double-bordered handheld-style panel. Pixel-exact because it only uses filled rectangles. */
export function addWindow(
  scene: Scene,
  x: number,
  y: number,
  width: number,
  height: number,
): GameObjects.Graphics {
  return scene.add
    .graphics({ x, y })
    .fillStyle(UI_COLORS.ink)
    .fillRect(0, 0, width, height)
    .fillStyle(UI_COLORS.paper)
    .fillRect(1, 1, width - 2, height - 2)
    .fillStyle(UI_COLORS.shade)
    .fillRect(2, 2, width - 4, height - 4)
    .fillStyle(UI_COLORS.paper)
    .fillRect(3, 3, width - 6, height - 6);
}

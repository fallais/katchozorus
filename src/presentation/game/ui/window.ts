import type { GameObjects, Scene } from "phaser";
import { UI_COLORS } from "./colors";

/**
 * Panel with a dark rim, a light bevel and clipped corners. Built from filled rectangles only,
 * so it stays pixel-exact at any position.
 */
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
    .fillRect(2, 0, width - 4, height)
    .fillRect(0, 2, width, height - 4)
    .fillRect(1, 1, width - 2, height - 2)
    .fillStyle(UI_COLORS.paper)
    .fillRect(2, 2, width - 4, height - 4)
    .fillStyle(UI_COLORS.shade)
    .fillRect(4, height - 5, width - 8, 2)
    .fillRect(width - 5, 4, 2, height - 8)
    .fillStyle(UI_COLORS.paperLight)
    .fillRect(4, 4, width - 9, 1)
    .fillRect(4, 4, 1, height - 9);
}

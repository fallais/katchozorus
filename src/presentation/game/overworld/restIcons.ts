import type { Scene } from "phaser";
import type { Interaction } from "@/domain/world/worldMap";
import { ASSETS } from "../assets";
import { TILESET } from "../sprites/sheetLayouts";

/** Above roofs, like quest markers, so a camp's resting place shows from anywhere around it. */
const ICON_DEPTH = 25;
const GAP = 2;
const BOB = { distance: 2, durationMs: 700 } as const;

/** Floats a bed over every place on the map where the team can rest. */
export function addRestIcons(scene: Scene, interactions: readonly Interaction[]): void {
  const size = TILESET.tileSize;
  for (const rest of interactions) {
    if (rest.effect !== "rest") continue;
    const y = rest.y * size - GAP;
    const icon = scene.add
      .image(rest.x * size + size / 2, y, ASSETS.restIcon.key)
      .setOrigin(0.5, 1)
      .setDepth(ICON_DEPTH);
    scene.tweens.add({
      targets: icon,
      y: y - BOB.distance,
      duration: BOB.durationMs,
      ease: "Sine.InOut",
      yoyo: true,
      repeat: -1,
    });
  }
}

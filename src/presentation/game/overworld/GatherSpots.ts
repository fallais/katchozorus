import type { GameObjects, Scene } from "phaser";
import type { MapGatherSpot } from "@/domain/world/worldMap";
import { ASSETS } from "../assets";
import { GATHER_SPOT_SHEET, gatherSpotFrame, TILESET } from "../sprites/sheetLayouts";
import { actorDepth, FEET_IN_TILE } from "./GridWalker";

/** Above roofs and tree tops, like quest markers, so a ready spot is seen from behind cover. */
const GLINT_DEPTH = 25;
const TWINKLE = { durationMs: 600, pauseMs: 800, staggerMs: 370 } as const;

interface Shown {
  readonly spot: MapGatherSpot;
  readonly sprite: GameObjects.Sprite;
  readonly glint: GameObjects.Sprite;
  ready: boolean | null;
}

/** The gathering spots on the current map, drawn ready or picked over. */
export class GatherSpots {
  private readonly shown: readonly Shown[];

  constructor(scene: Scene, spots: readonly MapGatherSpot[]) {
    const size = TILESET.tileSize;
    this.shown = spots.map((spot, index) => {
      const feetY = spot.y * size + FEET_IN_TILE.y;
      const glint = scene.add
        .sprite(spot.x * size, spot.y * size, ASSETS.gatherSpots.key, GATHER_SPOT_SHEET.glintFrame)
        .setOrigin(0, 0)
        .setDepth(GLINT_DEPTH)
        .setAlpha(0)
        .setVisible(false);
      scene.tweens.add({
        targets: glint,
        alpha: 1,
        duration: TWINKLE.durationMs,
        yoyo: true,
        repeat: -1,
        repeatDelay: TWINKLE.pauseMs,
        delay: index * TWINKLE.staggerMs,
        ease: "Sine.InOut",
      });
      const sprite = scene.add
        .sprite(
          spot.x * size,
          spot.y * size,
          ASSETS.gatherSpots.key,
          gatherSpotFrame(spot.nodeId, true),
        )
        .setOrigin(0, 0)
        .setDepth(actorDepth(feetY));
      return { spot, sprite, glint, ready: null };
    });
  }

  /** Redraws the spots whose state changed; cheap enough to call on a timer. */
  refresh(isReady: (spot: MapGatherSpot) => boolean): void {
    for (const entry of this.shown) {
      const ready = isReady(entry.spot);
      if (ready === entry.ready) continue;
      entry.ready = ready;
      entry.sprite.setFrame(gatherSpotFrame(entry.spot.nodeId, ready));
      entry.glint.setVisible(ready);
    }
  }
}

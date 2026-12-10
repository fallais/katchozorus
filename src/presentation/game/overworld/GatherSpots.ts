import type { GameObjects, Scene } from "phaser";
import type { MapGatherSpot } from "@/domain/world/worldMap";
import { ASSETS } from "../assets";
import { gatherSpotFrame, TILESET } from "../sprites/sheetLayouts";
import { actorDepth, FEET_IN_TILE } from "./GridWalker";

interface Shown {
  readonly spot: MapGatherSpot;
  readonly sprite: GameObjects.Sprite;
  ready: boolean | null;
}

/** The gathering spots on the current map, drawn ready or picked over. */
export class GatherSpots {
  private readonly shown: readonly Shown[];

  constructor(scene: Scene, spots: readonly MapGatherSpot[]) {
    const size = TILESET.tileSize;
    this.shown = spots.map((spot) => {
      const feetY = spot.y * size + FEET_IN_TILE.y;
      const sprite = scene.add
        .sprite(
          spot.x * size,
          spot.y * size,
          ASSETS.gatherSpots.key,
          gatherSpotFrame(spot.nodeId, true),
        )
        .setOrigin(0, 0)
        .setDepth(actorDepth(feetY));
      return { spot, sprite, ready: null };
    });
  }

  /** Redraws the spots whose state changed; cheap enough to call on a timer. */
  refresh(isReady: (spot: MapGatherSpot) => boolean): void {
    for (const entry of this.shown) {
      const ready = isReady(entry.spot);
      if (ready === entry.ready) continue;
      entry.ready = ready;
      entry.sprite.setFrame(gatherSpotFrame(entry.spot.nodeId, ready));
    }
  }
}

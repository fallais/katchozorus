import type { GameObjects, Scene } from "phaser";
import { getSetBattle } from "@/content/catalog";
import type { MapSetBattle } from "@/domain/world/worldMap";
import { ASSETS, creatureKey } from "../assets";
import { creatureFrame } from "../sprites/creatureFrame";
import { CREATURE_SHEET, TILESET } from "../sprites/sheetLayouts";
import { ACTOR_DEPTH, actorDepth, FEET_IN_TILE, SHADOW_IN_TILE } from "./GridWalker";

const BREATH = { distance: 1, durationMs: 1100 } as const;
const SHADOW_SCALE_Y = 2;

interface Waiting {
  readonly id: string;
  readonly parts: readonly (GameObjects.Sprite | GameObjects.Image)[];
}

/** The creatures standing on this map for set battles, shown only while they wait. */
export class WaitingCreatures {
  private readonly creatures: readonly Waiting[];

  constructor(scene: Scene, setBattles: readonly MapSetBattle[]) {
    const size = TILESET.tileSize;
    this.creatures = setBattles.map((setBattle) => {
      const { speciesId, level } = getSetBattle(setBattle.id);
      const centreX = setBattle.x * size + (setBattle.width * size) / 2;
      const bottom = (setBattle.y + setBattle.height - 1) * size;
      const feetY = bottom + FEET_IN_TILE.y;
      const shadow = scene.add
        .image(centreX, bottom + SHADOW_IN_TILE.y, ASSETS.shadow.key)
        .setScale(setBattle.width, SHADOW_SCALE_Y)
        .setDepth(ACTOR_DEPTH.shadow);
      const below = CREATURE_SHEET.frameSize - 1 - CREATURE_SHEET.feetRow;
      const body = scene.add
        .sprite(centreX, feetY + below, creatureKey(speciesId), creatureFrame(speciesId, level))
        .setOrigin(0.5, 1)
        .setFlipX(setBattle.facing === "right")
        .setDepth(actorDepth(feetY));
      scene.tweens.add({
        targets: body,
        y: body.y - BREATH.distance,
        duration: BREATH.durationMs,
        ease: "Sine.InOut",
        yoyo: true,
        repeat: -1,
      });
      return { id: setBattle.id, parts: [shadow, body] };
    });
  }

  show(waiting: ReadonlySet<string>): void {
    for (const creature of this.creatures) {
      const visible = waiting.has(creature.id);
      for (const part of creature.parts) part.setVisible(visible);
    }
  }
}

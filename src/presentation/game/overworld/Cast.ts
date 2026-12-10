import type { GameObjects, Scene } from "phaser";
import { getCharacter } from "@/content/characters";
import type { Direction } from "@/domain/world/direction";
import type { MapCharacter } from "@/domain/world/worldMap";
import { ASSETS, characterKey } from "../assets";
import {
  PLAYER_SHEET,
  QUEST_MARKER_SHEET,
  TILESET,
  type QuestMarker,
} from "../sprites/sheetLayouts";
import { actorDepth, ACTOR_DEPTH, FEET_IN_TILE, playerFrame, SHADOW_IN_TILE } from "./GridWalker";

/** Markers float above roofs, so a character's news shows even from behind a hut. */
const MARKER_DEPTH = 25;
const MARKER_GAP = 3;
const MARKER_BOB = { distance: 2, durationMs: 450 } as const;

interface Actor {
  readonly placement: MapCharacter;
  readonly shadow: GameObjects.Image;
  readonly body: GameObjects.Sprite;
  readonly marker: GameObjects.Sprite;
}

/**
 * The characters of the current map, with what they have for the player overhead. Every placement
 * is drawn up front and only those the story has someone standing at are shown.
 */
export class Cast {
  private readonly actors: readonly Actor[];

  constructor(scene: Scene, characters: readonly MapCharacter[]) {
    this.actors = characters.map((character) => {
      const left = character.x * TILESET.tileSize;
      const top = character.y * TILESET.tileSize;
      const shadow = scene.add
        .image(left + SHADOW_IN_TILE.x, top + SHADOW_IN_TILE.y, ASSETS.shadow.key)
        .setDepth(ACTOR_DEPTH.shadow);
      const feetY = top + FEET_IN_TILE.y;
      const look = getCharacter(character.id).look;
      const body = scene.add
        .sprite(left + FEET_IN_TILE.x, feetY, characterKey(look), playerFrame(character.facing))
        .setOrigin(0.5, 1)
        .setDepth(actorDepth(feetY));
      const markerY = feetY - PLAYER_SHEET.frameHeight - MARKER_GAP;
      const marker = scene.add
        .sprite(body.x, markerY, ASSETS.questMarkers.key, 0)
        .setOrigin(0.5, 1)
        .setDepth(MARKER_DEPTH)
        .setVisible(false);
      scene.tweens.add({
        targets: marker,
        y: markerY - MARKER_BOB.distance,
        duration: MARKER_BOB.durationMs,
        ease: "Sine.InOut",
        yoyo: true,
        repeat: -1,
      });
      return { placement: character, shadow, body, marker };
    });
  }

  /** Shows the placements given, with what each character has for the player, and hides the rest. */
  show(
    present: readonly MapCharacter[],
    markerOf: (characterId: string) => QuestMarker | null,
  ): void {
    for (const actor of this.actors) {
      const here = present.includes(actor.placement);
      actor.shadow.setVisible(here);
      actor.body.setVisible(here);
      const marker = here ? markerOf(actor.placement.id) : null;
      actor.marker.setVisible(marker !== null);
      if (marker !== null) actor.marker.setFrame(QUEST_MARKER_SHEET.frames[marker]);
    }
  }

  turn(placement: MapCharacter, direction: Direction): void {
    this.actors
      .find((actor) => actor.placement === placement)
      ?.body.setFrame(playerFrame(direction));
  }
}

import { Scene } from "phaser";
import { ASSETS } from "../assets";
import { SCREEN_HEIGHT, SCREEN_WIDTH } from "../display";
import {
  CREATURE_SHEET,
  PLAYER_SHEET,
  GATHER_SPOT_SHEET,
  QUEST_MARKER_SHEET,
  TILESET,
} from "../sprites/sheetLayouts";
import { registerPixelFont } from "../text/pixelFont";
import { UI_COLORS } from "../ui/colors";
import { SCENE_KEYS } from "./sceneKeys";
import { centreStage } from "../ui/stage";

const BAR_WIDTH = 120;
const BAR_HEIGHT = 6;

export class BootScene extends Scene {
  constructor() {
    super(SCENE_KEYS.boot);
  }

  preload(): void {
    centreStage(this);
    const x = Math.floor((SCREEN_WIDTH - BAR_WIDTH) / 2);
    const y = Math.floor((SCREEN_HEIGHT - BAR_HEIGHT) / 2);
    const frame = this.add
      .graphics()
      .fillStyle(UI_COLORS.paper)
      .fillRect(x - 2, y - 2, BAR_WIDTH + 4, BAR_HEIGHT + 4);
    frame.fillStyle(UI_COLORS.background).fillRect(x - 1, y - 1, BAR_WIDTH + 2, BAR_HEIGHT + 2);
    const bar = this.add.graphics();
    this.load.on("progress", (progress: number) => {
      bar
        .clear()
        .fillStyle(UI_COLORS.paper)
        .fillRect(x, y, Math.round(BAR_WIDTH * progress), BAR_HEIGHT);
    });

    this.load.image(ASSETS.tileset.key, ASSETS.tileset.url);
    this.load.image(ASSETS.font.key, ASSETS.font.url);
    this.load.image(ASSETS.shadow.key, ASSETS.shadow.url);
    this.load.image(ASSETS.light.key, ASSETS.light.url);
    this.load.image(ASSETS.lure.key, ASSETS.lure.url);
    for (const worldMap of ASSETS.worldMaps) this.load.image(worldMap.key, worldMap.url);
    for (const backdrop of ASSETS.backdrops) this.load.image(backdrop.key, backdrop.url);
    this.load.spritesheet(ASSETS.tileFrames.key, ASSETS.tileFrames.url, {
      frameWidth: TILESET.tileSize,
      frameHeight: TILESET.tileSize,
    });
    this.load.spritesheet(ASSETS.player.key, ASSETS.player.url, {
      frameWidth: PLAYER_SHEET.frameWidth,
      frameHeight: PLAYER_SHEET.frameHeight,
    });
    for (const character of ASSETS.characters) {
      this.load.spritesheet(character.key, character.url, {
        frameWidth: PLAYER_SHEET.frameWidth,
        frameHeight: PLAYER_SHEET.frameHeight,
      });
    }
    this.load.spritesheet(ASSETS.questMarkers.key, ASSETS.questMarkers.url, {
      frameWidth: QUEST_MARKER_SHEET.frameWidth,
      frameHeight: QUEST_MARKER_SHEET.frameHeight,
    });
    this.load.image(ASSETS.restIcon.key, ASSETS.restIcon.url);
    this.load.spritesheet(ASSETS.gatherSpots.key, ASSETS.gatherSpots.url, {
      frameWidth: GATHER_SPOT_SHEET.frameSize,
      frameHeight: GATHER_SPOT_SHEET.frameSize,
    });
    for (const creature of ASSETS.creatures) {
      this.load.spritesheet(creature.key, creature.url, {
        frameWidth: CREATURE_SHEET.frameSize,
        frameHeight: CREATURE_SHEET.frameSize,
      });
    }
    for (const map of ASSETS.maps) this.load.tilemapTiledJSON(map.key, map.url);
  }

  create(): void {
    registerPixelFont(this);
    this.scene.start(SCENE_KEYS.title);
  }
}

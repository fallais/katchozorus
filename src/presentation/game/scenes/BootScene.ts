import { Scene } from "phaser";
import { ASSETS } from "../assets";
import { SCREEN_HEIGHT, SCREEN_WIDTH } from "../display";
import { PLAYER_SHEET, CREATURE_SHEET } from "../sprites/sheetLayouts";
import { registerPixelFont } from "../text/pixelFont";
import { UI_COLORS } from "../ui/colors";
import type { OverworldData } from "./OverworldScene";
import { SCENE_KEYS } from "./sceneKeys";

const BAR_WIDTH = 120;
const BAR_HEIGHT = 6;

export class BootScene extends Scene {
  constructor() {
    super(SCENE_KEYS.boot);
  }

  preload(): void {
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
    this.load.spritesheet(ASSETS.player.key, ASSETS.player.url, {
      frameWidth: PLAYER_SHEET.frameSize,
      frameHeight: PLAYER_SHEET.frameSize,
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
    const start: OverworldData = { mapId: "fernhollow", spawn: "start" };
    this.scene.start(SCENE_KEYS.overworld, start);
  }
}

import { Scene, type GameObjects, type Tilemaps } from "phaser";
import type { Direction } from "@/domain/world/direction";
import type { WorldMap } from "@/domain/world/worldMap";
import type { GameServices } from "../GameServices";
import { ASSETS, mapKey } from "../assets";
import { SCREEN_HEIGHT, SCREEN_WIDTH } from "../display";
import { PLAYER_SHEET, TILESET } from "../sprites/sheetLayouts";
import { addText } from "../text/pixelFont";
import { addWindow } from "../ui/window";
import { SCENE_KEYS } from "./sceneKeys";

export interface OverworldData {
  readonly mapId: string;
  readonly spawn: string;
}

const BANNER_DURATION_MS = 2000;
const BANNER_FADE_MS = 300;

export function playerFrame(direction: Direction, step: 0 | 1 | 2 = 0): number {
  return PLAYER_SHEET.directions.indexOf(direction) * PLAYER_SHEET.framesPerDirection + step;
}

export class OverworldScene extends Scene {
  private world!: WorldMap;
  private player!: GameObjects.Sprite;

  constructor(private readonly services: GameServices) {
    super(SCENE_KEYS.overworld);
  }

  create(data: OverworldData): void {
    const key = mapKey(data.mapId);
    const decoded = this.services.worldMaps.decode(data.mapId, this.cache.tilemap.get(key)?.data);
    if (!decoded.ok)
      throw new Error(`Cannot load map "${data.mapId}":\n${decoded.error.join("\n")}`);
    this.world = decoded.value;

    const spawn = this.world.spawns.get(data.spawn);
    if (!spawn) throw new Error(`Map "${data.mapId}" has no spawn "${data.spawn}"`);

    const tilemap = this.make.tilemap({ key });
    this.createLayers(tilemap);

    const size = TILESET.tileSize;
    this.player = this.add
      .sprite(spawn.x * size, spawn.y * size, ASSETS.player.key, playerFrame(spawn.facing))
      .setOrigin(0, 0);

    this.setUpCamera(tilemap);
    this.showMapName();
  }

  private createLayers(tilemap: Tilemaps.Tilemap): void {
    const tileset = tilemap.addTilesetImage(TILESET.name, ASSETS.tileset.key);
    if (!tileset) throw new Error(`Tileset "${TILESET.name}" missing from map`);
    for (const layer of tilemap.layers) tilemap.createLayer(layer.name, tileset);
  }

  /** Small maps are centred; large maps scroll with the player, clamped to their edges. */
  private setUpCamera(tilemap: Tilemaps.Tilemap): void {
    const axis = (mapSize: number, screenSize: number) =>
      mapSize >= screenSize
        ? { offset: 0, size: mapSize }
        : { offset: -Math.floor((screenSize - mapSize) / 2), size: screenSize };
    const x = axis(tilemap.widthInPixels, SCREEN_WIDTH);
    const y = axis(tilemap.heightInPixels, SCREEN_HEIGHT);
    const half = TILESET.tileSize / 2;

    this.cameras.main
      .setBounds(x.offset, y.offset, x.size, y.size)
      .startFollow(this.player, true)
      .setFollowOffset(-half, -half);
  }

  private showMapName(): void {
    const label = addText(this, 8, 8, this.world.name);
    const width = Math.ceil(label.width) + 12;
    const panel = addWindow(this, 2, 2, width, 18);
    const banner = this.add.container(0, 0, [panel, label]).setScrollFactor(0);
    this.tweens.add({
      targets: banner,
      alpha: 0,
      delay: BANNER_DURATION_MS,
      duration: BANNER_FADE_MS,
      onComplete: () => banner.destroy(),
    });
  }
}

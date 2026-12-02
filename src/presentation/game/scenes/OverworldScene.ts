import { Scene, type GameObjects, type Tilemaps } from "phaser";
import { OVERHEAD_LAYER_PROPERTY } from "@/application/ports/WorldMapDecoder";
import { facedSign } from "@/domain/world/movement";
import { warpAt, type Terrain, type TilePosition, type WorldMap } from "@/domain/world/worldMap";
import type { GameServices } from "../GameServices";
import type { InputController } from "../input/InputController";
import { ASSETS, mapKey } from "../assets";
import { SCREEN_HEIGHT, SCREEN_WIDTH } from "../display";
import {
  FEET_IN_TILE,
  GridWalker,
  playerFrame,
  type ActorRig,
  type StepListener,
} from "../overworld/GridWalker";
import { TILESET } from "../sprites/sheetLayouts";
import { addText } from "../text/pixelFont";
import { DialogBox } from "../ui/DialogBox";
import { addWindow } from "../ui/window";
import { FADE_MS, MAX_FRAME_DELTA_MS, SCENE_KEYS } from "./sceneKeys";

export interface OverworldData {
  readonly mapId: string;
  readonly spawn: string;
}

const LAYER_DEPTH = { ground: 0, overhead: 20 } as const;
const BANNER_DEPTH = 900;
const BANNER_DURATION_MS = 2000;
const BANNER_FADE_MS = 300;

export class OverworldScene extends Scene implements StepListener {
  private world!: WorldMap;
  private walker!: GridWalker;
  private dialog!: DialogBox;
  private transitioning = false;

  constructor(
    private readonly services: GameServices,
    private readonly controls: InputController,
  ) {
    super(SCENE_KEYS.overworld);
  }

  create(data: OverworldData): void {
    this.transitioning = false;
    const key = mapKey(data.mapId);
    const decoded = this.services.worldMaps.decode(data.mapId, this.cache.tilemap.get(key)?.data);
    if (!decoded.ok) {
      throw new Error(`Cannot load map "${data.mapId}":\n${decoded.error.join("\n")}`);
    }
    this.world = decoded.value;

    const spawn = this.world.spawns.get(data.spawn);
    if (!spawn) throw new Error(`Map "${data.mapId}" has no spawn "${data.spawn}"`);

    const tilemap = this.make.tilemap({ key });
    this.createLayers(tilemap);

    const rig: ActorRig = {
      shadow: this.add.image(0, 0, ASSETS.shadow.key),
      body: this.add.sprite(0, 0, ASSETS.player.key, playerFrame(spawn.facing)),
      grass: this.add.image(0, 0, ASSETS.tileFrames.key, TILESET.frames.tallGrassFront),
    };
    this.walker = new GridWalker(rig, this.world, spawn, spawn.facing, this);
    this.dialog = new DialogBox(this);

    this.setUpCamera(tilemap, rig.body);
    this.showMapName();
    this.cameras.main.fadeIn(FADE_MS);
  }

  override update(_time: number, rawDelta: number): void {
    const delta = Math.min(rawDelta, MAX_FRAME_DELTA_MS);
    if (this.dialog.isOpen) {
      this.dialog.update(delta, this.controls);
      return;
    }

    this.walker.update(delta, this.controls, this.transitioning);
    if (this.transitioning || this.walker.isMoving || !this.controls.justPressed("a")) return;

    const sign = facedSign(this.world, this.walker.position, this.walker.facing);
    if (sign) this.dialog.open(sign.text);
  }

  onStepFinished(position: TilePosition, _terrain: Terrain): void {
    const warp = warpAt(this.world, position.x, position.y);
    if (!warp) return;
    this.transitioning = true;
    this.cameras.main.fadeOut(FADE_MS);
    this.cameras.main.once("camerafadeoutcomplete", () => {
      const next: OverworldData = { mapId: warp.targetMapId, spawn: warp.targetSpawn };
      this.scene.restart(next);
    });
  }

  private createLayers(tilemap: Tilemaps.Tilemap): void {
    const tileset = tilemap.addTilesetImage(TILESET.name, ASSETS.tileset.key);
    if (!tileset) throw new Error(`Tileset "${TILESET.name}" missing from map`);
    for (const layer of tilemap.layers) {
      const depth = isOverhead(layer) ? LAYER_DEPTH.overhead : LAYER_DEPTH.ground;
      tilemap.createLayer(layer.name, tileset)?.setDepth(depth);
    }
  }

  /** Small maps are centred; large maps scroll with the player, clamped to their edges. */
  private setUpCamera(tilemap: Tilemaps.Tilemap, target: GameObjects.Sprite): void {
    const axis = (mapSize: number, screenSize: number) =>
      mapSize >= screenSize
        ? { offset: 0, size: mapSize }
        : { offset: -Math.floor((screenSize - mapSize) / 2), size: screenSize };
    const x = axis(tilemap.widthInPixels, SCREEN_WIDTH);
    const y = axis(tilemap.heightInPixels, SCREEN_HEIGHT);
    // Followed point is the feet; offset so the camera centres on the player's tile instead.
    const feetBelowTileCentre = FEET_IN_TILE.y - TILESET.tileSize / 2;

    this.cameras.main
      .setBounds(x.offset, y.offset, x.size, y.size)
      .startFollow(target, true)
      .setFollowOffset(0, feetBelowTileCentre);
  }

  private showMapName(): void {
    const label = addText(this, 18, 16, this.world.name);
    const panel = addWindow(this, 6, 6, Math.ceil(label.width) + 24, 32);
    const banner = this.add
      .container(0, 0, [panel, label])
      .setScrollFactor(0)
      .setDepth(BANNER_DEPTH);
    this.tweens.add({
      targets: banner,
      alpha: 0,
      delay: BANNER_DURATION_MS,
      duration: BANNER_FADE_MS,
      onComplete: () => banner.destroy(),
    });
  }
}

/** Phaser keeps Tiled layer properties as untyped data, so narrow them before reading. */
function isOverhead(layer: Tilemaps.LayerData): boolean {
  const properties: unknown = layer.properties;
  return (
    Array.isArray(properties) &&
    properties.some(
      (property: unknown) =>
        typeof property === "object" &&
        property !== null &&
        "name" in property &&
        "value" in property &&
        property.name === OVERHEAD_LAYER_PROPERTY &&
        property.value === true,
    )
  );
}

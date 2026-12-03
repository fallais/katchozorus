import { BlendModes, type GameObjects, type Scene } from "phaser";
import { ASSETS } from "../assets";
import { LIGHT_SPRITE, TILESET } from "../sprites/sheetLayouts";
import { flicker, PLAYER_LIGHT_REACH, type LightSource } from "./lights";

const SHADE = { color: 0x07060b, alpha: 0.84 } as const;
/** Above actors and overhead tiles, below banners and dialogs. */
const DARKNESS_DEPTH = 100;
/** Lights waver at this pace; the overlay is also redrawn whenever the player moves. */
const REDRAW_MS = 90;

const tileCentre = (tile: number): number => tile * TILESET.tileSize + TILESET.tileSize / 2;

/** A map-sized veil of darkness with holes where light falls: torches, fires and the player. */
export class Darkness {
  private readonly veil: GameObjects.RenderTexture;
  private readonly stampConfig = { scale: 1, blendMode: BlendModes.ERASE };
  private elapsedMs = 0;
  private sinceRedrawMs = REDRAW_MS;
  private lastX = Number.NaN;
  private lastY = Number.NaN;

  constructor(
    scene: Scene,
    widthInPixels: number,
    heightInPixels: number,
    private readonly lights: readonly LightSource[],
  ) {
    this.veil = scene.add
      .renderTexture(0, 0, widthInPixels, heightInPixels)
      .setOrigin(0, 0)
      .setDepth(DARKNESS_DEPTH);
    // Past the map's edges there is nothing to light, so the view beyond them matches the veil.
    scene.cameras.main.setBackgroundColor(SHADE.color);
  }

  /** `playerX`/`playerY` is where the player's own light is centred, in map pixels. */
  update(deltaMs: number, playerX: number, playerY: number): void {
    this.elapsedMs += deltaMs;
    this.sinceRedrawMs += deltaMs;
    const moved = playerX !== this.lastX || playerY !== this.lastY;
    if (!moved && this.sinceRedrawMs < REDRAW_MS) return;
    this.sinceRedrawMs = 0;
    this.lastX = playerX;
    this.lastY = playerY;

    this.veil.clear().fill(SHADE.color, SHADE.alpha);
    for (let index = 0; index < this.lights.length; index += 1) {
      const light = this.lights[index];
      if (light === undefined) continue;
      const reach = flicker(light.reach, index, this.elapsedMs);
      this.cut(tileCentre(light.x), tileCentre(light.y), reach);
    }
    this.cut(playerX, playerY, PLAYER_LIGHT_REACH);
    this.veil.render();
  }

  private cut(x: number, y: number, reachInTiles: number): void {
    this.stampConfig.scale = (reachInTiles * TILESET.tileSize) / LIGHT_SPRITE.radius;
    this.veil.stamp(ASSETS.light.key, undefined, Math.round(x), Math.round(y), this.stampConfig);
  }
}

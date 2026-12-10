import type { GameObjects, Scene } from "phaser";
import type { Region } from "@/domain/world/continent";
import type { TilePosition, Warp } from "@/domain/world/worldMap";
import { worldMapKey } from "../assets";
import { UI_COLORS } from "../ui/colors";
import { addWindow } from "../ui/window";
import { MINIMAP_TILES, minimapOrigin } from "./minimapView";

/** Screen pixels per map tile. */
const SCALE = 2;
const PADDING = 5;
const MARGIN = 6;
const INNER = { width: MINIMAP_TILES.width * SCALE, height: MINIMAP_TILES.height * SCALE } as const;
const OUTER = { width: INNER.width + 2 * PADDING, height: INNER.height + 2 * PADDING } as const;
/** Below the region banner, above everything on the map. */
const MINIMAP_DEPTH = 850;
const MARKER_SIZE = 4;

interface PlaceMarker {
  /** In region tiles. */
  readonly x: number;
  readonly y: number;
  readonly dot: GameObjects.Rectangle;
}

/**
 * The region around the player in a corner of the screen, cut from the continent's world map,
 * with the player, the ways out of the map and the places to rest marked.
 */
export class Minimap {
  private readonly panel: GameObjects.Container;
  private readonly image: GameObjects.Image;
  private readonly player: GameObjects.Rectangle;
  private readonly places: readonly PlaceMarker[];
  private shownX = Number.NaN;
  private shownY = Number.NaN;

  constructor(
    scene: Scene,
    continentId: string,
    private readonly region: Region,
    warps: readonly Warp[],
    rests: readonly TilePosition[],
  ) {
    const marker = (color: number): GameObjects.Rectangle =>
      scene.add
        .rectangle(0, 0, MARKER_SIZE, MARKER_SIZE, color)
        .setOrigin(0, 0)
        .setStrokeStyle(1, UI_COLORS.ink);
    this.image = scene.add.image(0, 0, worldMapKey(continentId)).setOrigin(0, 0).setScale(SCALE);
    this.places = [
      ...warps.map((warp) => ({
        x: warp.x + Math.floor(warp.width / 2),
        y: warp.y + Math.floor(warp.height / 2),
        dot: marker(UI_COLORS.hpMid),
      })),
      ...rests.map((rest) => ({ x: rest.x, y: rest.y, dot: marker(UI_COLORS.xp) })),
    ];
    this.player = marker(UI_COLORS.hpLow);
    this.panel = scene.add
      .container(0, 0, [
        addWindow(scene, 0, 0, OUTER.width, OUTER.height),
        this.image,
        ...this.places.map((place) => place.dot),
        this.player,
      ])
      .setScrollFactor(0)
      .setDepth(MINIMAP_DEPTH);
  }

  /** Keeps the minimap in the top-right corner of a view `viewWidth` pixels wide. */
  place(viewWidth: number): void {
    this.panel.setPosition(viewWidth - OUTER.width - MARGIN, MARGIN);
  }

  /** Redraws around the player's tile; cheap to call every step, it skips unchanged tiles. */
  show(at: TilePosition): void {
    if (at.x === this.shownX && at.y === this.shownY) return;
    this.shownX = at.x;
    this.shownY = at.y;
    const origin = minimapOrigin(this.region, at);
    this.image
      .setCrop(origin.x, origin.y, MINIMAP_TILES.width, MINIMAP_TILES.height)
      .setPosition(PADDING - origin.x * SCALE, PADDING - origin.y * SCALE);
    // Region tiles relative to the view's corner, which is in continent tiles.
    const left = origin.x - this.region.x;
    const top = origin.y - this.region.y;
    this.mark(this.player, at.x - left, at.y - top);
    for (const place of this.places) this.mark(place.dot, place.x - left, place.y - top);
  }

  /** Puts a marker centred on a view tile, hiding it when the tile is out of view. */
  private mark(dot: GameObjects.Rectangle, x: number, y: number): void {
    const inView = x >= 0 && y >= 0 && x < MINIMAP_TILES.width && y < MINIMAP_TILES.height;
    dot.setVisible(inView);
    if (!inView) return;
    const offset = Math.floor((MARKER_SIZE - SCALE) / 2);
    dot.setPosition(PADDING + x * SCALE - offset, PADDING + y * SCALE - offset);
  }
}

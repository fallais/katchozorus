import { Scene, type GameObjects } from "phaser";
import { catalog } from "@/content/catalog";
import { WORLD } from "@/content/world";
import {
  continentOf,
  onContinent,
  regionOf,
  type Continent,
  type Region,
} from "@/domain/world/continent";
import type { Direction } from "@/domain/world/direction";
import type { TilePosition } from "@/domain/world/worldMap";
import { levelRange } from "@/domain/world/encounter";
import { worldMapKey } from "../assets";
import { MAX_VIEW_SCALE, SCREEN_HEIGHT, SCREEN_WIDTH } from "../display";
import { controlHints } from "../i18n/controlHints";
import { t } from "../i18n/language";
import type { InputController } from "../input/InputController";
import type { SessionStore } from "../SessionStore";
import { FONT_LAYOUT, MAP_ARROWS } from "../text/fontLayout";
import { addText } from "../text/pixelFont";
import { UI_COLORS } from "../ui/colors";
import { centreStage } from "../ui/stage";
import { addWindow } from "../ui/window";
import {
  clampScroll,
  scrollToShow,
  worldMapViewport,
  type Size,
  type WorldMapViewport,
} from "../worldMap/worldMapView";
import { SCENE_KEYS } from "./sceneKeys";
import { START_MENU } from "./menu/StartMenuScene";

export interface WorldMapData {
  /** The start menu reopens after the map when it was opened from there. */
  readonly returnTo: "overworld" | "menu";
  /** The continent to show, among those visited; the player's own when absent. */
  readonly continentId?: string;
}

const FRAME = { top: 28, bottom: 34, side: 12, padding: 6 } as const;
/** The highest zoom the map is drawn at, even when it would fit larger. */
const MAX_SCALE = 4;
const PAN_TILES_PER_SECOND = 90;
const PAN_STEPS: Readonly<Record<Direction, readonly [number, number]>> = {
  up: [0, -1],
  down: [0, 1],
  left: [-1, 0],
  right: [1, 0],
};

const MARKER_BLINK_MS = 400;
const LABEL_DEPTH = 10;
const MARKER_DEPTH = LABEL_DEPTH + 2;
const OUTLINE_OFFSETS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
] as const;

/** Text drawn over the map, kept where it belongs on the map as it pans. */
interface MapLabel {
  readonly parts: readonly {
    readonly text: GameObjects.BitmapText;
    readonly dx: number;
    readonly dy: number;
  }[];
  /** In map pixels at the viewport's zoom, from the continent's top-left corner. */
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

/**
 * The player's continent from above, with every region named and the player's position marked. A
 * continent too wide to show whole at a readable zoom pans with the direction buttons, starting
 * centred on the player. A turns to the next continent the player has been to; the others stay
 * hidden.
 */
export class WorldMapScene extends Scene {
  private returnTo: WorldMapData["returnTo"] = "overworld";
  private continentId: string | null = null;
  /** The continent A turns to, when the player has been to more than one. */
  private nextContinentId: string | null = null;
  private marker: GameObjects.Graphics | null = null;
  private markerAt: TilePosition | null = null;
  private image: GameObjects.Image | null = null;
  private labels: MapLabel[] = [];
  private arrows: Readonly<Record<Direction, GameObjects.BitmapText>> | null = null;
  private viewport: WorldMapViewport | null = null;
  private continentSize: Size = { width: 0, height: 0 };
  private scroll: TilePosition = { x: 0, y: 0 };
  /** Where panning has got to, between whole tiles. */
  private panX = 0;
  private panY = 0;
  private elapsed = 0;

  constructor(
    private readonly controls: InputController,
    private readonly sessions: SessionStore,
  ) {
    super(SCENE_KEYS.worldMap);
  }

  init(data: WorldMapData): void {
    this.returnTo = data.returnTo;
    this.continentId = data.continentId ?? null;
  }

  create(): void {
    centreStage(this);
    this.elapsed = 0;
    this.labels = [];
    // The paused overworld would show around the stage on wide views, so cover all of it.
    this.add
      .rectangle(
        SCREEN_WIDTH / 2,
        SCREEN_HEIGHT / 2,
        SCREEN_WIDTH * MAX_VIEW_SCALE,
        SCREEN_HEIGHT * MAX_VIEW_SCALE,
        UI_COLORS.background,
      )
      .setOrigin(0.5, 0.5);

    const { player, continents: visited } = this.sessions.current.data;
    const home = continentOf(WORLD, player.mapId);
    if (home === undefined) {
      throw new Error(`Map "${player.mapId}" is not a region of any continent`);
    }
    const atlas = WORLD.continents.filter(
      (candidate) => candidate === home || visited.includes(candidate.id),
    );
    const continent = atlas.find((candidate) => candidate.id === this.continentId) ?? home;
    const next = atlas[(atlas.indexOf(continent) + 1) % atlas.length];
    this.nextContinentId = next === undefined || next === continent ? null : next.id;
    this.continentSize = { width: continent.width, height: continent.height };
    const inset = FRAME.side + FRAME.padding;
    const viewport = worldMapViewport(
      this.continentSize,
      {
        x: inset,
        y: FRAME.top + FRAME.padding,
        width: SCREEN_WIDTH - 2 * inset,
        height: SCREEN_HEIGHT - FRAME.top - FRAME.bottom - 2 * FRAME.padding,
      },
      MAX_SCALE,
    );
    this.viewport = viewport;
    const shownWidth = viewport.columns * viewport.scale;
    const shownHeight = viewport.rows * viewport.scale;

    const heading = t().worldMap.title(continent.name, continent.periods);
    const title = addText(this, 0, 8, heading, UI_COLORS.paper);
    title.setX(Math.floor((SCREEN_WIDTH - title.width) / 2));
    addWindow(
      this,
      viewport.x - FRAME.padding,
      viewport.y - FRAME.padding,
      shownWidth + 2 * FRAME.padding,
      shownHeight + 2 * FRAME.padding,
    );
    this.image = this.add
      .image(0, 0, worldMapKey(continent.id))
      .setOrigin(0, 0)
      .setScale(viewport.scale);
    this.labels = continent.regions.map((region) => this.labelRegion(viewport.scale, region));
    this.arrows = this.addArrows(viewport, shownWidth, shownHeight);

    const footerY = viewport.y + shownHeight + FRAME.padding + 8;
    const here = regionOf(continent, player.mapId);
    if (here !== undefined) {
      addText(this, viewport.x, footerY, t().worldMap.youAreHere(here.name), UI_COLORS.paper);
    }
    if (next !== undefined && next !== continent) this.addSwitchHint(next, viewport, footerY);
    this.markerAt = continent === home ? onContinent(continent, player.mapId, player) : null;
    this.marker = this.markerAt === null ? null : this.addMarker();
    this.scroll =
      this.markerAt === null
        ? { x: 0, y: 0 }
        : scrollToShow(this.markerAt, viewport, this.continentSize);
    this.panX = this.scroll.x;
    this.panY = this.scroll.y;
    this.layoutView();
  }

  override update(_time: number, rawDelta: number): void {
    this.elapsed += rawDelta;
    const { controls } = this;
    if (this.nextContinentId !== null && controls.justPressed("a")) {
      const data: WorldMapData = { returnTo: this.returnTo, continentId: this.nextContinentId };
      this.scene.restart(data);
      return;
    }
    if (controls.justPressed("b") || controls.confirmPressed() || controls.justPressed("map")) {
      this.close();
      return;
    }
    this.pan(controls.heldDirection(), rawDelta);
    this.marker?.setVisible(
      this.markerInView() && Math.floor(this.elapsed / MARKER_BLINK_MS) % 2 === 0,
    );
  }

  private close(): void {
    if (this.returnTo === "menu") this.scene.launch(SCENE_KEYS.menu, START_MENU);
    else this.scene.resume(SCENE_KEYS.overworld);
    this.scene.stop();
  }

  private pan(direction: Direction | null, delta: number): void {
    const { viewport } = this;
    if (direction === null || viewport === null) {
      this.panX = this.scroll.x;
      this.panY = this.scroll.y;
      return;
    }
    const step = (PAN_TILES_PER_SECOND * delta) / 1000;
    const [dx, dy] = PAN_STEPS[direction];
    const maxX = this.continentSize.width - viewport.columns;
    const maxY = this.continentSize.height - viewport.rows;
    this.panX = Math.min(Math.max(this.panX + dx * step, 0), maxX);
    this.panY = Math.min(Math.max(this.panY + dy * step, 0), maxY);
    const next = clampScroll({ x: this.panX, y: this.panY }, viewport, this.continentSize);
    if (next.x === this.scroll.x && next.y === this.scroll.y) return;
    this.scroll = next;
    this.layoutView();
  }

  /** Crops the map to the viewport and moves every label and the marker with it. */
  private layoutView(): void {
    const { viewport, image, scroll } = this;
    if (viewport === null || image === null) return;
    const { scale, columns, rows } = viewport;
    image
      .setCrop(scroll.x, scroll.y, columns, rows)
      .setPosition(viewport.x - scroll.x * scale, viewport.y - scroll.y * scale);
    const left = scroll.x * scale;
    const top = scroll.y * scale;
    const right = left + columns * scale;
    const bottom = top + rows * scale;
    for (const label of this.labels) {
      const shown =
        label.left >= left && label.right <= right && label.top >= top && label.bottom <= bottom;
      for (const { text, dx, dy } of label.parts) {
        text.setVisible(shown).setPosition(viewport.x - left + dx, viewport.y - top + dy);
      }
    }
    if (this.marker !== null && this.markerAt !== null) {
      this.marker.setPosition(
        viewport.x + (this.markerAt.x - scroll.x) * scale + Math.floor(scale / 2),
        viewport.y + (this.markerAt.y - scroll.y) * scale + Math.floor(scale / 2),
      );
    }
    if (this.arrows !== null) {
      this.arrows.left.setVisible(scroll.x > 0);
      this.arrows.right.setVisible(scroll.x < this.continentSize.width - columns);
      this.arrows.up.setVisible(scroll.y > 0);
      this.arrows.down.setVisible(scroll.y < this.continentSize.height - rows);
    }
  }

  private markerInView(): boolean {
    const { viewport, markerAt, scroll } = this;
    if (viewport === null || markerAt === null) return false;
    return (
      markerAt.x >= scroll.x &&
      markerAt.y >= scroll.y &&
      markerAt.x < scroll.x + viewport.columns &&
      markerAt.y < scroll.y + viewport.rows
    );
  }

  /** The region's name and its wild creatures' levels, outlined so they read over any terrain. */
  private labelRegion(scale: number, region: Region): MapLabel {
    const table = catalog.encounterTable(region.mapId);
    const range = table === undefined ? null : levelRange(table);
    const lines =
      range === null ? [region.name] : [region.name, t().worldMap.levels(range.min, range.max)];
    const centreX = (region.x + region.width / 2) * scale;
    const top =
      (region.y + region.height / 2) * scale -
      Math.floor((lines.length * FONT_LAYOUT.lineHeight) / 2);
    const parts: MapLabel["parts"][number][] = [];
    let left = Infinity;
    let right = -Infinity;
    lines.forEach((line, index) => {
      const dy = top + index * FONT_LAYOUT.lineHeight;
      const text = addText(this, 0, 0, line, UI_COLORS.paper).setDepth(LABEL_DEPTH + 1);
      const dx = Math.floor(centreX - text.width / 2);
      left = Math.min(left, dx - 1);
      right = Math.max(right, dx + text.width + 1);
      parts.push({ text, dx, dy });
      for (const [ox, oy] of OUTLINE_OFFSETS) {
        const outline = addText(this, 0, 0, line, UI_COLORS.ink).setDepth(LABEL_DEPTH);
        parts.push({ text: outline, dx: dx + ox, dy: dy + oy });
      }
    });
    const bottom = top + lines.length * FONT_LAYOUT.lineHeight + 1;
    return { parts, left, right, top: top - 1, bottom };
  }

  /** Arrows on the frame's sides, shown while there is more map that way. */
  private addArrows(
    viewport: WorldMapViewport,
    shownWidth: number,
    shownHeight: number,
  ): Readonly<Record<Direction, GameObjects.BitmapText>> {
    const middleX = viewport.x + Math.floor(shownWidth / 2);
    const middleY = viewport.y + Math.floor(shownHeight / 2);
    const arrow = (glyph: string, x: number, y: number) =>
      addText(this, x, y, glyph, UI_COLORS.paper).setDepth(MARKER_DEPTH).setOrigin(0.5, 0.5);
    return {
      left: arrow(MAP_ARROWS.left, viewport.x - FRAME.padding - 5, middleY),
      right: arrow(MAP_ARROWS.right, viewport.x + shownWidth + FRAME.padding + 5, middleY),
      up: arrow(MAP_ARROWS.up, middleX, viewport.y - FRAME.padding - 7),
      down: arrow(MAP_ARROWS.down, middleX, viewport.y + shownHeight + FRAME.padding + 7),
    };
  }

  /** Names the continent A turns to, at the right end of the line under the map. */
  private addSwitchHint(next: Continent, viewport: WorldMapViewport, y: number): void {
    const hint = addText(this, 0, y, controlHints([["a", next.name]]), UI_COLORS.paper);
    hint.setX(viewport.x + viewport.columns * viewport.scale - hint.width);
  }

  private addMarker(): GameObjects.Graphics {
    return this.add
      .graphics()
      .fillStyle(UI_COLORS.ink)
      .fillRect(-4, -4, 9, 9)
      .fillStyle(UI_COLORS.hpLow)
      .fillRect(-3, -3, 7, 7)
      .fillStyle(UI_COLORS.paperLight)
      .fillRect(-1, -1, 3, 3)
      .setDepth(MARKER_DEPTH);
  }
}

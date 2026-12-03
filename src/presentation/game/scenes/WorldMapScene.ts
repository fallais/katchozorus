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
import { levelRange } from "@/domain/world/encounter";
import { worldMapKey } from "../assets";
import { MAX_VIEW_SCALE, SCREEN_HEIGHT, SCREEN_WIDTH } from "../display";
import { t } from "../i18n/language";
import type { InputController } from "../input/InputController";
import type { SessionStore } from "../SessionStore";
import { FONT_LAYOUT } from "../text/fontLayout";
import { addText } from "../text/pixelFont";
import { UI_COLORS } from "../ui/colors";
import { centreStage } from "../ui/stage";
import { addWindow } from "../ui/window";
import { SCENE_KEYS } from "./sceneKeys";

export interface WorldMapData {
  /** The start menu reopens after the map when it was opened from there. */
  readonly returnTo: "overworld" | "menu";
}

const FRAME = { top: 28, bottom: 34, side: 12, padding: 6 } as const;

interface MapLayout {
  readonly scale: number;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

/** The map is one pixel per tile, so it is zoomed by a whole number to stay crisp. */
function layoutFor(continent: Continent): MapLayout {
  const scale = Math.max(
    1,
    Math.floor(
      Math.min(
        (SCREEN_WIDTH - 2 * (FRAME.side + FRAME.padding)) / continent.width,
        (SCREEN_HEIGHT - FRAME.top - FRAME.bottom - 2 * FRAME.padding) / continent.height,
      ),
    ),
  );
  return {
    scale,
    width: continent.width * scale,
    height: continent.height * scale,
    x: Math.floor((SCREEN_WIDTH - continent.width * scale) / 2),
    y: FRAME.top + FRAME.padding,
  };
}

const MARKER_BLINK_MS = 400;
const LABEL_DEPTH = 10;
const MARKER_DEPTH = LABEL_DEPTH + 2;
const OUTLINE_OFFSETS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
] as const;

/** The player's continent from above, with every region named and the player's position marked. */
export class WorldMapScene extends Scene {
  private returnTo: WorldMapData["returnTo"] = "overworld";
  private marker: GameObjects.Graphics | null = null;
  private elapsed = 0;

  constructor(
    private readonly controls: InputController,
    private readonly sessions: SessionStore,
  ) {
    super(SCENE_KEYS.worldMap);
  }

  init(data: WorldMapData): void {
    this.returnTo = data.returnTo;
  }

  create(): void {
    centreStage(this);
    this.elapsed = 0;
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

    const { player } = this.sessions.current.data;
    const continent = continentOf(WORLD, player.mapId);
    if (continent === undefined) {
      throw new Error(`Map "${player.mapId}" is not a region of any continent`);
    }
    const layout = layoutFor(continent);
    const heading = t().worldMap.title(continent.name, continent.period);
    const title = addText(this, 0, 8, heading, UI_COLORS.paper);
    title.setX(Math.floor((SCREEN_WIDTH - title.width) / 2));
    addWindow(
      this,
      layout.x - FRAME.padding,
      layout.y - FRAME.padding,
      layout.width + 2 * FRAME.padding,
      layout.height + 2 * FRAME.padding,
    );
    this.add
      .image(layout.x, layout.y, worldMapKey(continent.id))
      .setOrigin(0, 0)
      .setScale(layout.scale);
    for (const region of continent.regions) this.labelRegion(layout, region);

    const here = regionOf(continent, player.mapId);
    if (here !== undefined) {
      addText(
        this,
        layout.x,
        layout.y + layout.height + FRAME.padding + 8,
        t().worldMap.youAreHere(here.name),
        UI_COLORS.paper,
      );
    }
    this.marker = this.addMarker(layout, continent, player.mapId, player);
  }

  override update(_time: number, rawDelta: number): void {
    this.elapsed += rawDelta;
    this.marker?.setVisible(Math.floor(this.elapsed / MARKER_BLINK_MS) % 2 === 0);
    const { controls } = this;
    if (
      controls.justPressed("b") ||
      controls.justPressed("a") ||
      controls.justPressed("start") ||
      controls.justPressed("map")
    ) {
      this.close();
    }
  }

  private close(): void {
    if (this.returnTo === "menu") this.scene.launch(SCENE_KEYS.menu);
    else this.scene.resume(SCENE_KEYS.overworld);
    this.scene.stop();
  }

  /** The region's name and its wild creatures' levels, outlined so they read over any terrain. */
  private labelRegion(layout: MapLayout, region: Region): void {
    const table = catalog.encounterTable(region.mapId);
    const range = table === undefined ? null : levelRange(table);
    const lines =
      range === null ? [region.name] : [region.name, t().worldMap.levels(range.min, range.max)];
    const centreX = layout.x + (region.x + region.width / 2) * layout.scale;
    const top =
      layout.y +
      (region.y + region.height / 2) * layout.scale -
      Math.floor((lines.length * FONT_LAYOUT.lineHeight) / 2);
    lines.forEach((line, index) => {
      const y = top + index * FONT_LAYOUT.lineHeight;
      const text = addText(this, 0, y, line, UI_COLORS.paper).setDepth(LABEL_DEPTH + 1);
      const x = Math.floor(centreX - text.width / 2);
      text.setX(x);
      for (const [dx, dy] of OUTLINE_OFFSETS) {
        addText(this, x + dx, y + dy, line, UI_COLORS.ink).setDepth(LABEL_DEPTH);
      }
    });
  }

  private addMarker(
    layout: MapLayout,
    continent: Continent,
    mapId: string,
    position: { readonly x: number; readonly y: number },
  ): GameObjects.Graphics | null {
    const spot = onContinent(continent, mapId, position);
    if (spot === null) return null;
    const x = layout.x + spot.x * layout.scale + Math.floor(layout.scale / 2);
    const y = layout.y + spot.y * layout.scale + Math.floor(layout.scale / 2);
    return this.add
      .graphics({ x, y })
      .fillStyle(UI_COLORS.ink)
      .fillRect(-4, -4, 9, 9)
      .fillStyle(UI_COLORS.hpLow)
      .fillRect(-3, -3, 7, 7)
      .fillStyle(UI_COLORS.paperLight)
      .fillRect(-1, -1, 3, 3)
      .setDepth(MARKER_DEPTH);
  }
}

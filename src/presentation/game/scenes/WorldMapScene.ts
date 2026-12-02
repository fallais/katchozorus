import { Scene, type GameObjects } from "phaser";
import { catalog } from "@/content/catalog";
import { WORLD_ATLAS } from "@/content/worldAtlas";
import { atlasZone, onAtlas, type AtlasZone } from "@/domain/world/atlas";
import { levelRange } from "@/domain/world/encounter";
import { ASSETS } from "../assets";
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
/** The map is one pixel per tile, so it is zoomed by a whole number to stay crisp. */
const MAP_SCALE = Math.floor(
  Math.min(
    (SCREEN_WIDTH - 2 * (FRAME.side + FRAME.padding)) / WORLD_ATLAS.width,
    (SCREEN_HEIGHT - FRAME.top - FRAME.bottom - 2 * FRAME.padding) / WORLD_ATLAS.height,
  ),
);
const MAP = {
  width: WORLD_ATLAS.width * MAP_SCALE,
  height: WORLD_ATLAS.height * MAP_SCALE,
  x: Math.floor((SCREEN_WIDTH - WORLD_ATLAS.width * MAP_SCALE) / 2),
  y: FRAME.top + FRAME.padding,
} as const;
const MARKER_BLINK_MS = 400;
const LABEL_DEPTH = 10;
const MARKER_DEPTH = LABEL_DEPTH + 2;
const OUTLINE_OFFSETS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
] as const;

/** The continent from above, with every zone named and the player's position marked. */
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

    const title = addText(this, 0, 8, t().worldMap.title, UI_COLORS.paper);
    title.setX(Math.floor((SCREEN_WIDTH - title.width) / 2));
    addWindow(
      this,
      MAP.x - FRAME.padding,
      MAP.y - FRAME.padding,
      MAP.width + 2 * FRAME.padding,
      MAP.height + 2 * FRAME.padding,
    );
    this.add.image(MAP.x, MAP.y, ASSETS.worldMap.key).setOrigin(0, 0).setScale(MAP_SCALE);
    for (const zone of WORLD_ATLAS.zones) this.labelZone(zone);

    const { player } = this.sessions.current.data;
    const here = atlasZone(WORLD_ATLAS, player.mapId);
    const where = addText(
      this,
      MAP.x,
      MAP.y + MAP.height + FRAME.padding + 8,
      here === undefined ? "" : t().worldMap.youAreHere(here.name),
      UI_COLORS.paper,
    );
    where.setVisible(here !== undefined);
    this.marker = this.addMarker(player.mapId, player);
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

  /** The zone's name and its wild creatures' levels, outlined so they read over any terrain. */
  private labelZone(zone: AtlasZone): void {
    const table = catalog.encounterTable(zone.mapId);
    const range = table === undefined ? null : levelRange(table);
    const lines =
      range === null ? [zone.name] : [zone.name, t().worldMap.levels(range.min, range.max)];
    const centreX = MAP.x + (zone.x + zone.width / 2) * MAP_SCALE;
    const top =
      MAP.y +
      (zone.y + zone.height / 2) * MAP_SCALE -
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
    mapId: string,
    position: { readonly x: number; readonly y: number },
  ): GameObjects.Graphics | null {
    const spot = onAtlas(WORLD_ATLAS, mapId, position);
    if (spot === null) return null;
    const x = MAP.x + spot.x * MAP_SCALE + Math.floor(MAP_SCALE / 2);
    const y = MAP.y + spot.y * MAP_SCALE + Math.floor(MAP_SCALE / 2);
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

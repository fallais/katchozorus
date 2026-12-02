import { GameObjects, type Scene } from "phaser";
import { ASSETS } from "../assets";
import { UI_COLORS } from "../ui/colors";
import { FONT_LAYOUT } from "./fontLayout";

export const FONT_KEY = "font-pixel";

interface BitmapFontCacheEntry {
  readonly data: unknown;
  readonly texture: string;
  readonly frame: string | null;
}

const isCacheEntry = (value: unknown): value is BitmapFontCacheEntry =>
  typeof value === "object" && value !== null && "data" in value && "texture" in value;

export function registerPixelFont(scene: Scene): void {
  if (scene.cache.bitmapFont.exists(FONT_KEY)) return;
  const parsed: unknown = GameObjects.RetroFont.Parse(scene, {
    image: ASSETS.font.key,
    width: FONT_LAYOUT.cellWidth,
    height: FONT_LAYOUT.cellHeight,
    chars: FONT_LAYOUT.chars,
    charsPerRow: FONT_LAYOUT.charsPerRow,
    "offset.x": 0,
    "offset.y": 0,
    "spacing.x": 0,
    "spacing.y": 0,
    lineSpacing: FONT_LAYOUT.lineHeight - FONT_LAYOUT.cellHeight,
  });
  // Phaser 4.2 declares font data as the return type but actually returns a whole cache entry.
  const entry = isCacheEntry(parsed)
    ? parsed
    : { data: parsed, texture: ASSETS.font.key, frame: null };
  scene.cache.bitmapFont.add(FONT_KEY, entry);
}

export function addText(
  scene: Scene,
  x: number,
  y: number,
  text: string,
  color: number = UI_COLORS.ink,
): GameObjects.BitmapText {
  return scene.add.bitmapText(x, y, FONT_KEY, text).setTint(color);
}

import {
  QUEST_MARKER_SHEET,
  type QuestMarker,
} from "../../src/presentation/game/sprites/sheetLayouts";
import { outline, shadeVolume } from "./painter";
import { hex, PixelImage } from "./pixelImage";

const EXCLAMATION = [
  ".XXXX.",
  "XXXXXX",
  "XXXXXX",
  "XXXXXX",
  ".XXXX.",
  ".XXXX.",
  ".XXXX.",
  "..XX..",
  "..XX..",
  "......",
  ".XXXX.",
  "XXXXXX",
  ".XXXX.",
];

const QUESTION = [
  "..XXXXXX..",
  ".XXXXXXXX.",
  "XXXX..XXXX",
  "XXX....XXX",
  "......XXXX",
  ".....XXXX.",
  "....XXXX..",
  "....XXX...",
  "....XXX...",
  "..........",
  "....XXX...",
  "...XXXXX..",
  "....XXX...",
];

const GOLD = hex("#f0c030");
const STONE = hex("#b8b4a8");

const GLYPHS: Readonly<
  Record<QuestMarker, { readonly rows: readonly string[]; readonly color: ReturnType<typeof hex> }>
> = {
  offer: { rows: EXCLAMATION, color: GOLD },
  ready: { rows: QUESTION, color: GOLD },
  pending: { rows: QUESTION, color: STONE },
};

/** Floats over characters' heads: gold when they have something for the player, grey while waiting. */
export function drawQuestMarkers(): PixelImage {
  const { frameWidth, frameHeight, frames } = QUEST_MARKER_SHEET;
  const sheet = new PixelImage(frameWidth * Object.keys(frames).length, frameHeight);
  for (const [marker, column] of Object.entries(frames) as [QuestMarker, number][]) {
    const { rows, color } = GLYPHS[marker];
    const image = new PixelImage(frameWidth, frameHeight);
    const left = Math.floor((frameWidth - (rows[0]?.length ?? 0)) / 2);
    const top = Math.floor((frameHeight - rows.length) / 2);
    rows.forEach((row, y) => {
      [...row].forEach((cell, x) => {
        if (cell === "X") image.set(left + x, top + y, color);
      });
    });
    shadeVolume(image, { highlightDepth: 1, shadowDepth: 1 });
    outline(image);
    sheet.blit(image, column * frameWidth, 0);
  }
  return sheet;
}

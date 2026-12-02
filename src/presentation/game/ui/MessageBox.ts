import type { GameObjects, Scene } from "phaser";
import { CONTINUE_GLYPH, FONT_LAYOUT } from "../text/fontLayout";
import { addText } from "../text/pixelFont";
import { Typewriter } from "./Typewriter";
import { addWindow } from "./window";

export interface Rect {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

const PADDING_X = 18;
const PADDING_TOP = 16;
const LINE_GAP = 18;
const LINES = 3;

export interface MessageBox {
  readonly container: GameObjects.Container;
  readonly typewriter: Typewriter;
}

/** Three-line text window with a "continue" arrow, used for narration and prompts. */
export function addMessageBox(scene: Scene, { x, y, width, height }: Rect): MessageBox {
  const lines = Array.from({ length: LINES }, (_, i) =>
    addText(scene, x + PADDING_X, y + PADDING_TOP + i * LINE_GAP, ""),
  );
  const arrow = addText(scene, x + width - 24, y + height - 20, CONTINUE_GLYPH);
  const maxChars = Math.floor((width - 2 * PADDING_X) / FONT_LAYOUT.cellWidth);
  return {
    container: scene.add.container(0, 0, [addWindow(scene, x, y, width, height), ...lines, arrow]),
    typewriter: new Typewriter(lines, arrow, maxChars),
  };
}

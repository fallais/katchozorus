import type { GameObjects, Scene } from "phaser";
import type { InputController } from "../input/InputController";
import { SCREEN_HEIGHT, SCREEN_WIDTH } from "../display";
import { addText } from "../text/pixelFont";
import { CONTINUE_GLYPH, FONT_LAYOUT } from "../text/fontLayout";
import { onViewResize, stageOffset } from "./stage";
import { Typewriter } from "./Typewriter";
import { addWindow } from "./window";

const HEIGHT = 76;
const MARGIN = 6;
const PADDING_X = 18;
const FIRST_LINE_Y = 15;
const LINE_GAP = 17;
const LINES_PER_PAGE = 3;
const MAX_CHARS = Math.floor((SCREEN_WIDTH - (MARGIN + PADDING_X) * 2) / FONT_LAYOUT.cellWidth);

/**
 * Bottom-of-screen text box for the overworld, stage-wide and centred along the bottom of the view.
 * Calls `onClose` after the last page.
 */
export class DialogBox {
  private readonly container: GameObjects.Container;
  private readonly typewriter: Typewriter;
  private onClose: (() => void) | null = null;

  constructor(scene: Scene) {
    const top = SCREEN_HEIGHT - HEIGHT - MARGIN;
    const lines = Array.from({ length: LINES_PER_PAGE }, (_, i) =>
      addText(scene, MARGIN + PADDING_X, top + FIRST_LINE_Y + i * LINE_GAP, ""),
    );
    const arrow = addText(
      scene,
      SCREEN_WIDTH - MARGIN - PADDING_X,
      top + HEIGHT - 20,
      CONTINUE_GLYPH,
    );
    this.typewriter = new Typewriter(lines, arrow, MAX_CHARS);
    this.container = scene.add
      .container(0, 0, [
        addWindow(scene, MARGIN, top, SCREEN_WIDTH - MARGIN * 2, HEIGHT),
        ...lines,
        arrow,
      ])
      .setScrollFactor(0)
      .setDepth(1000)
      .setVisible(false);
    const container = this.container;
    onViewResize(scene, () =>
      container.setPosition(stageOffset(scene).x, scene.scale.height - SCREEN_HEIGHT),
    );
  }

  get isOpen(): boolean {
    return this.container.visible;
  }

  open(text: string, onClose?: () => void): void {
    this.onClose = onClose ?? null;
    this.typewriter.start(text);
    this.container.setVisible(true);
  }

  update(delta: number, input: InputController): void {
    if (!this.isOpen || this.typewriter.update(delta, input) !== "done") return;
    this.container.setVisible(false);
    const callback = this.onClose;
    this.onClose = null;
    callback?.();
  }
}

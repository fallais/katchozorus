import type { GameObjects, Scene } from "phaser";
import type { InputController } from "../input/InputController";
import { SCREEN_HEIGHT, SCREEN_WIDTH } from "../display";
import { addText } from "../text/pixelFont";
import { CONTINUE_GLYPH, FONT_LAYOUT } from "../text/fontLayout";
import { paginate, wrapText } from "../text/wrap";
import { addWindow } from "./window";

const HEIGHT = 76;
const MARGIN = 6;
const PADDING_X = 18;
const FIRST_LINE_Y = 15;
const LINE_GAP = 17;
const LINES_PER_PAGE = 3;
const MS_PER_CHAR = 18;
const BLINK_MS = 400;
const MAX_CHARS = Math.floor((SCREEN_WIDTH - (MARGIN + PADDING_X) * 2) / FONT_LAYOUT.cellWidth);

/** Bottom-of-screen text box with a typewriter effect. A or B skips typing, then advances pages. */
export class DialogBox {
  private readonly container: GameObjects.Container;
  private readonly lines: GameObjects.BitmapText[];
  private readonly arrow: GameObjects.BitmapText;
  private pages: string[][] = [];
  private page = 0;
  private revealed = 0;
  private elapsed = 0;
  private onClose: (() => void) | null = null;

  constructor(scene: Scene) {
    const top = SCREEN_HEIGHT - HEIGHT - MARGIN;
    this.lines = Array.from({ length: LINES_PER_PAGE }, (_, i) =>
      addText(scene, MARGIN + PADDING_X, top + FIRST_LINE_Y + i * LINE_GAP, ""),
    );
    this.arrow = addText(
      scene,
      SCREEN_WIDTH - MARGIN - PADDING_X,
      top + HEIGHT - 20,
      CONTINUE_GLYPH,
    );
    this.container = scene.add
      .container(0, 0, [
        addWindow(scene, MARGIN, top, SCREEN_WIDTH - MARGIN * 2, HEIGHT),
        ...this.lines,
        this.arrow,
      ])
      .setScrollFactor(0)
      .setDepth(1000)
      .setVisible(false);
  }

  get isOpen(): boolean {
    return this.container.visible;
  }

  open(text: string, onClose?: () => void): void {
    this.pages = paginate(wrapText(text, MAX_CHARS), LINES_PER_PAGE);
    this.onClose = onClose ?? null;
    this.showPage(0);
    this.container.setVisible(true);
  }

  update(delta: number, input: InputController): void {
    if (!this.isOpen) return;
    const advance = input.justPressed("a") || input.justPressed("b");
    const total = this.pageLength();

    if (this.revealed < total) {
      this.elapsed += delta;
      const next = advance ? total : Math.min(total, Math.floor(this.elapsed / MS_PER_CHAR));
      if (next !== this.revealed) this.reveal(next);
      return;
    }

    const hasMore = this.page < this.pages.length - 1;
    this.elapsed += delta;
    this.arrow.setVisible(hasMore && Math.floor(this.elapsed / BLINK_MS) % 2 === 0);
    if (!advance) return;
    if (hasMore) this.showPage(this.page + 1);
    else this.close();
  }

  private showPage(index: number): void {
    this.page = index;
    this.elapsed = 0;
    this.arrow.setVisible(false);
    this.reveal(0);
  }

  private pageLength(): number {
    let length = 0;
    for (const line of this.pages[this.page] ?? []) length += line.length;
    return length;
  }

  private reveal(count: number): void {
    this.revealed = count;
    let remaining = count;
    const pageLines = this.pages[this.page] ?? [];
    this.lines.forEach((text, i) => {
      const line = pageLines[i] ?? "";
      text.setText(line.slice(0, Math.max(0, remaining)));
      remaining -= line.length;
    });
    if (count === this.pageLength()) this.elapsed = 0;
  }

  private close(): void {
    this.container.setVisible(false);
    const callback = this.onClose;
    this.onClose = null;
    callback?.();
  }
}

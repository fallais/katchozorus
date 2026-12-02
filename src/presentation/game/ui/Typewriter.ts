import type { GameObjects } from "phaser";
import type { InputController } from "../input/InputController";
import { paginate, wrapText } from "../text/wrap";

const MS_PER_CHAR = 16;
const BLINK_MS = 400;

/**
 * Reveals text page by page over a fixed set of line objects.
 * A or B skips the typing, then advances; `update` reports `done` once the last page is confirmed.
 */
export class Typewriter {
  private pages: string[][] = [];
  private page = 0;
  private revealed = 0;
  private elapsed = 0;
  private finished = true;

  constructor(
    private readonly lines: readonly GameObjects.BitmapText[],
    private readonly arrow: GameObjects.BitmapText,
    private readonly maxChars: number,
  ) {}

  start(text: string): void {
    this.pages = paginate(wrapText(text, this.maxChars), this.lines.length);
    this.finished = false;
    this.showPage(0);
  }

  /** Shows text immediately with nothing to confirm, e.g. a prompt next to a menu. */
  showInstantly(text: string): void {
    this.pages = paginate(wrapText(text, this.maxChars), this.lines.length);
    this.finished = true;
    this.page = 0;
    this.reveal(this.pageLength());
    this.arrow.setVisible(false);
  }

  update(delta: number, input: InputController): "typing" | "waiting" | "done" {
    if (this.finished) return "done";
    const advance = input.justPressed("a") || input.justPressed("b");
    const total = this.pageLength();

    if (this.revealed < total) {
      this.elapsed += delta;
      const next = advance ? total : Math.min(total, Math.floor(this.elapsed / MS_PER_CHAR));
      if (next !== this.revealed) this.reveal(next);
      return "typing";
    }

    this.elapsed += delta;
    this.arrow.setVisible(Math.floor(this.elapsed / BLINK_MS) % 2 === 0);
    if (!advance) return "waiting";
    if (this.page < this.pages.length - 1) {
      this.showPage(this.page + 1);
      return "typing";
    }
    this.finished = true;
    this.arrow.setVisible(false);
    return "done";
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
}

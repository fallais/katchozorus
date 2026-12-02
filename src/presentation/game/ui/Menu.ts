import type { GameObjects, Scene } from "phaser";
import type { InputController } from "../input/InputController";
import { addText } from "../text/pixelFont";
import { CURSOR_GLYPH, FONT_LAYOUT } from "../text/fontLayout";
import { UI_COLORS } from "./colors";

export interface MenuLayout {
  readonly x: number;
  readonly y: number;
  readonly columns: number;
  readonly columnWidth: number;
  readonly rowHeight: number;
  /** Fixed number of slots; labels beyond it are not shown. */
  readonly capacity: number;
}

export type MenuEvent = "idle" | "moved" | "chosen" | "cancelled";

const LABEL_INDENT = FONT_LAYOUT.cellWidth + 4;

/** Grid of text options with a cursor. Disabled options can be highlighted but read muted. */
export class Menu {
  private readonly labels: GameObjects.BitmapText[];
  private readonly cursor: GameObjects.BitmapText;
  private enabled: readonly boolean[] = [];
  private count = 0;
  private selected = 0;

  constructor(
    scene: Scene,
    private readonly layout: MenuLayout,
  ) {
    this.labels = Array.from({ length: layout.capacity }, (_, i) =>
      addText(scene, ...this.slotPosition(i, LABEL_INDENT), ""),
    );
    this.cursor = addText(scene, layout.x, layout.y, CURSOR_GLYPH);
  }

  get objects(): readonly GameObjects.GameObject[] {
    return [...this.labels, this.cursor];
  }

  get index(): number {
    return this.selected;
  }

  setItems(labels: readonly string[], enabled: readonly boolean[] = []): void {
    this.count = Math.min(labels.length, this.layout.capacity);
    this.enabled = enabled;
    this.labels.forEach((text, i) => {
      text.setText(i < this.count ? (labels[i] ?? "") : "");
      text.setTint(this.isEnabled(i) ? UI_COLORS.ink : UI_COLORS.muted);
    });
    this.select(Math.min(this.selected, Math.max(0, this.count - 1)));
  }

  isEnabled(index: number): boolean {
    return this.enabled[index] ?? true;
  }

  select(index: number): void {
    this.selected = index;
    this.cursor.setPosition(...this.slotPosition(index, 0));
  }

  setVisible(visible: boolean): void {
    for (const object of this.labels) object.setVisible(visible);
    this.cursor.setVisible(visible && this.count > 0);
  }

  update(input: InputController, cancelable: boolean): MenuEvent {
    if (this.count === 0) return cancelable && input.justPressed("b") ? "cancelled" : "idle";
    if (input.justPressed("a")) return "chosen";
    if (cancelable && input.justPressed("b")) return "cancelled";

    const { columns } = this.layout;
    let next = this.selected;
    if (input.justPressed("right") && next % columns < columns - 1) next += 1;
    else if (input.justPressed("left") && next % columns > 0) next -= 1;
    else if (input.justPressed("down")) next += columns;
    else if (input.justPressed("up")) next -= columns;
    if (next === this.selected || next < 0 || next >= this.count) return "idle";
    this.select(next);
    return "moved";
  }

  private slotPosition(index: number, indent: number): [number, number] {
    const { x, y, columns, columnWidth, rowHeight } = this.layout;
    return [
      x + (index % columns) * columnWidth + indent,
      y + Math.floor(index / columns) * rowHeight,
    ];
  }
}

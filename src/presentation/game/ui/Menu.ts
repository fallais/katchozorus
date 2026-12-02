import type { GameObjects, Scene } from "phaser";
import type { InputController } from "../input/InputController";
import { addText } from "../text/pixelFont";
import { CURSOR_GLYPH, FONT_LAYOUT, MORE_ABOVE_GLYPH, MORE_BELOW_GLYPH } from "../text/fontLayout";
import { UI_COLORS } from "./colors";

export interface MenuLayout {
  readonly x: number;
  readonly y: number;
  readonly columns: number;
  readonly columnWidth: number;
  readonly rowHeight: number;
  /** Number of visible slots; longer lists scroll a row at a time. */
  readonly capacity: number;
  /** Where the "more above / more below" markers go, for lists that can scroll. */
  readonly scrollMarkers?: { readonly x: number; readonly top: number; readonly bottom: number };
}

export type MenuEvent = "idle" | "moved" | "chosen" | "cancelled";

const LABEL_INDENT = FONT_LAYOUT.cellWidth + 4;

/** Grid of text options with a cursor. Disabled options can be highlighted but read muted. */
export class Menu {
  private readonly labels: GameObjects.BitmapText[];
  private readonly cursor: GameObjects.BitmapText;
  private readonly moreAbove: GameObjects.BitmapText | null;
  private readonly moreBelow: GameObjects.BitmapText | null;
  private items: readonly string[] = [];
  private enabled: readonly boolean[] = [];
  private selected = 0;
  /** Index of the first visible item; always a multiple of the column count. */
  private offset = 0;
  private shown = true;

  constructor(
    scene: Scene,
    private readonly layout: MenuLayout,
  ) {
    this.labels = Array.from({ length: layout.capacity }, (_, i) =>
      addText(scene, ...this.slotPosition(i, LABEL_INDENT), ""),
    );
    this.cursor = addText(scene, layout.x, layout.y, CURSOR_GLYPH);
    const markers = layout.scrollMarkers;
    this.moreAbove = markers ? addText(scene, markers.x, markers.top, MORE_ABOVE_GLYPH) : null;
    this.moreBelow = markers ? addText(scene, markers.x, markers.bottom, MORE_BELOW_GLYPH) : null;
  }

  get objects(): readonly GameObjects.GameObject[] {
    const parts: GameObjects.GameObject[] = [...this.labels, this.cursor];
    if (this.moreAbove) parts.push(this.moreAbove);
    if (this.moreBelow) parts.push(this.moreBelow);
    return parts;
  }

  /** Index of the selected item in the full list, not in the visible window. */
  get index(): number {
    return this.selected;
  }

  /** Visible slot of the selected item, for widgets drawn next to the rows. */
  get visibleIndex(): number {
    return this.selected - this.offset;
  }

  /** Index of the first visible item. */
  get firstVisible(): number {
    return this.offset;
  }

  setItems(labels: readonly string[], enabled: readonly boolean[] = []): void {
    this.items = labels;
    this.enabled = enabled;
    this.select(Math.min(this.selected, Math.max(0, labels.length - 1)));
  }

  isEnabled(index: number): boolean {
    return this.enabled[index] ?? true;
  }

  select(index: number): void {
    this.selected = index;
    this.scrollTo(index);
    this.render();
  }

  setVisible(visible: boolean): void {
    this.shown = visible;
    this.render();
  }

  update(input: InputController, cancelable: boolean): MenuEvent {
    const count = this.items.length;
    if (count === 0) return cancelable && input.justPressed("b") ? "cancelled" : "idle";
    if (input.justPressed("a")) return "chosen";
    if (cancelable && input.justPressed("b")) return "cancelled";

    const { columns } = this.layout;
    let next = this.selected;
    if (input.justPressed("right") && next % columns < columns - 1) next += 1;
    else if (input.justPressed("left") && next % columns > 0) next -= 1;
    else if (input.justPressed("down")) next += columns;
    else if (input.justPressed("up")) next -= columns;
    if (next === this.selected || next < 0 || next >= count) return "idle";
    this.select(next);
    return "moved";
  }

  private scrollTo(index: number): void {
    const { columns, capacity } = this.layout;
    const row = Math.floor(index / columns) * columns;
    if (row < this.offset) this.offset = row;
    else if (row >= this.offset + capacity) this.offset = row - capacity + columns;
    const lastStart = Math.max(0, Math.ceil(this.items.length / columns) * columns - capacity);
    this.offset = Math.min(this.offset, lastStart);
  }

  private render(): void {
    this.labels.forEach((text, slot) => {
      const item = this.offset + slot;
      text.setText(this.items[item] ?? "");
      text.setTint(this.isEnabled(item) ? UI_COLORS.ink : UI_COLORS.muted);
      text.setVisible(this.shown);
    });
    this.cursor.setPosition(...this.slotPosition(this.visibleIndex, 0));
    this.cursor.setVisible(this.shown && this.items.length > 0);
    this.moreAbove?.setVisible(this.shown && this.offset > 0);
    this.moreBelow?.setVisible(
      this.shown && this.offset + this.layout.capacity < this.items.length,
    );
  }

  private slotPosition(slot: number, indent: number): [number, number] {
    const { x, y, columns, columnWidth, rowHeight } = this.layout;
    return [
      x + (slot % columns) * columnWidth + indent,
      y + Math.floor(slot / columns) * rowHeight,
    ];
  }
}

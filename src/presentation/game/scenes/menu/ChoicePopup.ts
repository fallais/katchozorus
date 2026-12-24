import type { GameObjects } from "phaser";
import { Menu } from "../../ui/Menu";
import { addWindow } from "../../ui/window";
import type { MenuContext } from "./MenuContext";
import { MENU_DEPTH, MENU_LAYOUT } from "./menuLayout";

const WIDTH = 160;
/** Wide enough for the longest move name. */
export const MOVE_POPUP_WIDTH = 190;
const PADDING = 12;
const ROW_HEIGHT = 22;
/** The last row's text is shorter than a full row, so the bottom padding starts sooner. */
const TEXT_HEIGHT = 16;

/**
 * A short list of what to do with the chosen item, in the bottom right corner of the menu. Lists
 * too long for the message box rise above it.
 */
export class ChoicePopup {
  private readonly menu: Menu;
  private readonly panel: GameObjects.Container;

  constructor(
    private readonly context: MenuContext,
    capacity: number,
    width: number = WIDTH,
  ) {
    const { scene } = context;
    const box = MENU_LAYOUT.message;
    const height = Math.max(box.height, 2 * PADDING + (capacity - 1) * ROW_HEIGHT + TEXT_HEIGHT);
    const x = box.x + box.width - width;
    const y = box.y + box.height - height;
    this.menu = new Menu(scene, {
      x: x + 22,
      y: y + PADDING,
      columns: 1,
      columnWidth: 0,
      rowHeight: ROW_HEIGHT,
      capacity,
    });
    this.panel = scene.add
      .container(0, 0, [addWindow(scene, x, y, width, height), ...this.menu.objects])
      .setDepth(MENU_DEPTH.popups)
      .setVisible(false);
  }

  /** Resolves with the index of an enabled option, or `null` if the player backs out. */
  async choose(labels: readonly string[], enabled: readonly boolean[]): Promise<number | null> {
    this.menu.setItems(labels, enabled);
    this.menu.select(0);
    this.panel.setVisible(true);
    try {
      for (;;) {
        const choice = await this.context.flow.choose(this.menu, true);
        if (choice === null) return null;
        if (this.menu.isEnabled(choice)) return choice;
      }
    } finally {
      this.panel.setVisible(false);
    }
  }
}

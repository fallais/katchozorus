import type { GameObjects, Scene } from "phaser";
import { MAX_PARTY_SIZE } from "@/domain/save/saveData";
import type { Creature } from "@/domain/creature/creature";
import { CURSOR_GLYPH } from "../text/fontLayout";
import { t } from "../i18n/language";
import { creatureName } from "../text/names";
import { addText } from "../text/pixelFont";
import { Bar, HP_COLOR } from "./Bar";
import { UI_COLORS } from "./colors";
import { Menu } from "./Menu";
import { addWindow } from "./window";

export const PARTY_LIST_HEIGHT = 258;
const ROW_HEIGHT = 40;
const PADDING = 20;
const BAR_WIDTH = 180;
const HP_TEXT_WIDTH = 108;

/** Team members with level and HP, in a window. Rows can be picked through `menu`. */
export class PartyList {
  readonly container: GameObjects.Container;
  readonly menu: Menu;
  private readonly bars: Bar[] = [];
  private readonly hpTexts: GameObjects.BitmapText[] = [];
  /** Shows which member is being moved while the player picks where it goes. */
  private readonly marker: GameObjects.BitmapText;

  constructor(
    scene: Scene,
    x: number,
    private readonly top: number,
    width: number,
  ) {
    const y = top;
    this.menu = new Menu(scene, {
      x: x + PADDING,
      y: y + PADDING,
      columns: 1,
      columnWidth: 0,
      rowHeight: ROW_HEIGHT,
      capacity: MAX_PARTY_SIZE,
    });
    const hpX = x + width - PADDING - HP_TEXT_WIDTH;
    for (let i = 0; i < MAX_PARTY_SIZE; i += 1) {
      const rowY = y + PADDING + i * ROW_HEIGHT;
      this.bars.push(new Bar(scene, hpX - BAR_WIDTH - 12, rowY + 5, BAR_WIDTH, 6, HP_COLOR));
      this.hpTexts.push(addText(scene, hpX, rowY, ""));
    }
    this.marker = addText(scene, x + 8, y, CURSOR_GLYPH, UI_COLORS.muted).setVisible(false);
    this.container = scene.add.container(0, 0, [
      addWindow(scene, x, y, width, PARTY_LIST_HEIGHT),
      ...this.menu.objects,
      ...this.bars.map((bar) => bar.graphics),
      ...this.hpTexts,
      this.marker,
    ]);
  }

  show(party: readonly Creature[], maxHp: (creature: Creature) => number): void {
    this.menu.setItems(
      party.map((c) => `${creatureName(c).padEnd(16)}${t().common.level(c.level)}`),
    );
    for (let i = 0; i < MAX_PARTY_SIZE; i += 1) {
      const creature = party[i];
      const bar = this.bars[i];
      const hp = this.hpTexts[i];
      if (bar === undefined || hp === undefined) continue;
      bar.graphics.setVisible(creature !== undefined);
      hp.setVisible(creature !== undefined);
      if (creature === undefined) continue;
      const max = maxHp(creature);
      bar.set(creature.hp / max);
      hp.setText(`${creature.hp}/${max}`.padStart(7));
    }
  }

  setMarked(index: number | null): void {
    this.marker.setVisible(index !== null);
    if (index !== null) this.marker.setY(this.top + PADDING + index * ROW_HEIGHT);
  }
}

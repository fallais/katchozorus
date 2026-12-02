import type { GameObjects } from "phaser";
import { ITEMS } from "@/content/items";
import { countOf } from "@/domain/item/inventory";
import type { Item } from "@/domain/item/item";
import { formatInteger } from "../../text/format";
import { creatureName } from "../../text/names";
import { addText } from "../../text/pixelFont";
import { Menu } from "../../ui/Menu";
import { addWindow } from "../../ui/window";
import { maxHpOf, prompt, say, type MenuContext } from "./MenuContext";
import { MENU_DEPTH, MENU_LAYOUT } from "./menuLayout";

const MAIN = MENU_LAYOUT.main;
const LIST = { x: MAIN.x, y: MAIN.y, width: 400, rowHeight: 26, rows: 9 } as const;
const MONEY = { x: LIST.x + LIST.width + 6, y: MAIN.y, height: 44 } as const;

/** Items the player carries. Restoring items can be used on the team from here. */
export class BagScreen {
  private readonly container: GameObjects.Container;
  private readonly list: Menu;
  private readonly money: GameObjects.BitmapText;
  private readonly moneyRight: number;
  private owned: readonly Item[] = [];

  constructor(private readonly context: MenuContext) {
    const { scene } = context;
    const moneyWidth = MAIN.x + MAIN.width - MONEY.x;
    this.list = new Menu(scene, {
      x: LIST.x + 18,
      y: LIST.y + 20,
      columns: 1,
      columnWidth: 0,
      rowHeight: LIST.rowHeight,
      capacity: LIST.rows,
      scrollMarkers: {
        x: LIST.x + LIST.width - 26,
        top: LIST.y + 20,
        bottom: LIST.y + 20 + (LIST.rows - 1) * LIST.rowHeight,
      },
    });
    this.money = addText(scene, 0, MONEY.y + 16, "");
    this.moneyRight = MONEY.x + moneyWidth - 18;
    this.container = scene.add
      .container(0, 0, [
        addWindow(scene, LIST.x, LIST.y, LIST.width, MAIN.height),
        ...this.list.objects,
        addWindow(scene, MONEY.x, MONEY.y, moneyWidth, MONEY.height),
        addText(scene, MONEY.x + 18, MONEY.y + 16, "Money"),
        this.money,
      ])
      .setDepth(MENU_DEPTH.screens)
      .setVisible(false);
  }

  async open(): Promise<void> {
    const { flow } = this.context;
    this.refresh();
    if (this.owned.length === 0) {
      await say(this.context, "Your bag is empty.");
      return;
    }
    this.list.select(0);
    this.container.setVisible(true);
    try {
      for (;;) {
        this.describe();
        const index = await flow.choose(this.list, true, () => this.describe());
        if (index === null) return;
        const item = this.owned[index];
        if (item !== undefined) await this.use(item);
        this.refresh();
        if (this.owned.length === 0) return;
      }
    } finally {
      this.container.setVisible(false);
    }
  }

  private refresh(): void {
    const { inventory, money } = this.context.session.data;
    this.owned = ITEMS.filter((item) => countOf(inventory, item.id) > 0);
    this.list.setItems(
      this.owned.map((item) => `${item.name.padEnd(20)}x${countOf(inventory, item.id)}`),
    );
    this.money.setText(formatInteger(money));
    this.money.setX(this.moneyRight - this.money.width);
  }

  private describe(): void {
    prompt(this.context, this.owned[this.list.index]?.description ?? "");
  }

  private async use(item: Item): Promise<void> {
    if (item.effect.kind === "lure") {
      await say(this.context, "Save it for when a wild creature shows up.");
      return;
    }
    const { team, flow, session } = this.context;
    team.show(session.data.party, maxHpOf);
    team.menu.select(0);
    team.container.setDepth(MENU_DEPTH.pages).setVisible(true);
    try {
      prompt(this.context, `Use the ${item.name} on whom?`);
      const target = await flow.choose(team.menu, true);
      if (target === null) return;
      const creature = session.data.party[target];
      if (creature === undefined) return;
      const name = creatureName(creature);
      const used = session.useItem(item.id, target);
      if (used.ok) {
        team.show(session.data.party, maxHpOf);
        const gain = item.effect.kind === "restoreHp" ? "HP" : "SP";
        await say(this.context, `${name} recovered ${used.value} ${gain}.`);
        return;
      }
      switch (used.error) {
        case "noEffect":
          await say(this.context, "It won't have any effect.");
          return;
        case "collapsed":
          await say(this.context, `${name} is too worn out. Rest at home to recover.`);
          return;
        case "notOwned":
        case "notUsableHere":
        case "invalidTarget":
          throw new Error(`Bag offered an item it cannot use: ${item.id} (${used.error})`);
      }
    } finally {
      team.container.setDepth(MENU_DEPTH.screens).setVisible(false);
    }
  }
}

import type { GameObjects, Scene } from "phaser";
import { getItem } from "@/content/catalog";
import type { BuyError, ShopFront } from "@/domain/item/shop";
import type { GameSession } from "@/application/game/GameSession";
import type { InputController } from "../input/InputController";
import { controlHints } from "../i18n/controlHints";
import { itemName, itemText, t } from "../i18n/language";
import { addText } from "../text/pixelFont";
import { Menu } from "./Menu";
import type { MessageBox } from "./MessageBox";
import type { SceneFlow } from "./SceneFlow";
import { stepQuantity } from "./quantity";
import { addWindow } from "./window";

const LIST = { x: 6, y: 6, width: 284, padding: 16, rowHeight: 22, maxRows: 7 } as const;
const COUNT = { width: 140, height: 66, padding: 16 } as const;
/** Wide enough for the longest item name in every language. */
const NAME_COLUMN = 24;
const PRICE_COLUMN = 7;

/** A trader's wares over a conversation: pick an item, choose how many, pay. */
export class ShopPanel {
  private readonly container: GameObjects.Container;
  private readonly countPanel: GameObjects.Container;
  private readonly list: Menu;
  private readonly purse: GameObjects.BitmapText;
  private readonly countText: GameObjects.BitmapText;

  constructor(
    scene: Scene,
    private readonly flow: SceneFlow,
    private readonly controls: InputController,
    private readonly message: MessageBox,
    private readonly shop: ShopFront,
  ) {
    const rows = Math.min(shop.wares.length, LIST.maxRows);
    // The title and the purse take the first two rows.
    const height = 2 * LIST.padding + (rows + 2) * LIST.rowHeight - 6;
    const top = LIST.y + LIST.padding;
    const listTop = top + 2 * LIST.rowHeight;
    this.list = new Menu(scene, {
      x: LIST.x + LIST.padding,
      y: listTop,
      columns: 1,
      columnWidth: 0,
      rowHeight: LIST.rowHeight,
      capacity: rows,
      scrollMarkers: {
        x: LIST.x + LIST.width - LIST.padding,
        top: listTop,
        bottom: listTop + (rows - 1) * LIST.rowHeight,
      },
    });
    this.list.setItems(
      shop.wares.map((itemId) => {
        const price = t().number(getItem(itemId).price);
        return `${itemName(itemId).padEnd(NAME_COLUMN)}${price.padStart(PRICE_COLUMN)}`;
      }),
    );
    this.purse = addText(scene, LIST.x + LIST.padding, top + LIST.rowHeight, "");
    this.container = scene.add
      .container(0, 0, [
        addWindow(scene, LIST.x, LIST.y, LIST.width, height),
        addText(scene, LIST.x + LIST.padding, top, t().shop.title),
        this.purse,
        ...this.list.objects,
      ])
      .setVisible(false);
    const countX = LIST.x + LIST.width + 6;
    const countY = LIST.y + height - COUNT.height;
    this.countText = addText(scene, countX + COUNT.padding, countY + COUNT.padding - 4, "");
    this.countPanel = scene.add
      .container(0, 0, [
        addWindow(scene, countX, countY, COUNT.width, COUNT.height),
        this.countText,
      ])
      .setVisible(false);
  }

  /** Runs the shop until the player backs out of the list. */
  async open(session: GameSession): Promise<void> {
    const { shop } = this;
    this.list.select(0);
    this.container.setVisible(true);
    try {
      for (;;) {
        this.purse.setText(t().shop.purse(t().number(session.data.money)));
        this.describe(shop);
        const index = await this.flow.choose(this.list, true, () => this.describe(shop));
        if (index === null) return;
        const itemId = shop.wares[index];
        if (itemId !== undefined) await this.buy(session, shop.keeperId, itemId);
      }
    } finally {
      this.container.setVisible(false);
    }
  }

  private async buy(session: GameSession, keeperId: string, itemId: string): Promise<void> {
    const most = session.mostAffordable(itemId);
    if (most === 0) {
      const refused = session.buy(keeperId, itemId, 1);
      if (!refused.ok) {
        this.flow.play("denied");
        await this.say(this.problem(refused.error));
      }
      return;
    }
    const count = await this.pickCount(itemId, most);
    if (count === null) return;
    const bought = session.buy(keeperId, itemId, count);
    if (!bought.ok) {
      this.flow.play("denied");
      await this.say(this.problem(bought.error));
      return;
    }
    this.purse.setText(t().shop.purse(t().number(session.data.money)));
    await this.say(t().shop.bought(itemName(itemId), count, t().number(bought.value)));
  }

  private async pickCount(itemId: string, most: number): Promise<number | null> {
    const { price } = getItem(itemId);
    let count = 1;
    let answer: number | null = null;
    const show = () => this.countText.setText(t().shop.count(count, t().number(count * price)));
    show();
    this.message.typewriter.showInstantly(
      `${t().shop.howMany}\n${controlHints([
        ["upDown", "±1"],
        ["leftRight", "±10"],
        ["a", t().shop.buy],
        ["b", t().common.back],
      ])}`,
    );
    this.countPanel.setVisible(true);
    await this.flow.until(() => {
      if (this.controls.justPressed("b")) return true;
      if (this.controls.confirmPressed()) {
        answer = count;
        return true;
      }
      for (const direction of ["up", "down", "left", "right"] as const) {
        if (this.controls.justPressed(direction)) {
          count = stepQuantity(count, direction, most);
          show();
        }
      }
      return false;
    });
    this.countPanel.setVisible(false);
    return answer;
  }

  private describe(shop: ShopFront): void {
    const itemId = shop.wares[this.list.index];
    if (itemId !== undefined) this.message.typewriter.showInstantly(itemText(itemId).description);
  }

  private problem(error: BuyError): string {
    switch (error) {
      case "cannotAfford":
        return t().shop.cannotAfford;
      case "bagFull":
        return t().shop.bagFull;
      case "notInStock":
        throw new Error("The shop offered an item it does not stock");
    }
  }

  private say(text: string): Promise<void> {
    return this.flow.say(this.message.typewriter, text);
  }
}

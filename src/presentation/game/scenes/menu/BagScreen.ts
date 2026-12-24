import { Scenes, type GameObjects } from "phaser";
import { ITEMS } from "@/content/items";
import { countOf } from "@/domain/item/inventory";
import type { Item, TendingEffect } from "@/domain/item/item";
import { itemName, itemText, t } from "../../i18n/language";
import { creatureName } from "../../text/names";
import { addText } from "../../text/pixelFont";
import { Menu } from "../../ui/Menu";
import { addWindow } from "../../ui/window";
import { maxHpOf, prompt, say, type MenuContext } from "./MenuContext";
import { MENU_DEPTH, MENU_LAYOUT } from "./menuLayout";
import { SCENE_KEYS } from "../sceneKeys";
import type { TuneData } from "../TuneScene";

const MAIN = MENU_LAYOUT.main;
const LIST = { x: MAIN.x, y: MAIN.y, width: 400, rowHeight: 26, rows: 9 } as const;
const MONEY = { x: LIST.x + LIST.width + 6, y: MAIN.y, height: 44 } as const;

/** Items the player carries. Restoring items can be used on the team from here, and instruments played. */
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
        addText(scene, MONEY.x + 18, MONEY.y + 16, t().menu.bag.money),
        this.money,
      ])
      .setDepth(MENU_DEPTH.screens)
      .setVisible(false);
  }

  async open(): Promise<void> {
    const { flow } = this.context;
    this.refresh();
    if (this.owned.length === 0) {
      await say(this.context, t().menu.bag.empty);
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
      this.owned.map((item) => `${itemName(item.id).padEnd(20)}x${countOf(inventory, item.id)}`),
    );
    this.money.setText(t().number(money));
    this.money.setX(this.moneyRight - this.money.width);
  }

  private describe(): void {
    const item = this.owned[this.list.index];
    prompt(this.context, item === undefined ? "" : itemText(item.id).description);
  }

  private async use(item: Item): Promise<void> {
    const { effect } = item;
    if (effect.kind === "lure") {
      await say(this.context, t().menu.bag.lureHint);
      return;
    }
    if (effect.kind === "material") {
      await say(this.context, t().menu.bag.materialHint);
      return;
    }
    if (effect.kind === "errand") {
      await say(this.context, t().menu.bag.errandHint);
      return;
    }
    if (effect.kind === "instrument") {
      await this.play(item);
      return;
    }
    const { team, flow, session } = this.context;
    team.show(session.data.party, maxHpOf);
    team.menu.select(0);
    team.container.setDepth(MENU_DEPTH.pages).setVisible(true);
    try {
      prompt(this.context, t().menu.bag.useOnWhom(itemName(item.id)));
      const target = await flow.choose(team.menu, true);
      if (target === null) return;
      const creature = session.data.party[target];
      if (creature === undefined) return;
      const name = creatureName(creature);
      const used = session.useItem(item.id, target);
      if (used.ok) {
        team.show(session.data.party, maxHpOf);
        await say(this.context, recoveryText(effect.kind, name, used.value));
        return;
      }
      switch (used.error) {
        case "noEffect":
          await say(this.context, t().common.noEffect);
          return;
        case "collapsed":
          await say(this.context, t().menu.bag.collapsed(name));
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

  /** Hands over to the tune scene, which plays over this paused menu and resumes it when done. */
  private play(item: Item): Promise<void> {
    const { scene } = this.context;
    return new Promise((resolve) => {
      scene.events.once(Scenes.Events.RESUME, () => resolve());
      const data: TuneData = { itemId: item.id, returnTo: SCENE_KEYS.menu };
      scene.scene.launch(SCENE_KEYS.tune, data);
      scene.scene.pause();
    });
  }
}

function recoveryText(kind: TendingEffect["kind"], name: string, amount: number): string {
  const bag = t().menu.bag;
  switch (kind) {
    case "restoreHp":
      return bag.recovered(name, amount, t().common.hp);
    case "restoreStamina":
      return bag.recovered(name, amount, t().common.sp);
    case "revive":
      return bag.revived(name, amount);
  }
}

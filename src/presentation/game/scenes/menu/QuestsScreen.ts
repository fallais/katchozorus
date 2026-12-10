import type { GameObjects } from "phaser";
import { objectiveProgress, questStatus, type Quest } from "@/domain/quest/quest";
import { controlHints } from "../../i18n/controlHints";
import { questText, t } from "../../i18n/language";
import { addText } from "../../text/pixelFont";
import { Menu } from "../../ui/Menu";
import { addWindow } from "../../ui/window";
import { prompt, say, type MenuContext } from "./MenuContext";
import { MENU_DEPTH, MENU_LAYOUT } from "./menuLayout";
import { QUEST_DETAIL, questDetailLines } from "./questDetail";

const MAIN = MENU_LAYOUT.main;
const LIST = { x: MAIN.x + 18, y: MAIN.y + 44, rowHeight: 22, rows: 9 } as const;
const DETAIL = { x: MAIN.x + 250, y: MAIN.y + 38, ...QUEST_DETAIL } as const;

/** The quest log: what the player has taken on, where to go and how far along they are. */
export class QuestsScreen {
  private readonly container: GameObjects.Container;
  private readonly list: Menu;
  private readonly detail: GameObjects.BitmapText;
  private quests: readonly Quest[] = [];

  constructor(private readonly context: MenuContext) {
    const { scene } = context;
    this.list = new Menu(scene, {
      x: LIST.x,
      y: LIST.y,
      columns: 1,
      columnWidth: 0,
      rowHeight: LIST.rowHeight,
      capacity: LIST.rows,
      scrollMarkers: {
        x: DETAIL.x - 24,
        top: LIST.y,
        bottom: LIST.y + (LIST.rows - 1) * LIST.rowHeight,
      },
    });
    this.detail = addText(scene, DETAIL.x + DETAIL.padding, DETAIL.y + DETAIL.padding, "");
    this.container = scene.add
      .container(0, 0, [
        addWindow(scene, MAIN.x, MAIN.y, MAIN.width, MAIN.height),
        addText(scene, LIST.x, MAIN.y + 16, t().quests.log.title),
        ...this.list.objects,
        addWindow(scene, DETAIL.x, DETAIL.y, DETAIL.width, DETAIL.height),
        this.detail,
      ])
      .setDepth(MENU_DEPTH.screens)
      .setVisible(false);
  }

  async open(): Promise<void> {
    const { flow, session } = this.context;
    this.quests = session.openQuests();
    if (this.quests.length === 0) {
      await say(this.context, t().quests.log.empty);
      return;
    }
    this.list.setItems(this.quests.map((quest) => questText(quest.id).title));
    this.list.select(0);
    this.describe();
    prompt(
      this.context,
      controlHints([
        ["upDown", t().common.hints.choose],
        ["b", t().common.back],
      ]),
    );
    this.container.setVisible(true);
    try {
      while ((await flow.choose(this.list, true, () => this.describe())) !== null);
    } finally {
      this.container.setVisible(false);
    }
  }

  private describe(): void {
    const quest = this.quests[this.list.index];
    if (quest === undefined) return;
    const session = this.context.session;
    const log = session.data.quests;
    const holdings = session.questHoldings();
    const ready = questStatus(log, quest, holdings) === "ready";
    const progress = objectiveProgress(log, quest, holdings);
    this.detail.setText(questDetailLines(quest, ready, progress).join("\n"));
  }
}

import type { GameObjects } from "phaser";
import { getSetBattle, getSpecies } from "@/content/catalog";
import {
  objectiveProgress,
  questStatus,
  type Quest,
  type QuestObjective,
} from "@/domain/quest/quest";
import { controlHints } from "../../i18n/controlHints";
import { characterText, itemName, questText, t } from "../../i18n/language";
import { FONT_LAYOUT } from "../../text/fontLayout";
import { addText } from "../../text/pixelFont";
import { wrapText } from "../../text/wrap";
import { Menu } from "../../ui/Menu";
import { addWindow } from "../../ui/window";
import { prompt, say, type MenuContext } from "./MenuContext";
import { MENU_DEPTH, MENU_LAYOUT } from "./menuLayout";

const MAIN = MENU_LAYOUT.main;
const LIST = { x: MAIN.x + 18, y: MAIN.y + 44, rowHeight: 22, rows: 9 } as const;
const DETAIL = { x: MAIN.x + 250, y: MAIN.y + 38, width: 360, height: 206, padding: 16 } as const;
const DETAIL_CHARS = Math.floor((DETAIL.width - 2 * DETAIL.padding) / FONT_LAYOUT.cellWidth);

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
    const lines = [
      t().common.level(quest.level),
      "",
      ...wrapText(questText(quest.id).summary, DETAIL_CHARS),
      "",
    ];
    if (questStatus(log, quest, holdings) === "ready") {
      lines.push(t().quests.log.reportTo(characterText(quest.turnInId).name));
    } else {
      for (const { objective, done } of objectiveProgress(log, quest, holdings)) {
        lines.push(...wrapText(objectiveLine(objective, done), DETAIL_CHARS));
      }
    }
    this.detail.setText(lines.join("\n"));
  }
}

function objectiveLine(objective: QuestObjective, done: number): string {
  const log = t().quests.log;
  switch (objective.kind) {
    case "visit":
      return log.visit(objective.area, done, objective.count);
    case "setBattle": {
      const { speciesId } = getSetBattle(objective.setBattleId);
      return log.setBattle(getSpecies(speciesId).name, done, objective.count);
    }
    case "gather":
    case "craft":
    case "deliver":
      return log[objective.kind](itemName(objective.itemId), done, objective.count);
    case "show":
      return log.show(getSpecies(objective.speciesId).name, done, objective.count);
    case "defeat":
    case "catch": {
      const species = objective.speciesId === null ? null : getSpecies(objective.speciesId).name;
      return log[objective.kind](species, done, objective.count);
    }
  }
}

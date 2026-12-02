import type { GameObjects } from "phaser";
import { t } from "../../i18n/language";
import { creatureName } from "../../text/names";
import { Menu } from "../../ui/Menu";
import { addWindow } from "../../ui/window";
import { maxHpOf, prompt, type MenuContext } from "./MenuContext";
import { MENU_DEPTH, MENU_LAYOUT } from "./menuLayout";
import type { SummaryScreen } from "./SummaryScreen";

const OPTIONS = ["summary", "move", "back"] as const;
const OPTIONS_WIDTH = 160;

/** Lists the team; each member can be inspected or moved to another slot. */
export class TeamScreen {
  private readonly options: Menu;
  private readonly optionsPanel: GameObjects.Container;

  constructor(
    private readonly context: MenuContext,
    private readonly summary: SummaryScreen,
  ) {
    const { scene } = context;
    const box = MENU_LAYOUT.message;
    const x = box.x + box.width - OPTIONS_WIDTH;
    this.options = new Menu(scene, {
      x: x + 22,
      y: box.y + 12,
      columns: 1,
      columnWidth: 0,
      rowHeight: 22,
      capacity: OPTIONS.length,
    });
    this.optionsPanel = scene.add
      .container(0, 0, [
        addWindow(scene, x, box.y, OPTIONS_WIDTH, box.height),
        ...this.options.objects,
      ])
      .setDepth(MENU_DEPTH.popups)
      .setVisible(false);
  }

  async open(): Promise<void> {
    const { team, flow } = this.context;
    this.refresh();
    team.menu.select(0);
    team.container.setVisible(true);
    try {
      for (;;) {
        prompt(this.context, t().menu.team.choose);
        const index = await flow.choose(team.menu, true);
        if (index === null) return;
        const option = await this.chooseOption(index);
        if (option === "summary") {
          team.menu.select(await this.summary.open(index));
        } else if (option === "move") {
          await this.move(index);
        }
      }
    } finally {
      team.container.setVisible(false);
    }
  }

  private refresh(): void {
    this.context.team.show(this.context.session.data.party, maxHpOf);
  }

  private async chooseOption(index: number): Promise<(typeof OPTIONS)[number] | null> {
    const { flow, session } = this.context;
    const creature = session.data.party[index];
    if (creature === undefined) return null;
    prompt(this.context, t().menu.team.whatAbout(creatureName(creature)));
    const canMove = session.data.party.length > 1;
    this.options.setItems(
      OPTIONS.map((option) => t().menu.team.options[option]),
      [true, canMove, true],
    );
    this.options.select(0);
    this.optionsPanel.setVisible(true);
    try {
      for (;;) {
        const choice = await flow.choose(this.options, true);
        if (choice === null) return null;
        if (this.options.isEnabled(choice)) return OPTIONS[choice] ?? null;
      }
    } finally {
      this.optionsPanel.setVisible(false);
    }
  }

  private async move(from: number): Promise<void> {
    const { team, flow, session } = this.context;
    const creature = session.data.party[from];
    if (creature === undefined) return;
    team.setMarked(from);
    prompt(this.context, t().menu.team.moveWhere(creatureName(creature)));
    const to = await flow.choose(team.menu, true);
    team.setMarked(null);
    if (to === null) {
      team.menu.select(from);
      return;
    }
    session.swapPartyMembers(from, to);
    this.refresh();
    team.menu.select(to);
  }
}

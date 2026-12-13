import { t } from "../../i18n/language";
import { creatureName } from "../../text/names";
import { ChoicePopup } from "./ChoicePopup";
import { maxHpOf, prompt, say, type MenuContext } from "./MenuContext";
import type { SummaryScreen } from "./SummaryScreen";

const OPTIONS = ["summary", "move", "store", "back"] as const;
type Option = (typeof OPTIONS)[number];

/**
 * Lists the team; each member can be inspected or moved to another slot, and at a shelter left in
 * storage.
 */
export class TeamScreen {
  private readonly options: ChoicePopup;
  private readonly offered: readonly Option[];

  constructor(
    private readonly context: MenuContext,
    private readonly summary: SummaryScreen,
    atShelter: boolean,
  ) {
    this.offered = atShelter ? OPTIONS : OPTIONS.filter((option) => option !== "store");
    this.options = new ChoicePopup(context, this.offered.length);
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
        } else if (option === "store") {
          await this.store(index);
        }
      }
    } finally {
      team.container.setVisible(false);
    }
  }

  private refresh(): void {
    this.context.team.show(this.context.session.data.party, maxHpOf);
  }

  private async chooseOption(index: number): Promise<Option | null> {
    const { session } = this.context;
    const creature = session.data.party[index];
    if (creature === undefined) return null;
    prompt(this.context, t().menu.team.whatAbout(creatureName(creature)));
    const several = session.data.party.length > 1;
    const choice = await this.options.choose(
      this.offered.map((option) => t().menu.team.options[option]),
      this.offered.map((option) => (option === "move" || option === "store" ? several : true)),
    );
    return choice === null ? null : (this.offered[choice] ?? null);
  }

  private async store(index: number): Promise<void> {
    const { team, session } = this.context;
    const creature = session.data.party[index];
    if (creature === undefined) return;
    const stored = session.storeMember(index);
    if (!stored.ok) {
      await say(this.context, t().menu.storage.errors[stored.error]);
      return;
    }
    this.refresh();
    team.menu.select(Math.min(index, session.data.party.length - 1));
    await say(this.context, t().menu.storage.stored(creatureName(creature)));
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

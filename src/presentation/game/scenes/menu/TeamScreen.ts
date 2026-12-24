import { MAX_MOVES } from "@/domain/creature/creature";
import { moveName, t } from "../../i18n/language";
import { creatureName } from "../../text/names";
import { ChoicePopup, MOVE_POPUP_WIDTH } from "./ChoicePopup";
import { maxHpOf, prompt, say, type MenuContext } from "./MenuContext";
import type { SummaryScreen } from "./SummaryScreen";

const OPTIONS = ["summary", "recall", "move", "store", "back"] as const;
/** Rows of the move list; a longer list scrolls. */
const MOVE_ROWS = 5;
type Option = (typeof OPTIONS)[number];

/**
 * Lists the team; each member can be inspected, take up a move it has forgotten or be moved to
 * another slot, and at a shelter left in storage.
 */
export class TeamScreen {
  private readonly options: ChoicePopup;
  private readonly offered: readonly Option[];
  private readonly moves: ChoicePopup;

  constructor(
    private readonly context: MenuContext,
    private readonly summary: SummaryScreen,
    atShelter: boolean,
  ) {
    this.offered = atShelter ? OPTIONS : OPTIONS.filter((option) => option !== "store");
    this.options = new ChoicePopup(context, this.offered.length);
    this.moves = new ChoicePopup(context, MOVE_ROWS, MOVE_POPUP_WIDTH);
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
        } else if (option === "recall") {
          await this.recall(index);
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

  private async recall(index: number): Promise<void> {
    const { session } = this.context;
    const creature = session.data.party[index];
    if (creature === undefined) return;
    const name = creatureName(creature);
    const forgotten = session.forgottenMoves(index);
    if (forgotten.length === 0) {
      await say(this.context, t().menu.team.nothingForgotten(name));
      return;
    }
    const all = (moves: readonly string[]) => moves.map(() => true);
    prompt(this.context, t().menu.team.recallWhich(name));
    const chosen = await this.moves.choose(forgotten.map(moveName), all(forgotten));
    const moveId = chosen === null ? undefined : forgotten[chosen];
    if (moveId === undefined) return;

    let slot: number | null = null;
    if (creature.moves.length >= MAX_MOVES) {
      prompt(this.context, t().menu.team.insteadOf(moveName(moveId)));
      slot = await this.moves.choose(creature.moves.map(moveName), all(creature.moves));
      if (slot === null) return;
    }
    session.recallMove(index, moveId, slot);
    await say(this.context, t().menu.team.recalled(name, moveName(moveId)));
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

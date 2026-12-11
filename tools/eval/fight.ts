import type { BattleOutcome, BattleState } from "@/domain/battle/battle";
import { resolveTurn } from "@/domain/battle/turn";
import type { Catalog } from "@/domain/catalog";
import type { Rng } from "@/domain/shared/random";
import { chooseAction, type BattlePolicy } from "./battlePolicy";

/** Far beyond any real battle: the weakest move still deals damage, so only a bug gets here. */
const MAX_TURNS = 500;

export interface FightResult {
  readonly state: BattleState;
  readonly outcome: BattleOutcome;
  /** Choices made, counting forced replacements. */
  readonly turns: number;
  readonly itemsUsed: Readonly<Record<string, number>>;
  /** Moves that party members could have learned on levelling up, but had no free slot for. */
  readonly offers: readonly MoveOffer[];
  /** Experience earned by the whole party. */
  readonly xp: number;
}

export interface MoveOffer {
  readonly partyIndex: number;
  readonly moveId: string;
}

/** Plays a battle to its end with the bot's choices. */
export function fight(
  start: BattleState,
  catalog: Catalog,
  rng: Rng,
  policy: BattlePolicy,
): FightResult {
  let state = start;
  let turns = 0;
  const itemsUsed: Record<string, number> = {};
  const offers: MoveOffer[] = [];
  let xp = 0;
  while (state.outcome === null) {
    if (turns >= MAX_TURNS) throw new Error(`Battle against ${state.wild.speciesId} never ended`);
    const action = chooseAction(state, catalog, policy);
    const played = resolveTurn(state, action, { catalog, rng });
    if (!played.ok) {
      throw new Error(
        `Bot chose an invalid ${action.kind} against ${state.wild.speciesId}: ${played.error}`,
      );
    }
    if (action.kind === "item") itemsUsed[action.itemId] = (itemsUsed[action.itemId] ?? 0) + 1;
    for (const event of played.value.events) {
      if (event.kind !== "experience") continue;
      xp += event.amount;
      for (const growth of event.growth) {
        if (growth.kind === "moveOffered")
          offers.push({ partyIndex: event.partyIndex, moveId: growth.moveId });
      }
    }
    state = played.value.state;
    turns += 1;
  }
  return { state, outcome: state.outcome, turns, itemsUsed, offers, xp };
}

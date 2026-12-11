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
    state = played.value.state;
    turns += 1;
  }
  return { state, outcome: state.outcome, turns, itemsUsed };
}

import { MAX_MOVES } from "@/domain/creature/creature";
import { moveName, t } from "../i18n/language";

/** What offering a move needs from the scene it happens in. */
export interface MoveOffer {
  say(text: string): Promise<void>;
  askYesNo(question: string): Promise<boolean>;
  /** Shows the creature's moves and resolves with the one to forget, or `null` when cancelled. */
  chooseForgotten(moves: readonly string[], prompt: string): Promise<number | null>;
  knownMoves(): readonly string[];
  teach(slot: number): void;
}

/** A creature with a full move set may swap one out for a new move, or pass on it. */
export async function offerMove(scene: MoveOffer, name: string, moveId: string): Promise<void> {
  const move = moveName(moveId);
  await scene.say(t().battle.wantsToLearn(name, move, MAX_MOVES));
  for (;;) {
    if (!(await scene.askYesNo(t().battle.forgetPrompt(move)))) {
      await scene.say(t().battle.didNotLearn(name, move));
      return;
    }
    const moves = scene.knownMoves();
    const slot = await scene.chooseForgotten(moves, t().battle.forgetWhich(move));
    const forgotten = slot === null ? undefined : moves[slot];
    if (slot === null || forgotten === undefined) continue;
    scene.teach(slot);
    await scene.say(t().battle.forgotAndLearned(name, moveName(forgotten), move));
    return;
  }
}

/**
 * Rough durations of what a player does, to turn simulated actions into play time. They describe a
 * player who knows where to go: real players also explore, get lost and stop to read the dex.
 */
export interface TimeModel {
  /** One tile walked; matches the overworld's walking speed. */
  readonly stepMs: number;
  /** Transition, the opening and closing messages, experience and level-ups. */
  readonly battleOverheadMs: number;
  /** One choice in battle and the two or three messages it plays. */
  readonly turnMs: number;
  /** Pressing on to the next message. */
  readonly messageMs: number;
  /** Reading one character of dialogue, at about 250 words a minute. */
  readonly readingMsPerChar: number;
}

export const TIME_MODEL: TimeModel = {
  stepMs: 240,
  battleOverheadMs: 8_000,
  turnMs: 4_000,
  messageMs: 500,
  readingMsPerChar: 50,
};

export const battleMs = (model: TimeModel, turns: number): number =>
  model.battleOverheadMs + turns * model.turnMs;

export const dialogueMs = (model: TimeModel, messages: readonly string[]): number =>
  messages.reduce((sum, text) => sum + model.messageMs + text.length * model.readingMsPerChar, 0);

/** Walking in encounter terrain until something turns up. */
export const searchMs = (model: TimeModel, encounterRate: number): number =>
  encounterRate > 0 ? model.stepMs / encounterRate : 0;

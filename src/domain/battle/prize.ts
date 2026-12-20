import { MIN_LEVEL } from "../creature/stats";

/** What beating any creature pays, before its level adds to it. */
export const PRIZE_BASE = 10;
/** Money each level of a beaten creature adds. */
export const PRIZE_PER_LEVEL = 2;

/**
 * What beating a creature pays. It grows with the creature's level, though more slowly than trader
 * prices do along the journey, so the lure on sale costs a dozen or so wins wherever the player is.
 */
export function battlePrize(level: number): number {
  if (!Number.isInteger(level) || level < MIN_LEVEL) {
    throw new RangeError(`Invalid level: ${level}`);
  }
  return PRIZE_BASE + level * PRIZE_PER_LEVEL;
}

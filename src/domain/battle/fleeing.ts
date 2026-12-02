import { clamp } from "../shared/numbers";

/** Escape odds when both sides are equally fast. */
export const BASE_FLEE_CHANCE = 0.5;
/** Each failed attempt makes the next one this much likelier. */
export const FLEE_CHANCE_PER_FAILURE = 0.25;

/** Being twice as fast as the wild creature, or failing twice when equal, guarantees escape. */
export function fleeChance(playerSpeed: number, wildSpeed: number, failedAttempts: number): number {
  if (!(wildSpeed > 0)) return 1;
  return clamp(
    BASE_FLEE_CHANCE * (playerSpeed / wildSpeed) + FLEE_CHANCE_PER_FAILURE * failedAttempts,
    0,
    1,
  );
}

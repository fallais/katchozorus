import { clamp } from "../shared/numbers";
import { chance, type Rng } from "../shared/random";

/** Number of independent checks the lure must pass; each passed check is one visible wobble. */
export const CATCH_CHECKS = 3;
/** At full health the catch rate is scaled down to this fraction. */
export const FULL_HEALTH_FACTOR = 1 / 3;

export interface CatchInput {
  readonly catchRate: number;
  readonly hp: number;
  readonly maxHp: number;
  readonly lureBonus: number;
}

export interface CatchResult {
  readonly caught: boolean;
  readonly wobbles: number;
}

/** Linear from FULL_HEALTH_FACTOR × rate at full HP to the full rate at 0 HP, then scaled by the lure. */
export function catchProbability({ catchRate, hp, maxHp, lureBonus }: CatchInput): number {
  if (!(maxHp > 0)) throw new RangeError(`Invalid max HP: ${maxHp}`);
  const healthRatio = clamp(hp / maxHp, 0, 1);
  const healthFactor = 1 - (1 - FULL_HEALTH_FACTOR) * healthRatio;
  return clamp(catchRate * healthFactor * lureBonus, 0, 1);
}

/** Splits the probability into equal checks so the wobble count carries suspense without changing the odds. */
export function attemptCatch(input: CatchInput, rng: Rng): CatchResult {
  const probability = catchProbability(input);
  const perCheck = probability ** (1 / CATCH_CHECKS);
  let wobbles = 0;
  while (wobbles < CATCH_CHECKS && chance(rng, perCheck)) wobbles += 1;
  return { caught: wobbles === CATCH_CHECKS, wobbles };
}

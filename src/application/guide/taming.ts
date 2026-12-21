import { catchProbability } from "@/domain/battle/catching";

/** Health left as a share of the maximum, from 0 (exclusive) to 1. */
export type HealthShare = number;

const SCALE = 1000;

/** The chance one throw tames the creature, for each health share, with one lure. */
export function tamingOdds(
  catchRate: number,
  lureBonus: number,
  healthShares: readonly HealthShare[],
): readonly number[] {
  return healthShares.map((share) => {
    if (!(share > 0 && share <= 1)) throw new RangeError(`Invalid health share: ${share}`);
    return catchProbability({ catchRate, hp: share * SCALE, maxHp: SCALE, lureBonus });
  });
}

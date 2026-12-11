import { clamp } from "../shared/numbers";
import { MAX_LEVEL } from "./stats";
import type { Species } from "./species";

export function xpForLevel(level: number): number {
  return level <= 1 ? 0 : Math.floor((4 * level ** 3) / 5);
}

export const MAX_XP = xpForLevel(MAX_LEVEL);

export function levelForXp(xp: number): number {
  let level = 1;
  while (level < MAX_LEVEL && xp >= xpForLevel(level + 1)) level += 1;
  return level;
}

export function xpReward(defeated: Species, defeatedLevel: number): number {
  return Math.max(1, Math.floor((defeated.xpYield * defeatedLevel) / 5));
}

/** Share of the experience gained or lost for each level between the earner and the challenge. */
export const LEVEL_GAP_STEP = 0.2;
export const MIN_LEVEL_GAP_FACTOR = 0.1;
export const MAX_LEVEL_GAP_FACTOR = 1.5;

/**
 * How much a creature learns from a challenge of some level, compared with one of its own level:
 * less the further it stands above, more when it stands below. A team that races ahead slows down
 * and one that falls behind catches up, whatever order the player takes things in.
 */
export function levelGapFactor(challengeLevel: number, earnerLevel: number): number {
  return clamp(
    1 + (challengeLevel - earnerLevel) * LEVEL_GAP_STEP,
    MIN_LEVEL_GAP_FACTOR,
    MAX_LEVEL_GAP_FACTOR,
  );
}

/** Experience earned from a challenge; never nothing, unless the challenge was worth nothing. */
export function scaledXp(base: number, challengeLevel: number, earnerLevel: number): number {
  if (base <= 0) return 0;
  return Math.max(1, Math.floor(base * levelGapFactor(challengeLevel, earnerLevel)));
}

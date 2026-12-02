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

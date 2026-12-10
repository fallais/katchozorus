/**
 * Trades the player learns by doing: each gather or craft teaches its profession something, and a
 * higher level opens richer spots and harder recipes.
 */
export const PROFESSIONS = ["herbalism", "mining"] as const;
export type ProfessionId = (typeof PROFESSIONS)[number];

/** Experience earned in each profession. */
export type ProfessionXp = Readonly<Record<ProfessionId, number>>;

export const MIN_PROFESSION_LEVEL = 1;
export const MAX_PROFESSION_LEVEL = 30;
const XP_STEP = 10;

export const NO_PROFESSION_XP: ProfessionXp = { herbalism: 0, mining: 0 };

/** Total experience needed to reach `level`: each level asks for one more step than the last. */
export function professionXpForLevel(level: number): number {
  if (!Number.isInteger(level) || level < MIN_PROFESSION_LEVEL || level > MAX_PROFESSION_LEVEL) {
    throw new RangeError(`Invalid profession level: ${level}`);
  }
  return (XP_STEP * (level - 1) * level) / 2;
}

export const MAX_PROFESSION_XP = professionXpForLevel(MAX_PROFESSION_LEVEL);

export function professionLevel(xp: number): number {
  let level = MIN_PROFESSION_LEVEL;
  while (level < MAX_PROFESSION_LEVEL && xp >= professionXpForLevel(level + 1)) level += 1;
  return level;
}

export interface ProfessionProgress {
  readonly level: number;
  /** Experience earned since the current level began. */
  readonly into: number;
  /** Experience the current level asks for in all; `null` at the top level. */
  readonly span: number | null;
}

export function professionProgress(xp: number): ProfessionProgress {
  const level = professionLevel(xp);
  const start = professionXpForLevel(level);
  if (level === MAX_PROFESSION_LEVEL) return { level, into: xp - start, span: null };
  return { level, into: xp - start, span: professionXpForLevel(level + 1) - start };
}

/** Below these gaps between skill and task, work teaches fully, then by half, then not at all. */
const FULL_LESSON_GAP = 5;
const HALF_LESSON_GAP = 10;

/** Experience for work of `workLevel` done at `skillLevel`: easy work teaches less, then nothing. */
export function workXp(baseXp: number, workLevel: number, skillLevel: number): number {
  const gap = skillLevel - workLevel;
  if (gap < FULL_LESSON_GAP) return baseXp;
  if (gap < HALF_LESSON_GAP) return Math.ceil(baseXp / 2);
  return 0;
}

export interface ProfessionGrowth {
  readonly professions: ProfessionXp;
  /** What the profession actually gained, after the cap. */
  readonly xp: number;
  readonly levelBefore: number;
  readonly levelAfter: number;
}

export function gainProfessionXp(
  professions: ProfessionXp,
  profession: ProfessionId,
  amount: number,
): ProfessionGrowth {
  if (!Number.isInteger(amount) || amount < 0) throw new RangeError(`Invalid XP: ${amount}`);
  const before = professions[profession];
  const after = Math.min(MAX_PROFESSION_XP, before + amount);
  return {
    professions: after === before ? professions : { ...professions, [profession]: after },
    xp: after - before,
    levelBefore: professionLevel(before),
    levelAfter: professionLevel(after),
  };
}

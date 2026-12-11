/**
 * Trades the player learns by doing: each gather or craft teaches its profession something, and a
 * higher level opens richer spots and harder recipes.
 */
export const PROFESSIONS = ["herbalism", "mining", "digging"] as const;
export type ProfessionId = (typeof PROFESSIONS)[number];

/** Experience earned in each profession. */
export type ProfessionXp = Readonly<Record<ProfessionId, number>>;

export const MIN_PROFESSION_LEVEL = 1;
export const MAX_PROFESSION_LEVEL = 30;
const XP_STEP = 10;

export const NO_PROFESSION_XP: ProfessionXp = { herbalism: 0, mining: 0, digging: 0 };

/**
 * The highest level each profession can reach for now. Practice alone takes a profession to
 * `SELF_TAUGHT_LEVEL`; beyond that, only a master can teach the next ranks.
 */
export type ProfessionCaps = Readonly<Record<ProfessionId, number>>;

export const SELF_TAUGHT_LEVEL = 10;
export const SELF_TAUGHT_CAPS: ProfessionCaps = {
  herbalism: SELF_TAUGHT_LEVEL,
  mining: SELF_TAUGHT_LEVEL,
  digging: SELF_TAUGHT_LEVEL,
};

export const isProfessionCap = (level: number): boolean =>
  Number.isInteger(level) && level >= SELF_TAUGHT_LEVEL && level <= MAX_PROFESSION_LEVEL;

/** A master's lesson: the profession may now grow up to `upTo`. */
export interface ProfessionMastery {
  readonly profession: ProfessionId;
  readonly upTo: number;
}

/** Applies a master's lesson; a lesson below what the player already knows changes nothing. */
export function teachProfession(caps: ProfessionCaps, mastery: ProfessionMastery): ProfessionCaps {
  if (!isProfessionCap(mastery.upTo)) {
    throw new RangeError(`Invalid profession cap: ${mastery.upTo}`);
  }
  return mastery.upTo > caps[mastery.profession]
    ? { ...caps, [mastery.profession]: mastery.upTo }
    : caps;
}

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
  /** Experience the current level asks for in all; `null` when the profession can grow no more. */
  readonly span: number | null;
  /** The profession has reached its cap, and a master could take it further. */
  readonly needsMaster: boolean;
}

export function professionProgress(xp: number, cap: number): ProfessionProgress {
  const level = professionLevel(xp);
  const start = professionXpForLevel(level);
  if (level >= cap) {
    return { level, into: xp - start, span: null, needsMaster: cap < MAX_PROFESSION_LEVEL };
  }
  return {
    level,
    into: xp - start,
    span: professionXpForLevel(level + 1) - start,
    needsMaster: false,
  };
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
  /** The profession has reached a cap that only a master can lift. */
  readonly needsMaster: boolean;
}

/** Experience stops at the first experience of the capped level, until a master lifts the cap. */
export function gainProfessionXp(
  professions: ProfessionXp,
  caps: ProfessionCaps,
  profession: ProfessionId,
  amount: number,
): ProfessionGrowth {
  if (!Number.isInteger(amount) || amount < 0) throw new RangeError(`Invalid XP: ${amount}`);
  const cap = caps[profession];
  const before = professions[profession];
  const after = Math.max(before, Math.min(professionXpForLevel(cap), before + amount));
  const levelAfter = professionLevel(after);
  return {
    professions: after === before ? professions : { ...professions, [profession]: after },
    xp: after - before,
    levelBefore: professionLevel(before),
    levelAfter,
    needsMaster: levelAfter >= cap && cap < MAX_PROFESSION_LEVEL,
  };
}

import { MAX_XP, levelForXp, xpForLevel } from "./experience";
import { stageAt, type GrowthStage, type Species } from "./species";
import { computeStats, MAX_LEVEL, MIN_LEVEL, type Stats } from "./stats";

export const MAX_MOVES = 4;
export const MAX_NICKNAME_LENGTH = 12;

export interface Creature {
  readonly uid: string;
  readonly speciesId: string;
  readonly nickname: string | null;
  readonly level: number;
  readonly xp: number;
  readonly hp: number;
  readonly stamina: number;
  readonly moves: readonly string[];
  readonly originalTrainerId: string;
}

export interface NewCreature {
  readonly uid: string;
  readonly species: Species;
  readonly level: number;
  readonly originalTrainerId: string;
}

export function createCreature({ uid, species, level, originalTrainerId }: NewCreature): Creature {
  if (!Number.isInteger(level) || level < MIN_LEVEL || level > MAX_LEVEL) {
    throw new RangeError(`Level out of range: ${level}`);
  }
  const stats = computeStats(stageAt(species, level).baseStats, level);
  return {
    uid,
    speciesId: species.id,
    nickname: null,
    level,
    xp: xpForLevel(level),
    hp: stats.hp,
    stamina: stats.stamina,
    moves: latestMovesAt(species, level),
    originalTrainerId,
  };
}

/** The most recent distinct moves a creature of this level would know, oldest first. */
export function latestMovesAt(species: Species, level: number): readonly string[] {
  const known: string[] = [];
  for (const entry of species.learnset) {
    if (entry.level > level) continue;
    const existing = known.indexOf(entry.moveId);
    if (existing !== -1) known.splice(existing, 1);
    known.push(entry.moveId);
  }
  return known.slice(-MAX_MOVES);
}

export function statsOf(creature: Creature, species: Species): Stats {
  return computeStats(stageAt(species, creature.level).baseStats, creature.level);
}

export function isFainted(creature: Creature): boolean {
  return creature.hp <= 0;
}

export function fullyRestored(creature: Creature, species: Species): Creature {
  const stats = statsOf(creature, species);
  return { ...creature, hp: stats.hp, stamina: stats.stamina };
}

export type GrowthEvent =
  | { readonly kind: "levelUp"; readonly level: number }
  | { readonly kind: "stageChanged"; readonly stage: GrowthStage }
  | { readonly kind: "moveLearned"; readonly moveId: string }
  | { readonly kind: "moveOffered"; readonly moveId: string };

export interface GrowthResult {
  readonly creature: Creature;
  readonly events: readonly GrowthEvent[];
}

/**
 * Adds experience and applies every resulting level-up. Damage taken is preserved:
 * current HP and stamina rise by the same amount as their maximums.
 * When all move slots are full, new moves are offered instead of learned.
 */
export function gainExperience(creature: Creature, species: Species, amount: number): GrowthResult {
  if (!Number.isInteger(amount) || amount < 0) throw new RangeError(`Invalid XP amount: ${amount}`);

  const xp = Math.min(MAX_XP, creature.xp + amount);
  const targetLevel = levelForXp(xp);
  const events: GrowthEvent[] = [];
  let current: Creature = { ...creature, xp };

  for (let level = creature.level + 1; level <= targetLevel; level += 1) {
    const before = statsOf(current, species);
    const previousStage = stageAt(species, current.level).stage;
    current = { ...current, level };
    const after = statsOf(current, species);
    current = {
      ...current,
      hp: current.hp + (after.hp - before.hp),
      stamina: current.stamina + (after.stamina - before.stamina),
    };
    events.push({ kind: "levelUp", level });

    const stage = stageAt(species, level).stage;
    if (stage !== previousStage) events.push({ kind: "stageChanged", stage });

    for (const entry of species.learnset) {
      if (entry.level !== level || current.moves.includes(entry.moveId)) continue;
      if (current.moves.length < MAX_MOVES) {
        current = { ...current, moves: [...current.moves, entry.moveId] };
        events.push({ kind: "moveLearned", moveId: entry.moveId });
      } else {
        events.push({ kind: "moveOffered", moveId: entry.moveId });
      }
    }
  }

  return { creature: current, events };
}

/** Moves the creature has been old enough to learn and does not know, in the order it met them. */
export function forgottenMoves(creature: Creature, species: Species): readonly string[] {
  const forgotten: string[] = [];
  for (const entry of species.learnset) {
    if (entry.level > creature.level || creature.moves.includes(entry.moveId)) continue;
    if (!forgotten.includes(entry.moveId)) forgotten.push(entry.moveId);
  }
  return forgotten;
}

/**
 * Takes up a forgotten move again: in a free slot when `slot` is `null`, otherwise in place of the
 * move in that slot.
 */
export function recallMove(
  creature: Creature,
  species: Species,
  moveId: string,
  slot: number | null,
): Creature {
  if (!forgottenMoves(creature, species).includes(moveId)) {
    throw new Error(`${moveId} is not a move ${creature.uid} has forgotten`);
  }
  if (slot !== null) return replaceMove(creature, slot, moveId);
  if (creature.moves.length >= MAX_MOVES) throw new Error("No free move slot");
  return { ...creature, moves: [...creature.moves, moveId] };
}

export function replaceMove(creature: Creature, slot: number, moveId: string): Creature {
  if (!Number.isInteger(slot) || slot < 0 || slot >= creature.moves.length) {
    throw new RangeError(`Invalid move slot: ${slot}`);
  }
  if (creature.moves.includes(moveId)) throw new Error(`Move already known: ${moveId}`);
  return { ...creature, moves: creature.moves.map((id, index) => (index === slot ? moveId : id)) };
}

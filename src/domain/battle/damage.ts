import { effectiveness, type CreatureType } from "../creature/creatureType";
import type { Move } from "../creature/move";
import { chance, type Rng } from "../shared/random";

export const CRITICAL_CHANCE = 1 / 16;
export const CRITICAL_MULTIPLIER = 1.5;
/** Bonus when a creature uses a move matching one of its own types. */
export const AFFINITY_BONUS = 1.25;
export const MIN_DAMAGE_ROLL = 0.85;

export interface DamageInput {
  readonly move: Move;
  readonly attackerLevel: number;
  readonly attackerTypes: readonly CreatureType[];
  readonly attack: number;
  readonly defense: number;
  readonly defenderTypes: readonly CreatureType[];
  /** The attacker's health as a share of its maximum, from 0 to 1. */
  readonly attackerHpShare: number;
}

export interface DamageResult {
  readonly damage: number;
  readonly effectiveness: number;
  readonly critical: boolean;
}

/**
 * damage = power × A/(A+D) × (level+10)/25 × type × affinity × critical × roll
 *
 * A keen move rolls its own critical chance, and a last-stand move's power grows as its user weakens.
 *
 * The A/(A+D) ratio is bounded in (0, 1), so lopsided stats shift damage smoothly
 * instead of exploding it.
 */
export function computeDamage(input: DamageInput, rng: Rng): DamageResult {
  const { move } = input;
  const typeFactor = effectiveness(move.type, input.defenderTypes);
  if (move.power <= 0) return { damage: 0, effectiveness: typeFactor, critical: false };

  const { effect } = move;
  const critical = chance(rng, effect?.kind === "keen" ? effect.criticalChance : CRITICAL_CHANCE);
  const resolve =
    effect?.kind === "lastStand"
      ? 1 + effect.maxBonus * (1 - Math.min(1, Math.max(0, input.attackerHpShare)))
      : 1;
  const roll = MIN_DAMAGE_ROLL + rng.next() * (1 - MIN_DAMAGE_ROLL);
  const affinity =
    move.type !== null && input.attackerTypes.includes(move.type) ? AFFINITY_BONUS : 1;

  const raw =
    move.power *
    resolve *
    (input.attack / (input.attack + input.defense)) *
    ((input.attackerLevel + 10) / 25) *
    typeFactor *
    affinity *
    (critical ? CRITICAL_MULTIPLIER : 1) *
    roll;

  return { damage: Math.max(1, Math.floor(raw)), effectiveness: typeFactor, critical };
}

export function rollAccuracy(move: Move, rng: Rng): boolean {
  return move.accuracy >= 100 || chance(rng, move.accuracy / 100);
}

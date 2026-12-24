import {
  activeCreature,
  affordableMoves,
  canSwitchTo,
  itemUseError,
  type BattleAction,
  type BattleState,
} from "@/domain/battle/battle";
import { computeDamage } from "@/domain/battle/damage";
import type { Catalog } from "@/domain/catalog";
import { isFainted, statsOf, type Creature } from "@/domain/creature/creature";
import type { Move } from "@/domain/creature/move";
import type { Rng } from "@/domain/shared/random";

/** How the bot plays a battle. */
export interface BattlePolicy {
  /** Heals the active creature once its HP share falls below this; 0 never heals. */
  readonly healBelow: number;
  /** Throws lures once the wild creature's HP share is at or below this; `null` never tries to tame. */
  readonly tameBelow: number | null;
}

export const FIGHTER: BattlePolicy = { healBelow: 0.3, tameBelow: null };

/** No crit, a mid damage roll: the damage a move deals on an ordinary hit. */
const TYPICAL_HIT: Rng = { next: () => 0.5 };
/** No crit, the top damage roll. */
const BEST_HIT: Rng = { next: () => 0.999_999 };

function hitDamage(
  attacker: Creature,
  defender: Creature,
  move: Move,
  catalog: Catalog,
  roll: Rng,
): number {
  const attackerSpecies = catalog.species(attacker.speciesId);
  const defenderSpecies = catalog.species(defender.speciesId);
  return computeDamage(
    {
      move,
      attackerLevel: attacker.level,
      attackerTypes: attackerSpecies.types,
      attack: statsOf(attacker, attackerSpecies).attack,
      defense: statsOf(defender, defenderSpecies).defense,
      defenderTypes: defenderSpecies.types,
      attackerHpShare: attacker.hp / statsOf(attacker, attackerSpecies).hp,
    },
    roll,
  ).damage;
}

/** Damage per use once misses are averaged in. */
export function expectedDamage(
  attacker: Creature,
  defender: Creature,
  move: Move,
  catalog: Catalog,
): number {
  return (hitDamage(attacker, defender, move, catalog, TYPICAL_HIT) * move.accuracy) / 100;
}

/** The hardest-hitting move the attacker could use with full stamina. */
function bestExpectedDamage(attacker: Creature, defender: Creature, catalog: Catalog): number {
  const moves = attacker.moves.map((id) => catalog.move(id));
  return Math.max(0, ...moves.map((move) => expectedDamage(attacker, defender, move, catalog)));
}

/** How many of the wild creature's hits the candidate survives per hit it needs to win; higher is better. */
export function matchupScore(candidate: Creature, wild: Creature, catalog: Catalog): number {
  const dealt = bestExpectedDamage(candidate, wild, catalog);
  const taken = bestExpectedDamage(wild, candidate, catalog);
  const hitsToWin = dealt > 0 ? wild.hp / dealt : Number.POSITIVE_INFINITY;
  const hitsToLose = taken > 0 ? candidate.hp / taken : Number.POSITIVE_INFINITY;
  return hitsToLose / hitsToWin;
}

/** The standing party member best placed against the wild creature, as a player would lead with. */
export function bestLead(party: readonly Creature[], wild: Creature, catalog: Catalog): number {
  let best = -1;
  let bestScore = Number.NEGATIVE_INFINITY;
  party.forEach((creature, index) => {
    if (isFainted(creature)) return;
    const score = matchupScore(creature, wild, catalog);
    if (score > bestScore) {
      best = index;
      bestScore = score;
    }
  });
  if (best === -1) throw new Error("No party member can fight");
  return best;
}

/** The party reordered so the best-placed member goes out first, as a player would arrange it. */
export function leadWith(party: readonly Creature[], wild: Creature, catalog: Catalog): Creature[] {
  const index = bestLead(party, wild, catalog);
  return [...party.slice(index, index + 1), ...party.filter((_, i) => i !== index)];
}

function replacement(state: BattleState, catalog: Catalog): BattleAction {
  let best = -1;
  let bestScore = Number.NEGATIVE_INFINITY;
  state.party.forEach((creature, index) => {
    if (!canSwitchTo(state, index)) return;
    const score = matchupScore(creature, state.wild, catalog);
    if (score > bestScore) {
      best = index;
      bestScore = score;
    }
  });
  if (best === -1) throw new Error("Asked to replace with nobody left standing");
  return { kind: "switch", partyIndex: best };
}

function ownedItems(state: BattleState, kind: string, catalog: Catalog) {
  return Object.entries(state.inventory)
    .filter(([, count]) => count > 0)
    .map(([itemId]) => catalog.item(itemId))
    .filter((item) => item.effect.kind === kind);
}

/** The smallest salve that closes the wound, or the strongest one if none does. */
function healing(state: BattleState, catalog: Catalog): BattleAction | null {
  const active = activeCreature(state);
  const missing = statsOf(active, catalog.species(active.speciesId)).hp - active.hp;
  const usable = ownedItems(state, "restoreHp", catalog)
    .flatMap((item) =>
      item.effect.kind === "restoreHp" ? [{ item, amount: item.effect.amount }] : [],
    )
    .filter(({ item }) => itemUseError(state, item.id, state.activeIndex, catalog) === null)
    .sort((a, b) => a.amount - b.amount);
  const chosen = usable.find(({ amount }) => amount >= missing) ?? usable.at(-1);
  return chosen === undefined
    ? null
    : { kind: "item", itemId: chosen.item.id, targetIndex: state.activeIndex };
}

function staminaRefill(state: BattleState, catalog: Catalog): BattleAction | null {
  const item = ownedItems(state, "restoreStamina", catalog).find(
    (candidate) => itemUseError(state, candidate.id, state.activeIndex, catalog) === null,
  );
  return item === undefined
    ? null
    : { kind: "item", itemId: item.id, targetIndex: state.activeIndex };
}

function bestLure(state: BattleState, catalog: Catalog): BattleAction | null {
  const lures = ownedItems(state, "lure", catalog).flatMap((item) =>
    item.effect.kind === "lure" ? [{ id: item.id, bonus: item.effect.bonus }] : [],
  );
  const best = lures.sort((a, b) => b.bonus - a.bonus)[0];
  return best === undefined ? null : { kind: "item", itemId: best.id, targetIndex: null };
}

/**
 * While taming, the hardest hit that cannot fell the creature; failing that, one that should not on
 * an ordinary roll. `null` when every move would fell it.
 */
function weakeningMove(state: BattleState, moves: readonly Move[], catalog: Catalog): Move | null {
  const active = activeCreature(state);
  const leaving = (roll: Rng) =>
    moves.filter((move) => hitDamage(active, state.wild, move, catalog, roll) < state.wild.hp);
  return (
    strongest(active, state.wild, leaving(BEST_HIT), catalog) ??
    strongest(active, state.wild, leaving(TYPICAL_HIT), catalog)
  );
}

function strongest(
  attacker: Creature,
  defender: Creature,
  moves: readonly Move[],
  catalog: Catalog,
): Move | null {
  let best: Move | null = null;
  let bestDamage = Number.NEGATIVE_INFINITY;
  for (const move of moves) {
    const damage = expectedDamage(attacker, defender, move, catalog);
    if (damage > bestDamage) {
      best = move;
      bestDamage = damage;
    }
  }
  return best;
}

/** Plays like a sensible player: heals when low, taming means wearing down then luring, otherwise hits hardest. */
export function chooseAction(
  state: BattleState,
  catalog: Catalog,
  policy: BattlePolicy,
): BattleAction {
  if (state.phase === "replace") return replacement(state, catalog);

  const active = activeCreature(state);
  const maxHp = statsOf(active, catalog.species(active.speciesId)).hp;
  if (active.hp < maxHp * policy.healBelow) {
    const heal = healing(state, catalog);
    if (heal !== null) return heal;
  }

  const moves = affordableMoves(active, catalog);
  if (policy.tameBelow !== null) {
    const wildMaxHp = statsOf(state.wild, catalog.species(state.wild.speciesId)).hp;
    const lure = bestLure(state, catalog);
    if (lure !== null) {
      if (state.wild.hp <= wildMaxHp * policy.tameBelow) return lure;
      const weaken = weakeningMove(state, moves, catalog);
      if (weaken !== null) return { kind: "fight", moveId: weaken.id };
      return lure;
    }
  }

  const move = strongest(active, state.wild, moves, catalog);
  if (move !== null) return { kind: "fight", moveId: move.id };
  return staminaRefill(state, catalog) ?? { kind: "fight", moveId: catalog.exhaustedMoveId };
}

import type { Catalog } from "../catalog";
import { isFainted, replaceMove, type Creature, type GrowthEvent } from "../creature/creature";
import type { Move } from "../creature/move";
import { countOf } from "../item/inventory";
import { isTending } from "../item/item";
import { applyRestore } from "../item/restore";
import { clamp } from "../shared/numbers";

/** Placeholder trainer id for wild creatures; replaced by the player's id once tamed. */
export const WILD_TRAINER_ID = "wild";

export type BattleSide = "player" | "wild";

/** `replace`: the active creature collapsed and the player must send out another before the battle goes on. */
export type BattlePhase = "choose" | "replace" | "ended";

export type BattleOutcome = "won" | "lost" | "fled" | "caught";

export interface BattleState {
  readonly trainerId: string;
  readonly party: readonly Creature[];
  readonly activeIndex: number;
  readonly wild: Creature;
  readonly inventory: Readonly<Record<string, number>>;
  /** Party uids that faced the wild creature; those still standing share the experience reward. */
  readonly participants: readonly string[];
  readonly failedFlees: number;
  /** The set battle being fought, which cannot be fled; `null` for a wild encounter. */
  readonly setBattleId: string | null;
  /** Hits on the wild creature are divided by this; 1 for a wild encounter. */
  readonly wildToughness: number;
  readonly phase: BattlePhase;
  readonly outcome: BattleOutcome | null;
}

export type BattleAction =
  | { readonly kind: "fight"; readonly moveId: string }
  | { readonly kind: "item"; readonly itemId: string; readonly targetIndex: number | null }
  | { readonly kind: "switch"; readonly partyIndex: number }
  | { readonly kind: "run" };

export type BattleActionError =
  | "battleOver"
  | "mustReplace"
  | "unknownMove"
  | "notEnoughStamina"
  | "invalidSwitch"
  | "itemNotOwned"
  | "itemNotUsable"
  | "invalidTarget"
  | "noEffect"
  | "cannotFlee";

export type BattleEvent =
  | { readonly kind: "switched"; readonly partyIndex: number }
  | {
      readonly kind: "moveUsed";
      readonly side: BattleSide;
      readonly moveId: string;
      readonly exhausted: boolean;
      readonly stamina: number;
    }
  | { readonly kind: "missed"; readonly side: BattleSide }
  | {
      readonly kind: "damaged";
      /** The side that took the hit. */
      readonly side: BattleSide;
      readonly amount: number;
      readonly hp: number;
      readonly effectiveness: number;
      readonly critical: boolean;
    }
  /** The attacker hurt itself with its own blow. */
  | {
      readonly kind: "recoiled";
      readonly side: BattleSide;
      readonly amount: number;
      readonly hp: number;
    }
  /** The attacker regained health from its own blow. */
  | {
      readonly kind: "drained";
      readonly side: BattleSide;
      readonly amount: number;
      readonly hp: number;
    }
  /** The side that was hit lost stamina to the blow. */
  | {
      readonly kind: "winded";
      readonly side: BattleSide;
      readonly amount: number;
      readonly stamina: number;
    }
  | { readonly kind: "collapsed"; readonly side: BattleSide }
  | { readonly kind: "staminaRecovered"; readonly side: BattleSide; readonly stamina: number }
  | { readonly kind: "itemUsed"; readonly itemId: string; readonly targetIndex: number | null }
  | {
      readonly kind: "healed";
      readonly partyIndex: number;
      readonly amount: number;
      readonly hp: number;
    }
  | { readonly kind: "revived"; readonly partyIndex: number; readonly hp: number }
  | {
      readonly kind: "staminaRestored";
      readonly partyIndex: number;
      readonly amount: number;
      readonly stamina: number;
    }
  | { readonly kind: "catchAttempt"; readonly wobbles: number; readonly caught: boolean }
  | { readonly kind: "fleeAttempt"; readonly escaped: boolean }
  | {
      readonly kind: "experience";
      readonly partyIndex: number;
      readonly amount: number;
      readonly before: Creature;
      readonly after: Creature;
      readonly growth: readonly GrowthEvent[];
    }
  | { readonly kind: "ended"; readonly outcome: BattleOutcome };

export interface TurnResult {
  readonly state: BattleState;
  readonly events: readonly BattleEvent[];
}

export interface NewWildBattle {
  readonly trainerId: string;
  readonly party: readonly Creature[];
  readonly inventory: Readonly<Record<string, number>>;
  readonly wild: Creature;
}

export function startWildBattle(battle: NewWildBattle): BattleState {
  return startBattle(battle, null, 1);
}

/** Levels below the team's best at which a member stops adding to a set creature's toughness. */
export const TOUGHNESS_LEVEL_SPAN = 10;

/**
 * A set creature stands alone against the whole team, so it has to be worn down once for every
 * member able to fight when the battle begins, and one on one it is the same fight as in the wild.
 * Members far below the team's best could not hold it off for long, so they count for less, down
 * to nothing at `TOUGHNESS_LEVEL_SPAN` levels below; carrying a newly tamed hatchling costs nothing.
 */
export function setBattleToughness(party: readonly Creature[]): number {
  const standing = party.filter((creature) => !isFainted(creature));
  const best = Math.max(0, ...standing.map((creature) => creature.level));
  const weight = (creature: Creature): number =>
    clamp(1 - (best - creature.level) / TOUGHNESS_LEVEL_SPAN, 0, 1);
  return Math.max(
    1,
    standing.reduce((sum, creature) => sum + weight(creature), 0),
  );
}

export function startSetBattle(battle: NewWildBattle, setBattleId: string): BattleState {
  return startBattle(battle, setBattleId, setBattleToughness(battle.party));
}

function startBattle(
  { trainerId, party, inventory, wild }: NewWildBattle,
  setBattleId: string | null,
  wildToughness: number,
): BattleState {
  const activeIndex = party.findIndex((creature) => !isFainted(creature));
  const active = party[activeIndex];
  if (active === undefined)
    throw new Error("Cannot start a battle without a creature able to fight");
  return {
    trainerId,
    party,
    activeIndex,
    wild,
    inventory,
    participants: [active.uid],
    failedFlees: 0,
    setBattleId,
    wildToughness,
    phase: "choose",
    outcome: null,
  };
}

export function activeCreature(state: BattleState): Creature {
  const creature = state.party[state.activeIndex];
  if (creature === undefined) throw new Error(`No party member at index ${state.activeIndex}`);
  return creature;
}

/** Moves the creature knows and has enough stamina for. When empty, it falls back to the exhausted move. */
export function affordableMoves(creature: Creature, catalog: Catalog): readonly Move[] {
  return creature.moves
    .map((id) => catalog.move(id))
    .filter((move) => move.staminaCost <= creature.stamina);
}

/** Set battles must be seen through; only wild encounters can be fled. */
export const canFlee = (state: BattleState): boolean => state.setBattleId === null;

export function canSwitchTo(state: BattleState, partyIndex: number): boolean {
  const target = state.party[partyIndex];
  return target !== undefined && partyIndex !== state.activeIndex && !isFainted(target);
}

/** Why an item would be wasted on this target, or `null` when it can be used. */
export function itemUseError(
  state: BattleState,
  itemId: string,
  targetIndex: number | null,
  catalog: Catalog,
): BattleActionError | null {
  if (countOf(state.inventory, itemId) <= 0) return "itemNotOwned";
  const { effect } = catalog.item(itemId);
  if (effect.kind === "lure") return targetIndex === null ? null : "invalidTarget";
  if (!isTending(effect)) return "itemNotUsable";

  const target = targetIndex === null ? undefined : state.party[targetIndex];
  if (target === undefined) return "invalidTarget";
  const restored = applyRestore(target, catalog.species(target.speciesId), effect);
  if (restored.ok) return null;
  return restored.error === "collapsed" ? "invalidTarget" : "noEffect";
}

/** Answers a `moveOffered` growth event by replacing the move in `slot`. */
export function teachMove(
  state: BattleState,
  partyIndex: number,
  slot: number,
  moveId: string,
): BattleState {
  const creature = state.party[partyIndex];
  if (creature === undefined) throw new Error(`No party member at index ${partyIndex}`);
  const taught = replaceMove(creature, slot, moveId);
  return { ...state, party: state.party.map((member, i) => (i === partyIndex ? taught : member)) };
}

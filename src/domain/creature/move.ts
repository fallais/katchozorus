import type { CreatureType } from "./creatureType";

/** What a move does beyond its plain damage. Each one acts within the blow: nothing lingers. */
export type MoveEffect =
  /** The attacker is hurt by a share of the damage it deals, though never brought down by it. */
  | { readonly kind: "recoil"; readonly share: number }
  /** The attacker regains a share of the damage it deals. */
  | { readonly kind: "drain"; readonly share: number }
  /** Strikes before a move that is not quick, whatever the speeds. */
  | { readonly kind: "quick" }
  /** Lands a critical hit with this probability (0–1) instead of the usual one. */
  | { readonly kind: "keen"; readonly criticalChance: number }
  /** A target left standing loses this much stamina. */
  | { readonly kind: "wind"; readonly stamina: number }
  /** Power grows as the attacker's health falls, up to `1 + maxBonus` times at its last breath. */
  | { readonly kind: "lastStand"; readonly maxBonus: number };

export interface Move {
  readonly id: string;
  /** `null` for typeless moves, which are always neutral and never get the affinity bonus. */
  readonly type: CreatureType | null;
  readonly power: number;
  /** Percentage, 1–100. */
  readonly accuracy: number;
  readonly staminaCost: number;
  readonly effect?: MoveEffect;
}

export const isQuick = (move: Move): boolean => move.effect?.kind === "quick";

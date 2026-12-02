import type { CreatureType } from "./creatureType";

export interface Move {
  readonly id: string;
  readonly name: string;
  /** `null` for typeless moves, which are always neutral and never get the affinity bonus. */
  readonly type: CreatureType | null;
  readonly power: number;
  /** Percentage, 1–100. */
  readonly accuracy: number;
  readonly staminaCost: number;
}

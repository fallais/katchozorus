export type ItemEffect =
  | { readonly kind: "lure"; readonly bonus: number }
  | { readonly kind: "restoreHp"; readonly amount: number }
  | { readonly kind: "restoreStamina"; readonly amount: number }
  /** Brings a worn-out creature back with this share of its maximum HP. */
  | { readonly kind: "revive"; readonly hpShare: number }
  /** Does nothing by itself; used up by recipes. */
  | { readonly kind: "material" };

export interface Item {
  readonly id: string;
  readonly price: number;
  readonly effect: ItemEffect;
}

export const MAX_ITEM_STACK = 99;

/** Items used on a team member, in or out of battle. */
export type TendingEffect = Extract<
  ItemEffect,
  { kind: "restoreHp" | "restoreStamina" | "revive" }
>;

export const isTending = (effect: ItemEffect): effect is TendingEffect =>
  effect.kind === "restoreHp" || effect.kind === "restoreStamina" || effect.kind === "revive";

export type ItemEffect =
  | { readonly kind: "lure"; readonly bonus: number }
  | { readonly kind: "restoreHp"; readonly amount: number }
  | { readonly kind: "restoreStamina"; readonly amount: number };

export interface Item {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly price: number;
  readonly effect: ItemEffect;
}

export const MAX_ITEM_STACK = 99;

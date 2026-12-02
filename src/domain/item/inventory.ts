import { MAX_ITEM_STACK } from "./item";

export type Inventory = Readonly<Record<string, number>>;

export const countOf = (inventory: Inventory, itemId: string): number => inventory[itemId] ?? 0;

/** Removes one item. Empty stacks are dropped so saved inventories never hold zero counts. */
export function consumeItem(inventory: Inventory, itemId: string): Inventory {
  const remaining = countOf(inventory, itemId) - 1;
  if (remaining < 0) throw new Error(`No ${itemId} left to use`);
  const { [itemId]: _used, ...rest } = inventory;
  return remaining > 0 ? { ...rest, [itemId]: remaining } : rest;
}

/** Adds items up to the stack limit; returns how many actually fit. */
export function addItems(
  inventory: Inventory,
  itemId: string,
  amount: number,
): { readonly inventory: Inventory; readonly added: number } {
  if (!Number.isInteger(amount) || amount < 0) throw new RangeError(`Invalid amount: ${amount}`);
  const current = countOf(inventory, itemId);
  const added = Math.min(amount, MAX_ITEM_STACK - current);
  if (added === 0) return { inventory, added };
  return { inventory: { ...inventory, [itemId]: current + added }, added };
}

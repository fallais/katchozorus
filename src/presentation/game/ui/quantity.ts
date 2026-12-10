import type { Direction } from "@/domain/world/direction";

const STEPS: Readonly<Record<Direction, number>> = { up: 1, down: -1, right: 10, left: -10 };

/** Up and down change a count by one, left and right by ten, always between 1 and `max`. */
export function stepQuantity(count: number, direction: Direction, max: number): number {
  return Math.min(Math.max(count + STEPS[direction], 1), Math.max(max, 1));
}

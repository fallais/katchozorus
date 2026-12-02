/** Share of maximum stamina regained by each creature still standing at the end of every turn. */
export const STAMINA_REGEN_RATIO = 1 / 8;

export function staminaRegen(maxStamina: number): number {
  return Math.max(1, Math.ceil(maxStamina * STAMINA_REGEN_RATIO));
}

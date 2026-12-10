import { isFainted, statsOf, type Creature } from "../creature/creature";
import type { Species } from "../creature/species";
import { err, ok, type Result } from "../shared/result";
import type { TendingEffect } from "./item";

export type RestoreError = "collapsed" | "noEffect";

export interface Restored {
  readonly creature: Creature;
  /** HP or stamina gained; for a revival, the HP it comes back with. */
  readonly amount: number;
}

/**
 * Restoring items only work on creatures still standing, and never above their maximum. Reviving
 * items only work on worn-out creatures, which always come back with at least 1 HP.
 */
export function applyRestore(
  creature: Creature,
  species: Species,
  effect: TendingEffect,
): Result<Restored, RestoreError> {
  const max = statsOf(creature, species);
  if (effect.kind === "revive") {
    if (!isFainted(creature)) return err("noEffect");
    const hp = Math.max(1, Math.min(max.hp, Math.floor(max.hp * effect.hpShare)));
    return ok({ creature: { ...creature, hp }, amount: hp });
  }
  if (isFainted(creature)) return err("collapsed");
  if (effect.kind === "restoreHp") {
    const hp = Math.min(max.hp, creature.hp + effect.amount);
    return hp === creature.hp
      ? err("noEffect")
      : ok({ creature: { ...creature, hp }, amount: hp - creature.hp });
  }
  const stamina = Math.min(max.stamina, creature.stamina + effect.amount);
  return stamina === creature.stamina
    ? err("noEffect")
    : ok({ creature: { ...creature, stamina }, amount: stamina - creature.stamina });
}

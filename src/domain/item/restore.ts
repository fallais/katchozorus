import { isFainted, statsOf, type Creature } from "../creature/creature";
import type { Species } from "../creature/species";
import { err, ok, type Result } from "../shared/result";
import type { ItemEffect } from "./item";

export type RestoreEffect = Extract<ItemEffect, { kind: "restoreHp" | "restoreStamina" }>;

export type RestoreError = "collapsed" | "noEffect";

export interface Restored {
  readonly creature: Creature;
  readonly amount: number;
}

/** Restoring items only work on creatures still standing, and never above their maximum. */
export function applyRestore(
  creature: Creature,
  species: Species,
  effect: RestoreEffect,
): Result<Restored, RestoreError> {
  if (isFainted(creature)) return err("collapsed");
  const max = statsOf(creature, species);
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

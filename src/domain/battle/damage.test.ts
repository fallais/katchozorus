import { describe, expect, it } from "vitest";
import { makeMove, sequenceRng } from "../testing/fixtures";
import {
  AFFINITY_BONUS,
  computeDamage,
  CRITICAL_MULTIPLIER,
  MIN_DAMAGE_ROLL,
  rollAccuracy,
  type DamageInput,
} from "./damage";

const NO_CRIT = 0.99;
const CRIT = 0;
const MAX_ROLL = 0.999999;

const base: DamageInput = {
  move: makeMove({ type: "herbivore", power: 60 }),
  attackerLevel: 15,
  attackerTypes: ["predator"],
  attack: 30,
  defense: 30,
  defenderTypes: ["aquatic"],
  attackerHpShare: 1,
};

// 60 power × 0.5 ratio × (15 + 10) / 25 = 30 before multipliers and roll.
const NEUTRAL_MAX = 30;

const damageOf = (input: DamageInput, critRoll = NO_CRIT, spreadRoll = MAX_ROLL) =>
  computeDamage(input, sequenceRng(critRoll, spreadRoll));

describe("computeDamage", () => {
  it("lets a keen move land critical hits at its own odds", () => {
    const keen = makeMove({
      type: "herbivore",
      power: 60,
      effect: { kind: "keen", criticalChance: 0.5 },
    });
    expect(damageOf({ ...base, move: keen }, 0.4).critical).toBe(true);
    expect(damageOf(base, 0.4).critical).toBe(false);
    expect(damageOf({ ...base, move: keen }, 0.6).critical).toBe(false);
  });

  it("strengthens a last-stand move as its user weakens", () => {
    const move = makeMove({
      type: "herbivore",
      power: 60,
      effect: { kind: "lastStand", maxBonus: 1 },
    });
    const at = (attackerHpShare: number) => damageOf({ ...base, move, attackerHpShare }).damage;
    expect(at(1)).toBe(damageOf(base).damage);
    expect(at(0.5)).toBe(Math.floor(NEUTRAL_MAX * 1.5 * MAX_ROLL));
    expect(at(0)).toBe(Math.floor(NEUTRAL_MAX * 2 * MAX_ROLL));
  });

  it("matches the formula for a neutral hit", () => {
    const result = damageOf(base);
    expect(result).toEqual({ damage: NEUTRAL_MAX - 1, effectiveness: 1, critical: false });
    expect(damageOf(base, NO_CRIT, 0).damage).toBe(Math.floor(NEUTRAL_MAX * MIN_DAMAGE_ROLL));
  });

  it("doubles against a weakness and halves against a resistance", () => {
    const strong = damageOf({ ...base, defenderTypes: ["predator"] });
    const weak = damageOf({ ...base, defenderTypes: ["armored"] });
    expect(strong.effectiveness).toBe(2);
    expect(strong.damage).toBe(Math.floor(NEUTRAL_MAX * 2 * MAX_ROLL));
    expect(weak.effectiveness).toBe(0.5);
    expect(weak.damage).toBe(Math.floor(NEUTRAL_MAX * 0.5 * MAX_ROLL));
  });

  it("applies the affinity bonus only for matching move types", () => {
    const matching = damageOf({ ...base, attackerTypes: ["herbivore"] });
    expect(matching.damage).toBe(Math.floor(NEUTRAL_MAX * AFFINITY_BONUS * MAX_ROLL));
    const typeless = damageOf({ ...base, move: makeMove({ type: null, power: 60 }) });
    expect(typeless.damage).toBe(NEUTRAL_MAX - 1);
  });

  it("applies critical hits", () => {
    const result = damageOf(base, CRIT);
    expect(result.critical).toBe(true);
    expect(result.damage).toBe(Math.floor(NEUTRAL_MAX * CRITICAL_MULTIPLIER * MAX_ROLL));
  });

  it("scales smoothly with lopsided stats instead of exploding", () => {
    const crushing = damageOf({ ...base, attack: 1000, defense: 1 });
    expect(crushing.damage).toBeLessThanOrEqual(NEUTRAL_MAX * 2);
  });

  it("always deals at least 1 damage", () => {
    const feeble = damageOf({
      ...base,
      move: makeMove({ type: "predator", power: 1 }),
      attack: 1,
      defense: 999,
      defenderTypes: ["armored", "sky"],
    });
    expect(feeble.damage).toBe(1);
  });

  it("deals no damage with zero-power moves and consumes no rolls", () => {
    const status = computeDamage({ ...base, move: makeMove({ power: 0 }) }, sequenceRng());
    expect(status.damage).toBe(0);
  });
});

describe("rollAccuracy", () => {
  it("never misses with 100 accuracy", () => {
    expect(rollAccuracy(makeMove({ accuracy: 100 }), sequenceRng())).toBe(true);
  });

  it("hits when the roll is under the accuracy", () => {
    const move = makeMove({ accuracy: 90 });
    expect(rollAccuracy(move, sequenceRng(0.89))).toBe(true);
    expect(rollAccuracy(move, sequenceRng(0.9))).toBe(false);
  });
});

import type { Move } from "../creature/move";
import type { Species } from "../creature/species";
import type { Stats } from "../creature/stats";
import type { Rng } from "../shared/random";

/** Replays the given values in order; fails loudly if a test consumes more rolls than expected. */
export function sequenceRng(...values: readonly number[]): Rng {
  let index = 0;
  return {
    next() {
      const value = values[index];
      if (value === undefined)
        throw new Error(`sequenceRng exhausted after ${values.length} rolls`);
      index += 1;
      return value;
    },
  };
}

export const constantRng = (value: number): Rng => ({ next: () => value });

const flatStats = (value: number): Stats => ({
  hp: value,
  attack: value,
  defense: value,
  speed: value,
  stamina: value,
});

export function makeSpecies(overrides: Partial<Species> = {}): Species {
  return {
    id: "testodon",
    dexNumber: 1,
    name: "Testodon",
    types: ["predator"],
    stages: [
      { stage: "hatchling", minLevel: 1, baseStats: flatStats(50) },
      { stage: "juvenile", minLevel: 10, baseStats: flatStats(70) },
      { stage: "adult", minLevel: 20, baseStats: flatStats(90) },
    ],
    catchRate: 0.5,
    xpYield: 50,
    learnset: [
      { level: 1, moveId: "a" },
      { level: 1, moveId: "b" },
      { level: 5, moveId: "c" },
      { level: 8, moveId: "d" },
      { level: 12, moveId: "e" },
    ],
    dex: {
      meaning: "Test tooth",
      period: "Test period",
      size: { kind: "length", meters: 1 },
      weightKg: 1,
      description: "A test creature.",
      funFact: "It only exists in tests.",
    },
    ...overrides,
  };
}

export function makeMove(overrides: Partial<Move> = {}): Move {
  return {
    id: "test-move",
    name: "Test Move",
    type: "predator",
    power: 60,
    accuracy: 100,
    staminaCost: 5,
    ...overrides,
  };
}

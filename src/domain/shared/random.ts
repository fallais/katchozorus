/** Source of uniformly distributed numbers in [0, 1). Injected so game rules stay deterministic under test. */
export interface Rng {
  next(): number;
}

/** Mulberry32: tiny, fast, and good enough statistically for gameplay rolls. */
export function createSeededRng(seed: number): Rng {
  let state = seed >>> 0;
  return {
    next() {
      state = (state + 0x6d2b79f5) >>> 0;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
  };
}

export function randomInt(rng: Rng, min: number, max: number): number {
  if (!Number.isInteger(min) || !Number.isInteger(max) || max < min) {
    throw new RangeError(`Invalid integer range [${min}, ${max}]`);
  }
  return min + Math.floor(rng.next() * (max - min + 1));
}

export function chance(rng: Rng, probability: number): boolean {
  return rng.next() < probability;
}

export function pickWeighted<T extends { readonly weight: number }>(
  rng: Rng,
  entries: readonly T[],
): T {
  let total = 0;
  for (const entry of entries) {
    if (!(entry.weight > 0)) throw new RangeError("Weights must be positive");
    total += entry.weight;
  }
  if (total === 0) throw new RangeError("Cannot pick from an empty list");

  let roll = rng.next() * total;
  let last: T | undefined;
  for (const entry of entries) {
    roll -= entry.weight;
    if (roll < 0) return entry;
    last = entry;
  }
  // Floating-point residue can leave roll at exactly 0 after the loop.
  if (last === undefined) throw new RangeError("Cannot pick from an empty list");
  return last;
}

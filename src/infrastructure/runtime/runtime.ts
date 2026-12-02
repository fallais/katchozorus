import type { Clock } from "@/application/ports/Clock";
import type { IdGenerator } from "@/application/ports/IdGenerator";
import { createSeededRng, type Rng } from "@/domain/shared/random";

export const cryptoIdGenerator: IdGenerator = { next: () => crypto.randomUUID() };

export const systemClock: Clock = { now: () => Date.now() };

/** Gameplay rolls use a fast seeded generator; only the seed comes from the platform's CSPRNG. */
export function createRuntimeRng(): Rng {
  const [seed = 0] = crypto.getRandomValues(new Uint32Array(1));
  return createSeededRng(seed);
}

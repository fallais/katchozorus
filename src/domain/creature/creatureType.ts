export const CREATURE_TYPES = [
  "predator",
  "herbivore",
  "armored",
  "sky",
  "aquatic",
  "volcanic",
  "swamp",
  "iceAge",
] as const;

export type CreatureType = (typeof CREATURE_TYPES)[number];

export const SUPER_EFFECTIVE = 2;
export const NOT_VERY_EFFECTIVE = 0.5;

interface Matchup {
  readonly strongAgainst: readonly CreatureType[];
  readonly weakAgainst: readonly CreatureType[];
}

const CHART: Readonly<Record<CreatureType, Matchup>> = {
  predator: { strongAgainst: ["herbivore", "iceAge"], weakAgainst: ["armored", "sky"] },
  herbivore: { strongAgainst: ["predator", "volcanic"], weakAgainst: ["armored", "swamp"] },
  armored: { strongAgainst: ["predator", "sky"], weakAgainst: ["armored", "swamp"] },
  sky: { strongAgainst: ["aquatic", "herbivore"], weakAgainst: ["armored", "iceAge"] },
  aquatic: { strongAgainst: ["volcanic", "armored"], weakAgainst: ["aquatic", "swamp"] },
  volcanic: { strongAgainst: ["swamp", "iceAge"], weakAgainst: ["volcanic", "aquatic"] },
  swamp: { strongAgainst: ["aquatic", "armored"], weakAgainst: ["volcanic", "sky"] },
  iceAge: { strongAgainst: ["sky", "swamp"], weakAgainst: ["volcanic", "iceAge"] },
};

export function typeMultiplier(attack: CreatureType, defender: CreatureType): number {
  const matchup = CHART[attack];
  if (matchup.strongAgainst.includes(defender)) return SUPER_EFFECTIVE;
  if (matchup.weakAgainst.includes(defender)) return NOT_VERY_EFFECTIVE;
  return 1;
}

/** Typeless attacks (`null`) are always neutral. Dual types multiply. */
export function effectiveness(
  attack: CreatureType | null,
  defenderTypes: readonly CreatureType[],
): number {
  if (attack === null) return 1;
  let multiplier = 1;
  for (const defender of defenderTypes) multiplier *= typeMultiplier(attack, defender);
  return multiplier;
}

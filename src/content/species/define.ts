import type { CreatureType } from "@/domain/creature/creatureType";
import type { DexEntry, Species, StageDefinition } from "@/domain/creature/species";
import type { Stats } from "@/domain/creature/stats";
import type { Localized } from "@/domain/shared/language";
import type { MoveId } from "../moves";

export interface SpeciesText {
  /** Translation of the scientific name, e.g. "Roof lizard". */
  readonly meaning: string;
  /** How it behaves in the game world. */
  readonly description: string;
  /** A real fact from paleontology. */
  readonly funFact: string;
}

export interface SpeciesContent extends Species {
  readonly text: Localized<SpeciesText>;
}

export interface SpeciesDefinition<Id extends string> {
  readonly id: Id;
  readonly dexNumber: number;
  readonly name: string;
  readonly types: readonly [CreatureType] | readonly [CreatureType, CreatureType];
  /** Base stats of the adult stage; younger stages are scaled down from these. */
  readonly adultStats: Stats;
  /** Levels at which it becomes a juvenile, then an adult. */
  readonly growsAt: readonly [juvenile: number, adult: number];
  readonly catchRate: number;
  readonly xpYield: number;
  readonly learnset: readonly (readonly [level: number, moveId: MoveId])[];
  readonly dex: DexEntry;
  readonly text: Localized<SpeciesText>;
}

const HATCHLING_SCALE = 0.65;
const JUVENILE_SCALE = 0.82;

function scaleStats(stats: Stats, factor: number): Stats {
  return {
    hp: Math.round(stats.hp * factor),
    attack: Math.round(stats.attack * factor),
    defense: Math.round(stats.defense * factor),
    speed: Math.round(stats.speed * factor),
    stamina: Math.round(stats.stamina * factor),
  };
}

export function defineSpecies<const Id extends string>({
  adultStats,
  growsAt: [juvenileAt, adultAt],
  learnset,
  ...rest
}: SpeciesDefinition<Id>): SpeciesContent & { readonly id: Id } {
  const stages: readonly [StageDefinition, StageDefinition, StageDefinition] = [
    { stage: "hatchling", minLevel: 1, baseStats: scaleStats(adultStats, HATCHLING_SCALE) },
    { stage: "juvenile", minLevel: juvenileAt, baseStats: scaleStats(adultStats, JUVENILE_SCALE) },
    { stage: "adult", minLevel: adultAt, baseStats: adultStats },
  ];
  return {
    ...rest,
    stages,
    learnset: learnset.map(([level, moveId]) => ({ level, moveId })),
  };
}

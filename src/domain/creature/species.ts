import type { CreatureType } from "./creatureType";
import type { GeologicSpan } from "./geologicTime";
import type { Stats } from "./stats";

export const GROWTH_STAGES = ["hatchling", "juvenile", "adult"] as const;
export type GrowthStage = (typeof GROWTH_STAGES)[number];

export interface StageDefinition {
  readonly stage: GrowthStage;
  readonly minLevel: number;
  readonly baseStats: Stats;
}

export interface LearnsetEntry {
  readonly level: number;
  readonly moveId: string;
}

/** Measurable facts for the Dino-Dex. Descriptive text is content, kept per language. */
export interface DexEntry {
  readonly period: GeologicSpan;
  readonly size: { readonly kind: "length" | "wingspan"; readonly meters: number };
  readonly weightKg: number;
}

export interface Species {
  readonly id: string;
  readonly dexNumber: number;
  /** Scientific name, the same in every language. */
  readonly name: string;
  readonly types: readonly [CreatureType] | readonly [CreatureType, CreatureType];
  readonly stages: readonly [StageDefinition, StageDefinition, StageDefinition];
  /** Base probability (0–1) of taming at full health with a standard lure. */
  readonly catchRate: number;
  readonly xpYield: number;
  readonly learnset: readonly LearnsetEntry[];
  readonly dex: DexEntry;
}

export function stageAt(species: Species, level: number): StageDefinition {
  const [hatchling, juvenile, adult] = species.stages;
  if (level >= adult.minLevel) return adult;
  if (level >= juvenile.minLevel) return juvenile;
  return hatchling;
}

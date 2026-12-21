import { typeMultiplier, type CreatureType } from "@/domain/creature/creatureType";
import type { Species } from "@/domain/creature/species";
import type { EncounterTable } from "@/domain/world/encounter";
import { residentsOf } from "./whereabouts";

/** How one type fares against every other, from both sides of a hit. */
export interface TypeMatchup {
  readonly type: CreatureType;
  /** Defenders its moves hit twice as hard. */
  readonly strongAgainst: readonly CreatureType[];
  /** Defenders its moves hit half as hard. */
  readonly weakAgainst: readonly CreatureType[];
  /** Attacking types whose moves hit it twice as hard. */
  readonly hurtMostBy: readonly CreatureType[];
  /** Attacking types whose moves hit it half as hard. */
  readonly shrugsOff: readonly CreatureType[];
}

export function typeMatchups(types: readonly CreatureType[]): readonly TypeMatchup[] {
  const where = (test: (other: CreatureType) => boolean) => types.filter(test);
  return types.map((type) => ({
    type,
    strongAgainst: where((other) => typeMultiplier(type, other) > 1),
    weakAgainst: where((other) => typeMultiplier(type, other) < 1),
    hurtMostBy: where((other) => typeMultiplier(other, type) > 1),
    shrugsOff: where((other) => typeMultiplier(other, type) < 1),
  }));
}

export interface TypeGuideEntry extends TypeMatchup {
  /** The wild creatures of this type a player meets first, lowest level first. */
  readonly firstMet: readonly string[];
}

/** The lowest level each species is met at in the wild. */
function firstLevels(tables: readonly EncounterTable[]): ReadonlyMap<string, number> {
  const levels = new Map<string, number>();
  for (const table of tables) {
    for (const { speciesId, minLevel } of residentsOf(table)) {
      levels.set(speciesId, Math.min(minLevel, levels.get(speciesId) ?? minLevel));
    }
  }
  return levels;
}

/** Each type's matchups, with the first `examples` wild creatures of that type a player meets. */
export function typeGuide(
  types: readonly CreatureType[],
  species: readonly Species[],
  tables: readonly EncounterTable[],
  examples: number,
): readonly TypeGuideEntry[] {
  const levels = firstLevels(tables);
  const wild = species
    .filter((entry) => levels.has(entry.id))
    .sort((a, b) => (levels.get(a.id) ?? 0) - (levels.get(b.id) ?? 0) || a.dexNumber - b.dexNumber);
  return typeMatchups(types).map((matchup) => ({
    ...matchup,
    firstMet: wild
      .filter((entry) => entry.types.includes(matchup.type))
      .slice(0, examples)
      .map((entry) => entry.id),
  }));
}

/** Orders types so that each one's moves hit the next one's hard, as the starters' do. */
export function typeLoop(types: readonly CreatureType[]): readonly CreatureType[] {
  const [first] = types;
  if (first === undefined) return [];
  const loop: CreatureType[] = [first];
  while (loop.length < types.length) {
    const last = loop[loop.length - 1] ?? first;
    const next = types.find((type) => !loop.includes(type) && typeMultiplier(last, type) > 1);
    if (next === undefined) throw new Error(`These types do not make a loop: ${types.join(", ")}`);
    loop.push(next);
  }
  if (typeMultiplier(loop[loop.length - 1] ?? first, first) <= 1) {
    throw new Error(`These types do not close a loop: ${types.join(", ")}`);
  }
  return loop;
}

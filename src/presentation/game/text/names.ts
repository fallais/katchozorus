import { getSpecies } from "@/content/catalog";
import type { Creature } from "@/domain/creature/creature";

/** Species names are scientific names, so they read the same in every language. */
export const creatureName = (creature: Creature): string =>
  creature.nickname ?? getSpecies(creature.speciesId).name;

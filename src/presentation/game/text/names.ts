import { getItem, getMove, getSpecies } from "@/content/catalog";
import type { Creature } from "@/domain/creature/creature";

export const creatureName = (creature: Creature): string =>
  creature.nickname ?? getSpecies(creature.speciesId).name;

export const moveName = (moveId: string): string => getMove(moveId).name;

export const itemName = (itemId: string): string => getItem(itemId).name;

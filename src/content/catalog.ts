import type { Catalog } from "@/domain/catalog";
import { ENCOUNTER_TABLES, type EncounterTableId } from "./encounters";
import { findGatherNode, type GatherNodeContent } from "./gatherNodes";
import { ITEMS, type ItemContent } from "./items";
import { EXHAUSTED_MOVE_ID, MOVES, type MoveContent } from "./moves";
import { findQuest, QUESTS, type QuestContent } from "./quests";
import { findRecipe, RECIPES, type RecipeContent } from "./recipes";
import { findShop } from "./shops";
import { findSetBattle, SET_BATTLES, type SetBattleContent } from "./setBattles";
import { SPECIES } from "./species";
import type { SpeciesContent } from "./species/define";

const indexById = <T extends { readonly id: string }>(
  entries: readonly T[],
): ReadonlyMap<string, T> => new Map(entries.map((entry) => [entry.id, entry]));

const speciesById: ReadonlyMap<string, SpeciesContent> = indexById<SpeciesContent>(SPECIES);
const movesById: ReadonlyMap<string, MoveContent> = indexById<MoveContent>(MOVES);
const itemsById: ReadonlyMap<string, ItemContent> = indexById<ItemContent>(ITEMS);

export const findSpecies = (id: string): SpeciesContent | undefined => speciesById.get(id);
export const findMove = (id: string): MoveContent | undefined => movesById.get(id);
export const findItem = (id: string): ItemContent | undefined => itemsById.get(id);

function orThrow<T>(value: T | undefined, kind: string, id: string): T {
  if (value === undefined) throw new Error(`Unknown ${kind}: ${id}`);
  return value;
}

export const getSpecies = (id: string): SpeciesContent => orThrow(findSpecies(id), "species", id);
export const getMove = (id: string): MoveContent => orThrow(findMove(id), "move", id);
export const getItem = (id: string): ItemContent => orThrow(findItem(id), "item", id);
export const getQuest = (id: string): QuestContent => orThrow(findQuest(id), "quest", id);
export const getSetBattle = (id: string): SetBattleContent =>
  orThrow(findSetBattle(id), "set battle", id);
export const getGatherNode = (id: string): GatherNodeContent =>
  orThrow(findGatherNode(id), "gather node", id);
export const getRecipe = (id: string): RecipeContent => orThrow(findRecipe(id), "recipe", id);

export const catalog: Catalog = {
  species: getSpecies,
  allSpecies: SPECIES,
  move: getMove,
  item: getItem,
  encounterTable: (id) =>
    Object.hasOwn(ENCOUNTER_TABLES, id) ? ENCOUNTER_TABLES[id as EncounterTableId] : undefined,
  quest: getQuest,
  allQuests: QUESTS,
  allSetBattles: SET_BATTLES,
  gatherNode: getGatherNode,
  recipe: getRecipe,
  allRecipes: RECIPES,
  shop: findShop,
  exhaustedMoveId: EXHAUSTED_MOVE_ID,
};

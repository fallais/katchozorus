import type { SetBattle } from "./battle/setBattle";
import type { Move } from "./creature/move";
import type { Species } from "./creature/species";
import type { Item } from "./item/item";
import type { Shop } from "./item/shop";
import type { Recipe } from "./profession/crafting";
import type { GatherNode } from "./profession/gathering";
import type { Quest } from "./quest/quest";
import type { EncounterTable } from "./world/encounter";

/** Read-only access to game content. Lookups of unknown ids throw: content ids are validated at the edges. */
export interface Catalog {
  species(id: string): Species;
  readonly allSpecies: readonly Species[];
  move(id: string): Move;
  item(id: string): Item;
  encounterTable(id: string): EncounterTable | undefined;
  quest(id: string): Quest;
  /** In story order. */
  readonly allQuests: readonly Quest[];
  readonly allSetBattles: readonly SetBattle[];
  gatherNode(id: string): GatherNode;
  recipe(id: string): Recipe;
  /** By profession, then by level. */
  readonly allRecipes: readonly Recipe[];
  /** The shop a character keeps, if any. */
  shop(keeperId: string): Shop | undefined;
  /** Free move used when a creature cannot afford any of its own. */
  readonly exhaustedMoveId: string;
}

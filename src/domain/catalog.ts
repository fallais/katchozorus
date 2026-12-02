import type { Move } from "./creature/move";
import type { Species } from "./creature/species";
import type { Item } from "./item/item";
import type { EncounterTable } from "./world/encounter";

/** Read-only access to game content. Lookups of unknown ids throw: content ids are validated at the edges. */
export interface Catalog {
  species(id: string): Species;
  readonly allSpecies: readonly Species[];
  move(id: string): Move;
  item(id: string): Item;
  encounterTable(id: string): EncounterTable | undefined;
  /** Free move used when a creature cannot afford any of its own. */
  readonly exhaustedMoveId: string;
}

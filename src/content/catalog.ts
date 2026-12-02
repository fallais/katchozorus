import type { Move } from "@/domain/creature/move";
import type { Species } from "@/domain/creature/species";
import type { Item } from "@/domain/item/item";
import { ITEMS } from "./items";
import { MOVES } from "./moves";
import { SPECIES } from "./species";

const indexById = <T extends { readonly id: string }>(
  entries: readonly T[],
): ReadonlyMap<string, T> => new Map(entries.map((entry) => [entry.id, entry]));

const speciesById: ReadonlyMap<string, Species> = indexById<Species>(SPECIES);
const movesById: ReadonlyMap<string, Move> = indexById<Move>(MOVES);
const itemsById: ReadonlyMap<string, Item> = indexById<Item>(ITEMS);

export const findSpecies = (id: string): Species | undefined => speciesById.get(id);
export const findMove = (id: string): Move | undefined => movesById.get(id);
export const findItem = (id: string): Item | undefined => itemsById.get(id);

function orThrow<T>(value: T | undefined, kind: string, id: string): T {
  if (value === undefined) throw new Error(`Unknown ${kind}: ${id}`);
  return value;
}

export const getSpecies = (id: string): Species => orThrow(findSpecies(id), "species", id);
export const getMove = (id: string): Move => orThrow(findMove(id), "move", id);
export const getItem = (id: string): Item => orThrow(findItem(id), "item", id);

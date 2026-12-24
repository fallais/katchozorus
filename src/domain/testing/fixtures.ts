import type { SetBattle } from "../battle/setBattle";
import type { Catalog } from "../catalog";
import type { Move } from "../creature/move";
import type { Species } from "../creature/species";
import type { Stats } from "../creature/stats";
import type { Item } from "../item/item";
import type { Shop } from "../item/shop";
import type { Recipe } from "../profession/crafting";
import type { GatherNode } from "../profession/gathering";
import type { Quest } from "../quest/quest";
import type { SaveData } from "../save/saveData";
import type { Rng } from "../shared/random";
import type { EncounterTable } from "../world/encounter";

/** Replays the given values in order; fails loudly if a test consumes more rolls than expected. */
export function sequenceRng(...values: readonly number[]): Rng {
  let index = 0;
  return {
    next() {
      const value = values[index];
      if (value === undefined)
        throw new Error(`sequenceRng exhausted after ${values.length} rolls`);
      index += 1;
      return value;
    },
  };
}

export const constantRng = (value: number): Rng => ({ next: () => value });

const flatStats = (value: number): Stats => ({
  hp: value,
  attack: value,
  defense: value,
  speed: value,
  stamina: value,
});

export function makeSpecies(overrides: Partial<Species> = {}): Species {
  return {
    id: "testodon",
    dexNumber: 1,
    name: "Testodon",
    types: ["predator"],
    stages: [
      { stage: "hatchling", minLevel: 1, baseStats: flatStats(50) },
      { stage: "juvenile", minLevel: 10, baseStats: flatStats(70) },
      { stage: "adult", minLevel: 20, baseStats: flatStats(90) },
    ],
    catchRate: 0.5,
    xpYield: 50,
    learnset: [
      { level: 1, moveId: "a" },
      { level: 1, moveId: "b" },
      { level: 5, moveId: "c" },
      { level: 8, moveId: "d" },
      { level: 12, moveId: "e" },
    ],
    dex: {
      period: { unit: "jurassic", part: "late", fromMa: 150, toMa: 145 },
      size: { kind: "length", meters: 1 },
      weightKg: 1,
    },
    ...overrides,
  };
}

export function makeMove(overrides: Partial<Move> = {}): Move {
  return {
    id: "test-move",
    type: "predator",
    power: 60,
    accuracy: 100,
    staminaCost: 5,
    ...overrides,
  };
}

export const EXHAUSTED_MOVE = makeMove({
  id: "flail",
  type: null,
  power: 20,
  accuracy: 100,
  staminaCost: 0,
});

export interface CatalogContents {
  readonly species?: readonly Species[];
  readonly moves?: readonly Move[];
  readonly items?: readonly Item[];
  readonly encounterTables?: Readonly<Record<string, EncounterTable>>;
  readonly quests?: readonly Quest[];
  readonly setBattles?: readonly SetBattle[];
  readonly gatherNodes?: readonly GatherNode[];
  readonly recipes?: readonly Recipe[];
  readonly shops?: readonly Shop[];
}

/** In-memory catalog; the exhausted move is always included. */
export function makeCatalog(contents: CatalogContents = {}): Catalog {
  const byId = <T extends { readonly id: string }>(kind: string, entries: readonly T[]) => {
    const map = new Map(entries.map((entry) => [entry.id, entry]));
    return (id: string): T => {
      const entry = map.get(id);
      if (entry === undefined) throw new Error(`Unknown ${kind}: ${id}`);
      return entry;
    };
  };
  const tables = contents.encounterTables ?? {};
  return {
    species: byId("species", contents.species ?? []),
    allSpecies: contents.species ?? [],
    move: byId("move", [...(contents.moves ?? []), EXHAUSTED_MOVE]),
    item: byId("item", contents.items ?? []),
    encounterTable: (id) => (Object.hasOwn(tables, id) ? tables[id] : undefined),
    quest: byId("quest", contents.quests ?? []),
    allQuests: contents.quests ?? [],
    allSetBattles: contents.setBattles ?? [],
    gatherNode: byId("gather node", contents.gatherNodes ?? []),
    recipe: byId("recipe", contents.recipes ?? []),
    allRecipes: contents.recipes ?? [],
    shop: (keeperId) => contents.shops?.find((shop) => shop.keeperId === keeperId),
    exhaustedMoveId: EXHAUSTED_MOVE.id,
  };
}

/** A fresh save with an empty team; tests override what they care about. */
export function makeSave(overrides: Partial<SaveData> = {}): SaveData {
  return {
    savedAt: 0,
    playtimeMs: 0,
    player: { name: "Ari", trainerId: "me", mapId: "town", x: 0, y: 0, facing: "down" },
    continents: ["land"],
    party: [],
    storage: [],
    dex: { seen: [], caught: [], fossils: {} },
    inventory: {},
    money: 0,
    badges: [],
    flags: {},
    quests: {},
    professions: { herbalism: 0, mining: 0, digging: 0 },
    professionCaps: { herbalism: 10, mining: 10, digging: 10 },
    gathered: {},
    linkedRest: null,
    daily: { day: 0, taken: {} },
    ...overrides,
  };
}

export function makeGatherNode(overrides: Partial<GatherNode> = {}): GatherNode {
  return {
    id: "fern-patch",
    profession: "herbalism",
    level: 1,
    xp: 10,
    regrowMs: 60_000,
    yield: { itemId: "frond", min: 1, max: 3 },
    bonus: null,
    finds: [],
    ...overrides,
  };
}

export function makeRecipe(overrides: Partial<Recipe> = {}): Recipe {
  return {
    id: "salve",
    profession: "herbalism",
    level: 1,
    xp: 12,
    ingredients: { frond: 3 },
    output: { itemId: "salve", count: 1 },
    ...overrides,
  };
}

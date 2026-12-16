import type { Recipe } from "@/domain/profession/crafting";
import type { ItemId } from "./items";

export interface RecipeContent extends Recipe {
  readonly ingredients: Partial<Readonly<Record<ItemId, number>>>;
  readonly output: Recipe["output"] & { readonly itemId: ItemId };
}

/** What the professions can make, by profession and then by level. */
export const RECIPES = [
  {
    id: "fern-salve",
    profession: "herbalism",
    level: 1,
    xp: 12,
    ingredients: { "fern-frond": 3 },
    output: { itemId: "fern-salve", count: 1 },
  },
  {
    id: "horsetail-poultice",
    profession: "herbalism",
    level: 6,
    xp: 20,
    ingredients: { "horsetail-stem": 3, "fern-frond": 1 },
    output: { itemId: "horsetail-poultice", count: 1 },
  },
  {
    id: "cone-flower-nectar",
    profession: "herbalism",
    level: 10,
    xp: 24,
    ingredients: { "cone-flower-bud": 3 },
    output: { itemId: "cone-flower-nectar", count: 1 },
  },
  {
    id: "emberroot-tonic",
    profession: "herbalism",
    level: 14,
    xp: 30,
    ingredients: { emberroot: 2, "horsetail-stem": 2 },
    output: { itemId: "emberroot-tonic", count: 1 },
  },
  {
    id: "forkfern-balm",
    profession: "herbalism",
    level: 16,
    xp: 34,
    ingredients: { "forkfern-leaf": 3, "horsetail-stem": 1 },
    output: { itemId: "forkfern-balm", count: 1 },
  },
  {
    id: "forkfern-tea",
    profession: "herbalism",
    level: 18,
    xp: 36,
    ingredients: { "forkfern-leaf": 2, "cone-flower-bud": 2 },
    output: { itemId: "forkfern-tea", count: 1 },
  },
  {
    id: "forkfern-wrap",
    profession: "herbalism",
    level: 20,
    xp: 40,
    ingredients: { "forkfern-leaf": 3, emberroot: 1, "horsetail-stem": 2 },
    output: { itemId: "forkfern-wrap", count: 1 },
  },
  {
    id: "amber-lure",
    profession: "mining",
    level: 3,
    xp: 14,
    ingredients: { "raw-amber": 2, flint: 1 },
    output: { itemId: "amber-lure", count: 1 },
  },
  {
    id: "clear-amber",
    profession: "mining",
    level: 12,
    xp: 28,
    ingredients: { "raw-amber": 3, obsidian: 1 },
    output: { itemId: "clear-amber", count: 1 },
  },
  {
    id: "stonewood-lure",
    profession: "mining",
    level: 16,
    xp: 34,
    ingredients: { stonewood: 2, obsidian: 1 },
    output: { itemId: "stonewood-lure", count: 1 },
  },
  {
    id: "black-glass-lure",
    profession: "mining",
    level: 20,
    xp: 40,
    ingredients: { obsidian: 2, stonewood: 1, "raw-amber": 2 },
    output: { itemId: "black-glass-lure", count: 1 },
  },
  {
    id: "bone-lure",
    profession: "digging",
    level: 3,
    xp: 14,
    ingredients: { "bone-shard": 2, flint: 1 },
    output: { itemId: "bone-lure", count: 1 },
  },
  {
    id: "warming-stone",
    profession: "digging",
    level: 8,
    xp: 22,
    ingredients: { "shale-flake": 2, "horsetail-stem": 1 },
    output: { itemId: "warming-stone", count: 1 },
  },
  {
    id: "salt-lick",
    profession: "digging",
    level: 10,
    xp: 26,
    ingredients: { "shell-grit": 2, "cycad-nut": 1 },
    output: { itemId: "salt-lick", count: 1 },
  },
  {
    id: "disc-lure",
    profession: "digging",
    level: 13,
    xp: 30,
    ingredients: { "swimmer-disc": 2, flint: 1 },
    output: { itemId: "disc-lure", count: 1 },
  },
  {
    id: "stone-splint",
    profession: "digging",
    level: 14,
    xp: 32,
    ingredients: { "stone-page": 2, "horsetail-stem": 2 },
    output: { itemId: "stone-splint", count: 1 },
  },
  {
    id: "hearth-disc",
    profession: "digging",
    level: 17,
    xp: 36,
    ingredients: { "swimmer-disc": 2, emberroot: 1, "shale-flake": 1 },
    output: { itemId: "hearth-disc", count: 1 },
  },
  {
    id: "old-sea-salt",
    profession: "digging",
    level: 20,
    xp: 40,
    ingredients: { "shell-grit": 3, "stone-page": 1, "swimmer-disc": 1 },
    output: { itemId: "old-sea-salt", count: 1 },
  },
] as const satisfies readonly RecipeContent[];

export type RecipeId = (typeof RECIPES)[number]["id"];

const byId: ReadonlyMap<string, RecipeContent> = new Map(
  RECIPES.map((recipe): [string, RecipeContent] => [recipe.id, recipe]),
);

export const findRecipe = (id: string): RecipeContent | undefined => byId.get(id);

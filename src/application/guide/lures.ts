import type { Item } from "@/domain/item/item";
import type { Shop } from "@/domain/item/shop";
import type { Recipe } from "@/domain/profession/crafting";
import type { ProfessionId } from "@/domain/profession/profession";

/** `later`: only once a quest has put it on a shelf. */
export type LureSale = "always" | "later" | "never";

export interface LureGuideEntry {
  readonly itemId: string;
  readonly bonus: number;
  readonly price: number;
  readonly sale: LureSale;
  /** Whether every trader sells it from the start. */
  readonly soldEverywhere: boolean;
  readonly recipe: {
    readonly profession: ProfessionId;
    readonly level: number;
    readonly ingredients: readonly { readonly itemId: string; readonly count: number }[];
  } | null;
}

export interface LureSources {
  readonly items: readonly Item[];
  readonly recipes: readonly Recipe[];
  readonly shops: readonly Shop[];
}

/** Every lure, weakest first, with whether traders sell it and how it is made. */
export function lureGuide({ items, recipes, shops }: LureSources): readonly LureGuideEntry[] {
  return items
    .flatMap((item): LureGuideEntry[] => {
      if (item.effect.kind !== "lure") return [];
      const shelves = shops.flatMap((shop) =>
        shop.stock.filter((shelf) => shelf.itemId === item.id),
      );
      const fromStart = shelves.filter((shelf) => shelf.afterQuest === null);
      const recipe = recipes.find((candidate) => candidate.output.itemId === item.id);
      return [
        {
          itemId: item.id,
          bonus: item.effect.bonus,
          price: item.price,
          sale: shelves.length === 0 ? "never" : fromStart.length > 0 ? "always" : "later",
          soldEverywhere:
            shops.length > 0 &&
            shops.every((shop) =>
              shop.stock.some((shelf) => shelf.itemId === item.id && shelf.afterQuest === null),
            ),
          recipe:
            recipe === undefined
              ? null
              : {
                  profession: recipe.profession,
                  level: recipe.level,
                  ingredients: Object.entries(recipe.ingredients).map(([itemId, count]) => ({
                    itemId,
                    count,
                  })),
                },
        },
      ];
    })
    .sort((a, b) => a.bonus - b.bonus);
}

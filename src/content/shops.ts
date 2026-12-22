import type { Shop, ShopShelf } from "@/domain/item/shop";
import type { CharacterId } from "./characters";
import type { ItemId } from "./items";

interface ShopContent extends Shop {
  readonly keeperId: CharacterId;
  readonly stock: readonly (ShopShelf & { readonly itemId: ItemId })[];
}

const always = (itemId: ItemId) => ({ itemId, afterQuest: null });

/** Capitals have a trader. They sell what a traveller needs, never what a profession teaches. */
export const SHOPS: readonly ShopContent[] = [
  {
    keeperId: "duna",
    stock: [
      always("amber-lure"),
      always("fern-salve"),
      always("cycad-nut"),
      { itemId: "horsetail-poultice", afterQuest: "a-mark-on-the-post" },
      { itemId: "emberroot-tonic", afterQuest: "word-comes-back" },
    ],
  },
  {
    keeperId: "vado",
    stock: [
      always("amber-lure"),
      always("fern-salve"),
      always("cycad-nut"),
      always("horsetail-poultice"),
      { itemId: "emberroot-tonic", afterQuest: "before-the-spears" },
    ],
  },
  {
    keeperId: "pahi",
    stock: [
      always("amber-lure"),
      always("fern-salve"),
      always("cycad-nut"),
      always("horsetail-poultice"),
      always("emberroot-tonic"),
      { itemId: "forkfern-balm", afterQuest: "teeth-in-the-ash" },
      { itemId: "forkfern-tea", afterQuest: "teeth-in-the-ash" },
      { itemId: "stonewood-lure", afterQuest: "the-last-springs" },
    ],
  },
  {
    keeperId: "sela",
    stock: [
      always("amber-lure"),
      always("fern-salve"),
      always("cycad-nut"),
      always("horsetail-poultice"),
      always("emberroot-tonic"),
      always("forkfern-balm"),
      always("forkfern-tea"),
      always("stonewood-lure"),
      { itemId: "magnolia-salve", afterQuest: "the-long-night" },
      { itemId: "rainbow-lure", afterQuest: "the-tyrant" },
    ],
  },
  {
    keeperId: "dov",
    stock: [
      always("amber-lure"),
      always("black-glass-lure"),
      always("forkfern-wrap"),
      always("magnolia-salve"),
      always("old-sea-salt"),
      always("emberroot-tonic"),
      always("rainbow-lure"),
      { itemId: "lily-root-broth", afterQuest: "the-running-axe" },
      { itemId: "bloom-tonic", afterQuest: "the-bull-at-the-ford" },
      { itemId: "new-grass-wrap", afterQuest: "the-bear-at-the-cave" },
      { itemId: "feather-amber-lure", afterQuest: "the-empty-place" },
    ],
  },
  {
    keeperId: "bram",
    stock: [
      always("amber-lure"),
      always("black-glass-lure"),
      always("forkfern-wrap"),
      always("magnolia-salve"),
      always("old-sea-salt"),
      always("emberroot-tonic"),
      always("rainbow-lure"),
      always("lily-root-broth"),
      always("bloom-tonic"),
      { itemId: "new-grass-wrap", afterQuest: "a-fish-on-its-elbows" },
      { itemId: "feather-amber-lure", afterQuest: "the-shears" },
    ],
  },
];

const byKeeper: ReadonlyMap<string, ShopContent> = new Map(
  SHOPS.map((shop) => [shop.keeperId, shop]),
);

export const findShop = (keeperId: string): ShopContent | undefined => byKeeper.get(keeperId);

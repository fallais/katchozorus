import type { Item } from "@/domain/item/item";
import type { Localized } from "@/domain/shared/language";

export interface ItemText {
  readonly name: string;
  readonly description: string;
}

export interface ItemContent extends Item {
  readonly text: Localized<ItemText>;
}

export const ITEMS = [
  {
    id: "amber-lure",
    price: 200,
    effect: { kind: "lure", bonus: 1 },
    text: {
      en: {
        name: "Amber Lure",
        description: "A glowing chunk of amber that calms wild creatures.",
      },
      fr: {
        name: "Leurre d'ambre",
        description: "Un éclat d'ambre lumineux qui apaise les créatures sauvages.",
      },
    },
  },
  {
    id: "fern-salve",
    price: 300,
    effect: { kind: "restoreHp", amount: 25 },
    text: {
      en: { name: "Fern Salve", description: "A soothing paste of crushed ferns. Restores 25 HP." },
      fr: {
        name: "Baume de fougère",
        description: "Une pâte apaisante de fougères écrasées. Rend 25 PV.",
      },
    },
  },
  {
    id: "cycad-nut",
    price: 250,
    effect: { kind: "restoreStamina", amount: 12 },
    text: {
      en: { name: "Cycad Nut", description: "An energy-rich seed. Restores 12 stamina." },
      fr: {
        name: "Noix de cycas",
        description: "Une graine pleine d'énergie. Rend 12 points d'endurance.",
      },
    },
  },
] as const satisfies readonly ItemContent[];

export type ItemId = (typeof ITEMS)[number]["id"];

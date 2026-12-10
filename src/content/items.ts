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
  {
    id: "horsetail-poultice",
    price: 700,
    effect: { kind: "restoreHp", amount: 70 },
    text: {
      en: {
        name: "Horsetail Poultice",
        description: "Horsetail stems boiled soft and bound in a leaf. Restores 70 HP.",
      },
      fr: {
        name: "Cataplasme de prêle",
        description: "Des tiges de prêle bouillies et liées dans une feuille. Rend 70 PV.",
      },
    },
  },
  {
    id: "cone-flower-nectar",
    price: 650,
    effect: { kind: "restoreStamina", amount: 30 },
    text: {
      en: {
        name: "Cone-Flower Nectar",
        description:
          "Sweet night drops from a cone-flower, sealed in a shell. Restores 30 stamina.",
      },
      fr: {
        name: "Nectar de fleur-cône",
        description:
          "Les gouttes sucrées qu'une fleur-cône offre la nuit, scellées dans une coquille. Rend 30 points d'endurance.",
      },
    },
  },
  {
    id: "clear-amber",
    price: 600,
    effect: { kind: "lure", bonus: 1.5 },
    text: {
      en: {
        name: "Clear Amber",
        description:
          "Amber so clear the light passes straight through. Calms wild creatures better than an Amber Lure.",
      },
      fr: {
        name: "Ambre limpide",
        description:
          "Un ambre si clair que la lumière le traverse. Apaise les créatures sauvages mieux qu'un leurre d'ambre.",
      },
    },
  },
] as const satisfies readonly ItemContent[];

export type ItemId = (typeof ITEMS)[number]["id"];

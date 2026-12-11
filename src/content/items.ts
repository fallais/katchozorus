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
    id: "bone-lure",
    price: 350,
    effect: { kind: "lure", bonus: 1.2 },
    text: {
      en: {
        name: "Bone Lure",
        description:
          "Carved from bone gone to stone. Heavier than amber, and creatures trust its smell of old earth.",
      },
      fr: {
        name: "Leurre d'os",
        description:
          "Taillé dans de l'os devenu pierre. Plus lourd que l'ambre, et les créatures se fient à son odeur de vieille terre.",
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
  {
    id: "emberroot-tonic",
    price: 1200,
    effect: { kind: "revive", hpShare: 0.5 },
    text: {
      en: {
        name: "Emberroot Tonic",
        description:
          "A bitter red brew that wakes even a worn-out creature. Brings it back with half its HP.",
      },
      fr: {
        name: "Tonique de braiseracine",
        description:
          "Une infusion rouge et amère qui réveille même une créature épuisée. La relève avec la moitié de ses PV.",
      },
    },
  },
  {
    id: "warming-stone",
    price: 800,
    effect: { kind: "revive", hpShare: 0.25 },
    text: {
      en: {
        name: "Warming Stone",
        description:
          "Shale wrapped in horsetail and warmed over embers. Held to a worn-out creature, its slow heat wakes it with a little strength.",
      },
      fr: {
        name: "Pierre chauffante",
        description:
          "Du schiste enveloppé de prêle et chauffé sur les braises. Tenue contre une créature épuisée, sa chaleur lente la réveille avec un peu de force.",
      },
    },
  },
  {
    id: "fern-frond",
    price: 20,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Fern Frond",
        description: "A young frond, still curled at the tip. Crushed, it makes a salve.",
      },
      fr: {
        name: "Fronde de fougère",
        description: "Une jeune fronde, encore enroulée au bout. Écrasée, elle fait un baume.",
      },
    },
  },
  {
    id: "horsetail-stem",
    price: 40,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Horsetail Stem",
        description: "A jointed green stem that grates like sand. Boiled soft, it binds wounds.",
      },
      fr: {
        name: "Tige de prêle",
        description:
          "Une tige verte articulée, rêche comme du sable. Bouillie, elle referme les plaies.",
      },
    },
  },
  {
    id: "cone-flower-bud",
    price: 60,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Cone-Flower Bud",
        description: "A tight bud that opens only at night. Pressed, it gives a sweet nectar.",
      },
      fr: {
        name: "Bouton de fleur-cône",
        description:
          "Un bouton serré qui ne s'ouvre que la nuit. Pressé, il donne un nectar sucré.",
      },
    },
  },
  {
    id: "emberroot",
    price: 90,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Emberroot",
        description: "A red root that grows in warm ash. Even raw, it tingles on the tongue.",
      },
      fr: {
        name: "Braiseracine",
        description:
          "Une racine rouge qui pousse dans la cendre chaude. Même crue, elle pique la langue.",
      },
    },
  },
  {
    id: "flint",
    price: 20,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Flint",
        description: "A dark nodule in a white crust. Struck right, it splits into sharp flakes.",
      },
      fr: {
        name: "Silex",
        description:
          "Un rognon sombre dans une croûte blanche. Bien frappé, il éclate en éclats tranchants.",
      },
    },
  },
  {
    id: "bone-shard",
    price: 30,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Bone Shard",
        description:
          "A splinter of old bone turned to stone. It is heavier than bone, and carves like it.",
      },
      fr: {
        name: "Éclat d'os",
        description:
          "Un éclat de vieil os changé en pierre. Plus lourd qu'un os, il se sculpte pourtant pareil.",
      },
    },
  },
  {
    id: "shale-flake",
    price: 40,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Shale Flake",
        description:
          "Grey stone that splits into thin sheets. Now and then a fin lies pressed between two of them.",
      },
      fr: {
        name: "Plaque de schiste",
        description:
          "Une pierre grise qui se fend en feuilles fines. Parfois, une nageoire est pressée entre deux.",
      },
    },
  },
  {
    id: "raw-amber",
    price: 50,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Raw Amber",
        description:
          "Old tree resin turned to stone, dull under its crust. Shaped, it makes lures.",
      },
      fr: {
        name: "Ambre brut",
        description:
          "De la vieille résine changée en pierre, terne sous sa croûte. Taillée, elle donne des leurres.",
      },
    },
  },
  {
    id: "obsidian",
    price: 80,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Obsidian",
        description: "Black volcanic glass. Its edge is fine enough to polish amber clear.",
      },
      fr: {
        name: "Obsidienne",
        description:
          "Du verre volcanique noir. Son fil est assez fin pour polir l'ambre jusqu'à le rendre limpide.",
      },
    },
  },
] as const satisfies readonly ItemContent[];

export type ItemId = (typeof ITEMS)[number]["id"];

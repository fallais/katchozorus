import type { Item } from "@/domain/item/item";

export const ITEMS = [
  {
    id: "amber-lure",
    name: "Amber Lure",
    description: "A glowing chunk of amber that calms wild creatures.",
    price: 200,
    effect: { kind: "lure", bonus: 1 },
  },
  {
    id: "fern-salve",
    name: "Fern Salve",
    description: "A soothing paste of crushed ferns. Restores 25 HP.",
    price: 300,
    effect: { kind: "restoreHp", amount: 25 },
  },
  {
    id: "cycad-nut",
    name: "Cycad Nut",
    description: "An energy-rich seed. Restores 12 stamina.",
    price: 250,
    effect: { kind: "restoreStamina", amount: 12 },
  },
] as const satisfies readonly Item[];

export type ItemId = (typeof ITEMS)[number]["id"];

import { defineSpecies } from "./define";

export const arctodus = defineSpecies({
  id: "arctodus",
  dexNumber: 109,
  name: "Arctodus",
  types: ["iceAge", "predator"],
  adultStats: { hp: 105, attack: 110, defense: 85, speed: 80, stamina: 95 },
  growsAt: [22, 40],
  catchRate: 0.08,
  xpYield: 115,
  learnset: [
    [1, "frost-nip"],
    [1, "snap-jaw"],
    [10, "rime-bite"],
    [16, "rending-claw"],
    [24, "lunging-bite"],
    [34, "glacier-crush"],
    [46, "permafrost-crash"],
  ],
  dex: {
    period: { unit: "pleistocene", part: null, fromMa: 1.8, toMa: 0.012 },
    size: { kind: "length", meters: 3 },
    weightKg: 900,
  },
  text: {
    en: {
      meaning: "Bear tooth",
      description:
        "Lopes across the plains on long legs, nose high, and follows the scent of a fresh carcass for miles.",
      funFact:
        "Rearing up on its hind legs, a large Arctodus stood over 3 m tall, making it one of the biggest meat-eating land mammals ever.",
    },
    fr: {
      meaning: "Dent d'ours",
      description:
        "Trotte sur les plaines de ses longues pattes, le museau levé, et suit l'odeur d'une carcasse sur des kilomètres.",
      funFact:
        "Dressé sur ses pattes arrière, un grand Arctodus dépassait 3 m de haut, ce qui en fait l'un des plus grands mammifères carnivores terrestres.",
    },
  },
});

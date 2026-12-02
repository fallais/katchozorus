import { defineSpecies } from "./define";

export const megatherium = defineSpecies({
  id: "megatherium",
  dexNumber: 106,
  name: "Megatherium",
  types: ["herbivore", "iceAge"],
  adultStats: { hp: 115, attack: 100, defense: 95, speed: 40, stamina: 110 },
  growsAt: [22, 42],
  catchRate: 0.08,
  xpYield: 120,
  learnset: [
    [1, "horn-jab"],
    [1, "frost-nip"],
    [10, "fern-whip"],
    [16, "rending-claw"],
    [22, "crest-slam"],
    [32, "glacier-crush"],
    [46, "great-migration"],
  ],
  dex: {
    period: { unit: "pleistocene", part: null, fromMa: 2.6, toMa: 0.012 },
    size: { kind: "length", meters: 6 },
    weightKg: 4000,
  },
  text: {
    en: {
      meaning: "Great beast",
      description:
        "Rears up on its hind legs, propped on its thick tail, and hooks high branches down with its long claws.",
      funFact:
        "Charles Darwin dug up Megatherium bones in Argentina in 1832 during the voyage of the Beagle.",
    },
    fr: {
      meaning: "Grande bête",
      description:
        "Se dresse sur ses pattes arrière, calé sur sa queue épaisse, et abaisse les hautes branches avec ses longues griffes.",
      funFact:
        "Charles Darwin a déterré des os de Megatherium en Argentine en 1832, pendant le voyage du Beagle.",
    },
  },
});

import { defineSpecies } from "./define";

export const diplodocus = defineSpecies({
  id: "diplodocus",
  dexNumber: 58,
  name: "Diplodocus",
  types: ["herbivore", "swamp"],
  adultStats: { hp: 115, attack: 80, defense: 90, speed: 55, stamina: 120 },
  growsAt: [21, 40],
  catchRate: 0.09,
  xpYield: 105,
  learnset: [
    [1, "horn-jab"],
    [1, "mud-fling"],
    [10, "peat-toss"],
    [16, "herd-charge"],
    [20, "whip-crack"],
    [24, "mire-grip"],
    [32, "stampede"],
    [44, "fen-deluge"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 154, toMa: 152 },
    size: { kind: "length", meters: 25 },
    weightKg: 15000,
  },
  text: {
    en: {
      meaning: "Double beam",
      description:
        "Wades slowly across marshy floodplains, sweeping its long, low neck over the reeds while its whip-like tail keeps rivals away.",
      funFact:
        "The industrialist Andrew Carnegie sent casts of his Diplodocus skeleton to museums around the world, including London and Paris.",
    },
    fr: {
      meaning: "Double poutre",
      description:
        "Traverse lentement les plaines marécageuses, balaie les roseaux de son long cou bas et tient ses rivaux à distance de sa queue en fouet.",
      funFact:
        "L'industriel Andrew Carnegie a offert des moulages de son squelette de Diplodocus à des musées du monde entier, dont Londres et Paris.",
    },
  },
});

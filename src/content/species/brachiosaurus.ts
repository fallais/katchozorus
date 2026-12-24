import { defineSpecies } from "./define";

export const brachiosaurus = defineSpecies({
  id: "brachiosaurus",
  dexNumber: 57,
  name: "Brachiosaurus",
  types: ["herbivore"],
  adultStats: { hp: 130, attack: 100, defense: 115, speed: 45, stamina: 130 },
  growsAt: [28, 48],
  catchRate: 0.03,
  xpYield: 165,
  learnset: [
    [1, "horn-jab"],
    [10, "fern-whip"],
    [18, "herd-charge"],
    [26, "crest-slam"],
    [30, "towering-stomp"],
    [34, "stampede"],
    [40, "fortress-slam"],
    [50, "great-migration"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 154, toMa: 150 },
    size: { kind: "length", meters: 22 },
    weightKg: 35000,
  },
  text: {
    en: {
      meaning: "Arm lizard",
      description:
        "Holds its head high above the forest like a living tower, stripping leaves from treetops no other animal can reach.",
      funFact:
        "The famous mounted skeleton in Berlin, long called Brachiosaurus, is now placed in its own genus, Giraffatitan.",
    },
    fr: {
      meaning: "Lézard à bras",
      description:
        "Tient sa tête bien au-dessus de la forêt, telle une tour vivante, et arrache les feuilles des cimes qu'aucun autre animal n'atteint.",
      funFact:
        "Le célèbre squelette monté de Berlin, longtemps appelé Brachiosaurus, est aujourd'hui placé dans son propre genre, Giraffatitan.",
    },
  },
});

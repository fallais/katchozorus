import { defineSpecies } from "./define";

export const edaphosaurus = defineSpecies({
  id: "edaphosaurus",
  dexNumber: 29,
  name: "Edaphosaurus",
  types: ["herbivore", "volcanic"],
  adultStats: { hp: 105, attack: 65, defense: 90, speed: 50, stamina: 110 },
  growsAt: [18, 36],
  catchRate: 0.2,
  xpYield: 74,
  learnset: [
    [1, "horn-jab"],
    [1, "cinder-puff"],
    [10, "fern-whip"],
    [14, "ash-lash"],
    [18, "herd-charge"],
    [25, "crest-slam"],
    [34, "stampede"],
    [46, "great-migration"],
  ],
  dex: {
    period: { unit: "permian", part: "early", fromMa: 300, toMa: 280 },
    size: { kind: "length", meters: 3 },
    weightKg: 300,
  },
  text: {
    en: {
      meaning: "Pavement lizard",
      description:
        "Grinds tough plants with its small head, turning its tall sail toward the first warm rays of the volcanic dawn.",
      funFact:
        "It was one of the first large plant-eating land animals. Unlike Dimetrodon's sail, its spines bore many small crossbars.",
    },
    fr: {
      meaning: "Lézard pavé",
      description:
        "Broie les plantes coriaces de sa petite tête et tourne sa haute voile vers les premiers rayons d'une aube volcanique.",
      funFact:
        "Ce fut l'un des premiers grands herbivores terrestres. Contrairement à Dimetrodon, les épines de sa voile portaient de petites barres.",
    },
  },
});

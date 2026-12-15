import { defineSpecies } from "./define";

export const mussaurus = defineSpecies({
  id: "mussaurus",
  dexNumber: 150,
  name: "Mussaurus",
  types: ["herbivore"],
  adultStats: { hp: 125, attack: 80, defense: 80, speed: 55, stamina: 120 },
  growsAt: [16, 36],
  catchRate: 0.2,
  xpYield: 96,
  learnset: [
    [1, "horn-jab"],
    [6, "fern-whip"],
    [12, "rending-claw"],
    [18, "herd-charge"],
    [26, "crest-slam"],
    [34, "stampede"],
    [44, "fortress-slam"],
    [52, "great-migration"],
  ],
  dex: {
    period: { unit: "triassic", part: "late", fromMa: 215, toMa: 205 },
    size: { kind: "length", meters: 6 },
    weightKg: 1100,
  },
  text: {
    en: {
      meaning: "Mouse lizard",
      description:
        "Hatches small enough to sit in a cupped hand, and grows into a long-neck the size of a hut. Young of the same summer keep together, away from the adults.",
      funFact:
        "It was named for a nest of hatchling skeletons barely longer than a hand. Later finds in Patagonia showed eighty of them buried together, young with young and adults with adults: the oldest known sign of herd life in dinosaurs.",
    },
    fr: {
      meaning: "Lézard souris",
      description:
        "Éclot assez petit pour tenir dans le creux d'une main, et devient un long-cou de la taille d'une hutte. Les jeunes d'un même été restent ensemble, à l'écart des adultes.",
      funFact:
        "Son nom vient d'un nid de squelettes de nouveau-nés à peine plus longs qu'une main. Plus tard, en Patagonie, on en a trouvé quatre-vingts enterrés ensemble, les jeunes avec les jeunes et les adultes avec les adultes : le plus ancien signe connu de vie en troupeau chez les dinosaures.",
    },
  },
});

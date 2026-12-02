import { defineSpecies } from "./define";

export const diplocaulus = defineSpecies({
  id: "diplocaulus",
  dexNumber: 28,
  name: "Diplocaulus",
  types: ["swamp", "aquatic"],
  adultStats: { hp: 75, attack: 60, defense: 70, speed: 65, stamina: 85 },
  growsAt: [13, 28],
  catchRate: 0.45,
  xpYield: 46,
  learnset: [
    [1, "mud-fling"],
    [1, "fin-swipe"],
    [9, "peat-toss"],
    [12, "brine-spray"],
    [17, "riptide"],
    [23, "mire-grip"],
    [28, "undertow"],
    [35, "bog-surge"],
  ],
  dex: {
    period: { unit: "permian", part: "early", fromMa: 295, toMa: 275 },
    size: { kind: "length", meters: 1 },
    weightKg: 5,
  },
  text: {
    en: {
      meaning: "Double stalk",
      description:
        "Glides along muddy stream beds, tilting its wide boomerang head to rise and dip through the current.",
      funFact:
        "Young Diplocaulus had narrow heads. The boomerang-shaped horns only grew wide as the animal aged.",
    },
    fr: {
      meaning: "Double tige",
      description:
        "Glisse au fond des ruisseaux boueux en inclinant sa large tête en boomerang pour monter ou plonger dans le courant.",
      funFact:
        "Les jeunes Diplocaulus avaient la tête étroite. Les cornes en boomerang ne s'élargissaient qu'avec l'âge.",
    },
  },
});

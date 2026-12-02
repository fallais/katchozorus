import { defineSpecies } from "./define";

export const oviraptor = defineSpecies({
  id: "oviraptor",
  dexNumber: 75,
  name: "Oviraptor",
  types: ["herbivore", "predator"],
  adultStats: { hp: 65, attack: 65, defense: 55, speed: 95, stamina: 75 },
  growsAt: [14, 28],
  catchRate: 0.4,
  xpYield: 50,
  learnset: [
    [1, "horn-jab"],
    [1, "snap-jaw"],
    [10, "fern-whip"],
    [13, "raking-bite"],
    [18, "herd-charge"],
    [25, "crest-slam"],
    [30, "rending-claw"],
    [36, "stampede"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 75, toMa: 71 },
    size: { kind: "length", meters: 1.6 },
    weightKg: 35,
  },
  text: {
    en: {
      meaning: "Egg thief",
      description:
        "Shields its nest of long eggs with outspread feathered arms, cracking seeds and shells alike with its stubby toothless beak.",
      funFact:
        "The first fossil lay on a nest thought to belong to Protoceratops, hence its name. Embryos later showed the eggs belonged to its own family.",
    },
    fr: {
      meaning: "Voleur d'œufs",
      description:
        "Protège son nid d'œufs allongés de ses bras emplumés grands ouverts et brise graines et coquilles de son bec court sans dents.",
      funFact:
        "Le premier fossile reposait sur un nid attribué à Protoceratops, d'où son nom. Des embryons ont ensuite montré que les œufs étaient de sa propre famille.",
    },
  },
});

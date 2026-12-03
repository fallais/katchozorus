import { defineSpecies } from "./define";

export const guanlong = defineSpecies({
  id: "guanlong",
  dexNumber: 118,
  name: "Guanlong",
  types: ["predator"],
  adultStats: { hp: 70, attack: 95, defense: 55, speed: 100, stamina: 80 },
  growsAt: [18, 35],
  catchRate: 0.22,
  xpYield: 74,
  learnset: [
    [1, "snap-jaw"],
    [1, "horn-jab"],
    [10, "raking-bite"],
    [16, "rending-claw"],
    [22, "crest-slam"],
    [30, "lunging-bite"],
    [38, "pack-ambush"],
    [48, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 161, toMa: 158 },
    size: { kind: "length", meters: 3 },
    weightKg: 100,
  },
  text: {
    en: {
      meaning: "Crown dragon",
      description:
        "Hunts the forest edges in pairs. Rivals face each other and bob their thin, bright crests until one of them backs down.",
      funFact:
        "An early cousin of Tyrannosaurus. Two skeletons were found stacked in a pit that may have been a muddy footprint left by a giant long-neck, which trapped them.",
    },
    fr: {
      meaning: "Dragon couronné",
      description:
        "Chasse en couple à l'orée des forêts. Les rivaux se font face et agitent leur fine crête colorée jusqu'à ce que l'un d'eux recule.",
      funFact:
        "Un lointain cousin de Tyrannosaurus. Deux squelettes ont été trouvés empilés dans un trou qui était peut-être l'empreinte boueuse d'un géant à long cou, où ils se sont piégés.",
    },
  },
});

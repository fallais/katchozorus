import { defineSpecies } from "./define";

export const panthera = defineSpecies({
  id: "panthera",
  dexNumber: 166,
  name: "Panthera",
  types: ["iceAge", "predator"],
  adultStats: { hp: 85, attack: 115, defense: 70, speed: 100, stamina: 80 },
  growsAt: [21, 39],
  catchRate: 0.12,
  xpYield: 104,
  learnset: [
    [1, "frost-nip"],
    [1, "snap-jaw"],
    [10, "rime-bite"],
    [16, "rending-claw"],
    [23, "hailstone-hurl"],
    [30, "lunging-bite"],
    [38, "glacier-crush"],
    [48, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "pleistocene", part: null, fromMa: 0.37, toMa: 0.014 },
    size: { kind: "length", meters: 2.1 },
    weightKg: 250,
  },
  text: {
    en: {
      meaning: "Panther",
      description:
        "The cave lion. Walks the frozen grass in the open, pale as the snow, and stares down a whole herd before choosing.",
      funFact:
        "People who saw cave lions alive painted them in Chauvet Cave, in France, about 36,000 years ago. Even the males are drawn without a mane.",
    },
    fr: {
      meaning: "Panthère",
      description:
        "Le lion des cavernes. Marche à découvert dans l'herbe gelée, pâle comme la neige, et toise tout un troupeau avant de choisir.",
      funFact:
        "Des gens qui l'ont vu vivant l'ont peint dans la grotte Chauvet, en France, il y a environ 36 000 ans. Même les mâles y sont dessinés sans crinière.",
    },
  },
});

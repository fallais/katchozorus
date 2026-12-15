import { defineSpecies } from "./define";

export const sharovipteryx = defineSpecies({
  id: "sharovipteryx",
  dexNumber: 154,
  name: "Sharovipteryx",
  types: ["sky"],
  adultStats: { hp: 50, attack: 62, defense: 48, speed: 125, stamina: 72 },
  growsAt: [13, 28],
  catchRate: 0.45,
  xpYield: 45,
  learnset: [
    [1, "swoop"],
    [1, "fern-whip"],
    [10, "talon-dive"],
    [16, "updraft-strike"],
    [22, "raking-bite"],
    [30, "gale-wing"],
    [38, "thermal-plunge"],
    [48, "skyfall-strike"],
  ],
  dex: {
    period: { unit: "triassic", part: "late", fromMa: 230, toMa: 225 },
    size: { kind: "length", meters: 0.2 },
    weightKg: 0.03,
  },
  text: {
    en: {
      meaning: "Sharov's wing",
      description:
        "Leaps from fern to fern on long hind legs, and spreads them wide to glide the gap. It looks like a leaf falling the wrong way.",
      funFact:
        "It glided on skin stretched between its long hind legs and its tail, not its arms: a delta wing at the wrong end. It comes from the same old lake beds of Kyrgyzstan as Longisquama.",
    },
    fr: {
      meaning: "Aile de Sharov",
      description:
        "Saute de fougère en fougère sur ses longues pattes arrière, et les écarte pour planer d'un bord à l'autre. On dirait une feuille qui tombe à l'envers.",
      funFact:
        "Il planait sur une peau tendue entre ses longues pattes arrière et sa queue, pas entre ses bras : une aile en delta, mais du mauvais côté. Il vient des mêmes anciens lacs du Kirghizistan que Longisquama.",
    },
  },
});

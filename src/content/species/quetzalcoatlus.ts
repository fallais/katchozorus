import { defineSpecies } from "./define";

export const quetzalcoatlus = defineSpecies({
  id: "quetzalcoatlus",
  dexNumber: 73,
  name: "Quetzalcoatlus",
  types: ["sky"],
  adultStats: { hp: 105, attack: 115, defense: 70, speed: 115, stamina: 110 },
  growsAt: [28, 48],
  catchRate: 0.03,
  xpYield: 170,
  learnset: [
    [1, "swoop"],
    [10, "talon-dive"],
    [18, "updraft-strike"],
    [26, "gale-wing"],
    [30, "stalking-jab"],
    [34, "thermal-plunge"],
    [40, "lunging-bite"],
    [50, "skyfall-strike"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 68, toMa: 66 },
    size: { kind: "wingspan", meters: 10.5 },
    weightKg: 250,
  },
  text: {
    en: {
      meaning: "Named for the feathered serpent god",
      description:
        "Stalks open plains on all fours like a giant stork, spearing small prey with its long beak before vaulting into the sky.",
      funFact:
        "With a wingspan of about 10 meters, it is one of the largest flying animals ever known. Standing on the ground, it was as tall as a giraffe.",
    },
    fr: {
      meaning: "Nommé d'après le dieu serpent à plumes",
      description:
        "Arpente les plaines à quatre pattes comme une cigogne géante et harponne ses proies de son long bec avant de s'élancer dans le ciel.",
      funFact:
        "Avec environ 10 mètres d'envergure, c'est l'un des plus grands animaux volants connus. Debout au sol, il était aussi haut qu'une girafe.",
    },
  },
});

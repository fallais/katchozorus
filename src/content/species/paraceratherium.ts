import { defineSpecies } from "./define";

export const paraceratherium = defineSpecies({
  id: "paraceratherium",
  dexNumber: 98,
  name: "Paraceratherium",
  types: ["herbivore"],
  adultStats: { hp: 130, attack: 100, defense: 110, speed: 50, stamina: 125 },
  growsAt: [28, 50],
  catchRate: 0.03,
  xpYield: 165,
  learnset: [
    [1, "horn-jab"],
    [10, "fern-whip"],
    [16, "herd-charge"],
    [24, "crest-slam"],
    [36, "stampede"],
    [50, "great-migration"],
  ],
  dex: {
    period: { unit: "oligocene", part: null, fromMa: 34, toMa: 23 },
    size: { kind: "length", meters: 7.5 },
    weightKg: 17000,
  },
  text: {
    en: {
      meaning: "Near the hornless beast",
      description:
        "Strolls across dry plains on stilt-like legs and plucks leaves from treetops that no other grazer can reach.",
      funFact:
        "One of the largest land mammals that ever lived, it stood nearly 5 m tall at the shoulder and, unlike today's rhinos, had no horn.",
    },
    fr: {
      meaning: "Proche de la bête sans corne",
      description:
        "Arpente les plaines sèches sur ses pattes d'échassier et cueille des feuilles à la cime d'arbres hors de portée des autres.",
      funFact:
        "L'un des plus grands mammifères terrestres de tous les temps : près de 5 m au garrot et, contrairement aux rhinocéros actuels, aucune corne.",
    },
  },
});

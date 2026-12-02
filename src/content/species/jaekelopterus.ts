import { defineSpecies } from "./define";

export const jaekelopterus = defineSpecies({
  id: "jaekelopterus",
  dexNumber: 17,
  name: "Jaekelopterus",
  types: ["predator", "aquatic"],
  adultStats: { hp: 95, attack: 120, defense: 85, speed: 80, stamina: 95 },
  growsAt: [22, 42],
  catchRate: 0.08,
  xpYield: 115,
  learnset: [
    [1, "snap-jaw"],
    [1, "fin-swipe"],
    [10, "raking-bite"],
    [16, "rending-claw"],
    [24, "undertow"],
    [32, "pack-ambush"],
    [48, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "devonian", part: "early", fromMa: 408, toMa: 393 },
    size: { kind: "length", meters: 2.5 },
    weightKg: 150,
  },
  text: {
    en: {
      meaning: "Jaekel's wing",
      description:
        "Lurks in murky river mouths, then lunges with spiked claws wide enough to pin an armoured fish.",
      funFact:
        "It is the largest arthropod known: a single 46 cm claw found in Germany in 2007 suggests a body about 2.5 m long.",
    },
    fr: {
      meaning: "Aile de Jaekel",
      description:
        "Guette dans les estuaires troubles, puis bondit avec des pinces épineuses assez larges pour clouer un poisson cuirassé.",
      funFact:
        "C'est le plus grand arthropode connu : une seule pince de 46 cm trouvée en Allemagne en 2007 suggère un corps d'environ 2,5 m.",
    },
  },
});

import { defineSpecies } from "./define";

export const dunkleosteus = defineSpecies({
  id: "dunkleosteus",
  dexNumber: 18,
  name: "Dunkleosteus",
  types: ["armored", "aquatic"],
  adultStats: { hp: 110, attack: 115, defense: 120, speed: 55, stamina: 90 },
  growsAt: [23, 43],
  catchRate: 0.07,
  xpYield: 125,
  learnset: [
    [1, "plate-bash"],
    [1, "fin-swipe"],
    [10, "scute-ram"],
    [16, "riptide"],
    [24, "fortress-slam"],
    [28, "lunging-bite"],
    [31, "shearing-jaws"],
    [36, "tidal-crush"],
    [48, "bastion-quake"],
  ],
  dex: {
    period: { unit: "devonian", part: "late", fromMa: 382, toMa: 359 },
    size: { kind: "length", meters: 3.5 },
    weightKg: 1000,
  },
  text: {
    en: {
      meaning: "Dunkle's bone",
      description:
        "Patrols open water behind a helmet of bone plates, and its gaping bite can shear armoured prey in two.",
      funFact:
        "It had no real teeth: sharp bony jaw plates rubbed against each other as it bit, so they kept sharpening themselves.",
    },
    fr: {
      meaning: "Os de Dunkle",
      description:
        "Patrouille en eau libre derrière un casque de plaques osseuses, et sa morsure béante tranche net les proies cuirassées.",
      funFact:
        "Il n'avait pas de vraies dents : des plaques osseuses tranchantes frottaient l'une contre l'autre à chaque morsure, ce qui les aiguisait d'elles-mêmes.",
    },
  },
});

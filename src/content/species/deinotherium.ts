import { defineSpecies } from "./define";

export const deinotherium = defineSpecies({
  id: "deinotherium",
  dexNumber: 100,
  name: "Deinotherium",
  types: ["herbivore", "armored"],
  adultStats: { hp: 110, attack: 100, defense: 100, speed: 45, stamina: 105 },
  growsAt: [22, 42],
  catchRate: 0.08,
  xpYield: 120,
  learnset: [
    [1, "horn-jab"],
    [1, "plate-bash"],
    [10, "scute-ram"],
    [16, "herd-charge"],
    [24, "tusk-sweep"],
    [34, "stampede"],
    [46, "bastion-quake"],
  ],
  dex: {
    period: { unit: "miocene", part: null, fromMa: 13, toMa: 1 },
    size: { kind: "length", meters: 6 },
    weightKg: 10000,
  },
  text: {
    en: {
      meaning: "Terrible beast",
      description:
        "Hooks its down-curved tusks over branches and drags them low, stripping the bark in long noisy strips.",
      funFact:
        "Unlike elephants, its tusks grew from the lower jaw and curved down and back toward its chest.",
    },
    fr: {
      meaning: "Bête terrible",
      description:
        "Accroche les branches avec ses défenses recourbées vers le bas, les tire au sol et arrache l'écorce en longues lanières.",
      funFact:
        "Contrairement aux éléphants, ses défenses poussaient sur la mâchoire inférieure et se recourbaient vers le bas et l'arrière.",
    },
  },
});

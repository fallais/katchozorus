import { defineSpecies } from "./define";

export const hatzegopteryx = defineSpecies({
  id: "hatzegopteryx",
  dexNumber: 92,
  name: "Hatzegopteryx",
  types: ["sky", "predator"],
  adultStats: { hp: 100, attack: 110, defense: 70, speed: 85, stamina: 95 },
  growsAt: [22, 42],
  catchRate: 0.08,
  xpYield: 115,
  learnset: [
    [1, "swoop"],
    [1, "snap-jaw"],
    [10, "talon-dive"],
    [16, "updraft-strike"],
    [20, "rending-claw"],
    [26, "gale-wing"],
    [34, "thermal-plunge"],
    [48, "skyfall-strike"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 69, toMa: 66 },
    size: { kind: "wingspan", meters: 11 },
    weightKg: 220,
  },
  text: {
    en: {
      meaning: "Hateg wing",
      description:
        "Stalks island forests on all fours like a giant stork, snatching small dinosaurs with its massive beak before taking to the air.",
      funFact:
        "It lived on Hateg Island, in what is now Romania, where many dinosaurs were dwarfs. With no big meat-eating dinosaurs there, it may have been the top predator.",
    },
    fr: {
      meaning: "Aile de Hateg",
      description:
        "Arpente les forêts de son île à quatre pattes comme une cigogne géante et happe les petits dinosaures de son bec massif.",
      funFact:
        "Il vivait sur l'île de Hateg, dans l'actuelle Roumanie, où beaucoup de dinosaures étaient nains. Sans grand prédateur parmi eux, il régnait peut-être sur l'île.",
    },
  },
});

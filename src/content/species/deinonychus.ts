import { defineSpecies } from "./define";

export const deinonychus = defineSpecies({
  id: "deinonychus",
  dexNumber: 65,
  name: "Deinonychus",
  types: ["predator", "sky"],
  adultStats: { hp: 70, attack: 105, defense: 55, speed: 115, stamina: 80 },
  growsAt: [17, 34],
  catchRate: 0.18,
  xpYield: 80,
  learnset: [
    [1, "snap-jaw"],
    [1, "swoop"],
    [10, "raking-bite"],
    [16, "rending-claw"],
    [20, "updraft-strike"],
    [23, "pinning-leap"],
    [26, "lunging-bite"],
    [34, "pack-ambush"],
    [46, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "early", fromMa: 115, toMa: 108 },
    size: { kind: "length", meters: 3.4 },
    weightKg: 75,
  },
  text: {
    en: {
      meaning: "Terrible claw",
      description:
        "Leaps onto prey with wings flared for balance, pinning it down with the huge sickle claw raised on each foot.",
      funFact:
        "John Ostrom's 1969 study of Deinonychus showed an agile, active animal and revived the idea that birds descend from dinosaurs.",
    },
    fr: {
      meaning: "Griffe terrible",
      description:
        "Bondit sur sa proie, ailes déployées pour garder l'équilibre, et la plaque au sol avec l'énorme griffe en faucille de chaque pied.",
      funFact:
        "L'étude de Deinonychus publiée par John Ostrom en 1969 révéla un animal agile et actif, et relança l'idée que les oiseaux descendent des dinosaures.",
    },
  },
});

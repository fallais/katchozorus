import { defineSpecies } from "./define";

export const kentrosaurus = defineSpecies({
  id: "kentrosaurus",
  dexNumber: 61,
  name: "Kentrosaurus",
  types: ["armored", "herbivore"],
  adultStats: { hp: 85, attack: 80, defense: 105, speed: 60, stamina: 90 },
  growsAt: [18, 35],
  catchRate: 0.22,
  xpYield: 75,
  learnset: [
    [1, "plate-bash"],
    [1, "horn-jab"],
    [10, "scute-ram"],
    [16, "club-swing"],
    [24, "fortress-slam"],
    [34, "spiked-roll"],
    [46, "bastion-quake"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 155, toMa: 150 },
    size: { kind: "length", meters: 4.5 },
    weightKg: 1000,
  },
  text: {
    en: {
      meaning: "Spiked lizard",
      description:
        "Grazes with its back to the thickets, and when a predator circles it pivots to aim a fan of long tail spikes.",
      funFact:
        "Kentrosaurus was dug up at Tendaguru in Tanzania, the same famous fossil site that gave up the giant sauropod Giraffatitan.",
    },
    fr: {
      meaning: "Lézard à pointes",
      description:
        "Broute dos aux fourrés et, quand un prédateur rôde, pivote pour pointer vers lui l'éventail de ses longues pointes caudales.",
      funFact:
        "Kentrosaurus a été exhumé à Tendaguru, en Tanzanie, le célèbre gisement qui a aussi livré le sauropode géant Giraffatitan.",
    },
  },
});

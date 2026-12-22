import { defineSpecies } from "./define";

export const hylonomus = defineSpecies({
  id: "hylonomus",
  dexNumber: 167,
  name: "Hylonomus",
  types: ["predator"],
  adultStats: {
    hp: 55,
    attack: 75,
    defense: 50,
    speed: 115,
    stamina: 75,
  },
  growsAt: [10, 22],
  catchRate: 0.45,
  xpYield: 50,
  learnset: [
    [1, "snap-jaw"],
    [9, "raking-bite"],
    [14, "mud-fling"],
    [20, "rending-claw"],
    [28, "lunging-bite"],
    [37, "pack-ambush"],
    [46, "apex-frenzy"],
  ],
  dex: {
    period: {
      unit: "carboniferous",
      part: "late",
      fromMa: 318,
      toMa: 315,
    },
    size: {
      kind: "length",
      meters: 0.2,
    },
    weightKg: 0.05,
  },
  text: {
    en: {
      meaning: "Forest dweller",
      description:
        "Darts over the leaf litter after insects and millipedes, and slips into a hollow stump at the first heavy footstep.",
      funFact:
        "The oldest reptile known from bones. They were found inside hollow stone tree stumps at Joggins, in Nova Scotia.",
    },
    fr: {
      meaning: "Habitant de la forêt",
      description:
        "File sur les feuilles mortes après les insectes et les mille-pattes, et se glisse dans une souche creuse au premier pas lourd.",
      funFact:
        "Le plus ancien reptile connu par ses os. On les a trouvés dans des souches creuses changées en pierre, à Joggins, en Nouvelle-Écosse.",
    },
  },
});

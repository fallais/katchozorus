import { defineSpecies } from "./define";

export const baryonyx = defineSpecies({
  id: "baryonyx",
  dexNumber: 2,
  name: "Baryonyx",
  types: ["aquatic", "predator"],
  adultStats: { hp: 80, attack: 100, defense: 70, speed: 85, stamina: 85 },
  growsAt: [16, 34],
  catchRate: 0.12,
  xpYield: 64,
  learnset: [
    [1, "snap-jaw"],
    [1, "fin-swipe"],
    [10, "riptide"],
    [16, "rending-claw"],
    [28, "tidal-crush"],
    [40, "pack-ambush"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "early", fromMa: 130, toMa: 125 },
    size: { kind: "length", meters: 8.5 },
    weightKg: 1500,
  },
  text: {
    en: {
      meaning: "Heavy claw",
      description:
        "Wades through rivers on patient legs, then hooks fish out of the current with its huge thumb claw.",
      funFact:
        "The first Baryonyx skeleton was found with fish scales and young Iguanodon bones in its stomach, showing it ate both fish and land animals.",
    },
    fr: {
      meaning: "Griffe lourde",
      description:
        "Avance patiemment dans les rivières, puis harponne les poissons du courant avec l'énorme griffe de son pouce.",
      funFact:
        "Le premier squelette de Baryonyx contenait des écailles de poisson et des os de jeune Iguanodon : il mangeait aussi bien des poissons que des animaux terrestres.",
    },
  },
});

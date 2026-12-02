import { defineSpecies } from "./define";

export const ceratosaurus = defineSpecies({
  id: "ceratosaurus",
  dexNumber: 59,
  name: "Ceratosaurus",
  types: ["predator", "aquatic"],
  adultStats: { hp: 90, attack: 115, defense: 80, speed: 85, stamina: 90 },
  growsAt: [21, 40],
  catchRate: 0.1,
  xpYield: 105,
  learnset: [
    [1, "snap-jaw"],
    [1, "fin-swipe"],
    [10, "raking-bite"],
    [16, "riptide"],
    [24, "lunging-bite"],
    [34, "tidal-crush"],
    [48, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 153, toMa: 148 },
    size: { kind: "length", meters: 6 },
    weightKg: 700,
  },
  text: {
    en: {
      meaning: "Horned lizard",
      description:
        "Lurks in rivers up to its chest, waiting to snap up fish and crocodiles with its long, blade-toothed jaws.",
      funFact:
        "Unlike most big meat-eating dinosaurs, it had a row of small bony plates running down the middle of its back.",
    },
    fr: {
      meaning: "Lézard cornu",
      description:
        "Guette dans les rivières, de l'eau jusqu'au poitrail, prêt à happer poissons et crocodiles de ses longues mâchoires aux dents tranchantes.",
      funFact:
        "Contrairement à la plupart des grands dinosaures carnivores, il portait une rangée de petites plaques osseuses le long du milieu du dos.",
    },
  },
});

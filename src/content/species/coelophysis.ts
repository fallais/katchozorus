import { defineSpecies } from "./define";

export const coelophysis = defineSpecies({
  id: "coelophysis",
  dexNumber: 42,
  name: "Coelophysis",
  types: ["predator", "swamp"],
  adultStats: { hp: 55, attack: 70, defense: 40, speed: 110, stamina: 75 },
  growsAt: [14, 30],
  catchRate: 0.42,
  xpYield: 48,
  learnset: [
    [1, "snap-jaw"],
    [1, "mud-fling"],
    [9, "raking-bite"],
    [13, "peat-toss"],
    [18, "rending-claw"],
    [22, "reed-lash"],
    [28, "lunging-bite"],
    [34, "pack-ambush"],
  ],
  dex: {
    period: { unit: "triassic", part: "late", fromMa: 216, toMa: 203 },
    size: { kind: "length", meters: 3 },
    weightKg: 20,
  },
  text: {
    en: {
      meaning: "Hollow form",
      description:
        "Hunts in noisy bands along muddy riverbanks, darting its narrow snout between reeds after fish and lizards.",
      funFact:
        "In 1998 a Coelophysis skull flew aboard the Space Shuttle Endeavour to the Mir space station. Hundreds of its skeletons were found in New Mexico.",
    },
    fr: {
      meaning: "Forme creuse",
      description:
        "Chasse en bandes bruyantes sur les berges boueuses, glissant son museau étroit entre les roseaux à la poursuite de poissons.",
      funFact:
        "En 1998, un crâne de Coelophysis a voyagé à bord de la navette Endeavour jusqu'à la station Mir. Des centaines de ses squelettes ont été trouvés au Nouveau-Mexique.",
    },
  },
});

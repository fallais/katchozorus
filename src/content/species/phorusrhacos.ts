import { defineSpecies } from "./define";

export const phorusrhacos = defineSpecies({
  id: "phorusrhacos",
  dexNumber: 99,
  name: "Phorusrhacos",
  types: ["predator", "sky"],
  adultStats: { hp: 75, attack: 100, defense: 60, speed: 105, stamina: 75 },
  growsAt: [18, 35],
  catchRate: 0.2,
  xpYield: 78,
  learnset: [
    [1, "snap-jaw"],
    [1, "swoop"],
    [10, "talon-dive"],
    [16, "rending-claw"],
    [24, "lunging-bite"],
    [34, "pack-ambush"],
    [44, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "miocene", part: null, fromMa: 17, toMa: 13 },
    size: { kind: "length", meters: 2.5 },
    weightKg: 130,
  },
  text: {
    en: {
      meaning: "Wrinkle bearer",
      description:
        "Sprints across open grassland on long legs and strikes downward with its hooked beak like a hatchet.",
      funFact:
        "It lived in Patagonia when South America was an island continent, where flightless terror birds were among the top predators.",
    },
    fr: {
      meaning: "Porteur de rides",
      description:
        "Fonce dans les prairies sur ses longues pattes et frappe de haut en bas avec son bec crochu, comme une hachette.",
      funFact:
        "Il vivait en Patagonie quand l'Amérique du Sud était un continent isolé, où les oiseaux terribles comptaient parmi les grands prédateurs.",
    },
  },
});

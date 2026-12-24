import { defineSpecies } from "./define";

export const spinosaurus = defineSpecies({
  id: "spinosaurus",
  dexNumber: 70,
  name: "Spinosaurus",
  types: ["aquatic", "predator"],
  adultStats: { hp: 115, attack: 125, defense: 85, speed: 85, stamina: 115 },
  growsAt: [28, 50],
  catchRate: 0.03,
  xpYield: 170,
  learnset: [
    [1, "fin-swipe"],
    [1, "snap-jaw"],
    [10, "brine-spray"],
    [16, "rending-claw"],
    [24, "undertow"],
    [29, "river-feast"],
    [34, "tidal-crush"],
    [44, "apex-frenzy"],
    [52, "abyssal-maw"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 99, toMa: 94 },
    size: { kind: "length", meters: 14 },
    weightKg: 7400,
  },
  text: {
    en: {
      meaning: "Spine lizard",
      description:
        "Wades through flooded river channels with its towering sail above the surface, snatching giant fish with its long crocodile-like jaws.",
      funFact:
        "The first Spinosaurus fossils, described by Ernst Stromer in 1915, were destroyed when a bombing raid hit the Munich museum in 1944.",
    },
    fr: {
      meaning: "Lézard à épines",
      description:
        "Arpente les chenaux inondés, sa haute voile dressée hors de l'eau, et happe des poissons géants de ses longues mâchoires de crocodile.",
      funFact:
        "Les premiers fossiles de Spinosaurus, décrits par Ernst Stromer en 1915, ont été détruits en 1944 lors d'un bombardement du musée de Munich.",
    },
  },
});

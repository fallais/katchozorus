import { defineSpecies } from "./define";

export const plesiosaurus = defineSpecies({
  id: "plesiosaurus",
  dexNumber: 51,
  name: "Plesiosaurus",
  types: ["aquatic"],
  adultStats: { hp: 90, attack: 75, defense: 70, speed: 85, stamina: 90 },
  growsAt: [17, 34],
  catchRate: 0.2,
  xpYield: 72,
  learnset: [
    [1, "fin-swipe"],
    [10, "brine-spray"],
    [16, "riptide"],
    [20, "rending-claw"],
    [26, "undertow"],
    [34, "tidal-crush"],
    [46, "abyssal-maw"],
  ],
  dex: {
    period: { unit: "jurassic", part: "early", fromMa: 199, toMa: 186 },
    size: { kind: "length", meters: 3.5 },
    weightKg: 450,
  },
  text: {
    en: {
      meaning: "Near to lizard",
      description:
        "Rows through shallow seas with four broad flippers, darting its small head on a long neck into schools of fish.",
      funFact:
        "When Mary Anning found a complete skeleton in 1823, its neck looked so odd that the anatomist Georges Cuvier first suspected a fake.",
    },
    fr: {
      meaning: "Proche du lézard",
      description:
        "Rame dans les mers peu profondes avec ses quatre larges nageoires et plonge sa petite tête au bout d'un long cou dans les bancs de poissons.",
      funFact:
        "Quand Mary Anning en trouva un squelette complet en 1823, son cou parut si étrange que l'anatomiste Georges Cuvier crut d'abord à un faux.",
    },
  },
});

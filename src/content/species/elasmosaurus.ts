import { defineSpecies } from "./define";

export const elasmosaurus = defineSpecies({
  id: "elasmosaurus",
  dexNumber: 87,
  name: "Elasmosaurus",
  types: ["aquatic", "swamp"],
  adultStats: { hp: 100, attack: 85, defense: 75, speed: 95, stamina: 105 },
  growsAt: [22, 40],
  catchRate: 0.09,
  xpYield: 110,
  learnset: [
    [1, "fin-swipe"],
    [1, "mud-fling"],
    [9, "brine-spray"],
    [15, "riptide"],
    [20, "reed-lash"],
    [26, "undertow"],
    [34, "tidal-crush"],
    [48, "abyssal-maw"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 81, toMa: 80 },
    size: { kind: "length", meters: 10.3 },
    weightKg: 2000,
  },
  text: {
    en: {
      meaning: "Thin-plate lizard",
      description:
        "Glides through murky lagoons with its body hidden below, sneaking its tiny head up into schools of fish from far away.",
      funFact:
        "In his first reconstruction of Elasmosaurus, Edward Drinker Cope put the skull on the end of the tail, a famous blunder that fed his rivalry with Othniel Marsh.",
    },
    fr: {
      meaning: "Lézard à plaques minces",
      description:
        "Glisse dans les lagunes troubles, le corps caché sous l'eau, et approche sa petite tête des bancs de poissons de très loin.",
      funFact:
        "Dans sa première reconstitution d'Elasmosaurus, Edward Drinker Cope plaça le crâne au bout de la queue, une erreur célèbre qui attisa sa rivalité avec Othniel Marsh.",
    },
  },
});

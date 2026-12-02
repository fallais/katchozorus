import { defineSpecies } from "./define";

export const corythosaurus = defineSpecies({
  id: "corythosaurus",
  dexNumber: 83,
  name: "Corythosaurus",
  types: ["herbivore", "swamp"],
  adultStats: { hp: 95, attack: 70, defense: 75, speed: 80, stamina: 100 },
  growsAt: [18, 35],
  catchRate: 0.2,
  xpYield: 78,
  learnset: [
    [1, "horn-jab"],
    [1, "mud-fling"],
    [10, "peat-toss"],
    [16, "herd-charge"],
    [20, "reed-lash"],
    [26, "crest-slam"],
    [34, "bog-surge"],
    [46, "great-migration"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 77, toMa: 75 },
    size: { kind: "length", meters: 8.5 },
    weightKg: 3500,
  },
  text: {
    en: {
      meaning: "Helmet lizard",
      description:
        "Bellows deep calls across the swamps through its hollow crest, keeping the herd together among the tall reeds.",
      funFact:
        "The first skeleton ever found was almost complete and still covered with impressions of its scaly skin.",
    },
    fr: {
      meaning: "Lézard à casque",
      description:
        "Lance de profonds appels à travers les marais grâce à sa crête creuse pour garder le troupeau groupé parmi les hauts roseaux.",
      funFact:
        "Le premier squelette découvert était presque complet et encore recouvert des empreintes de sa peau écailleuse.",
    },
  },
});

import { defineSpecies } from "./define";

export const anomalocaris = defineSpecies({
  id: "anomalocaris",
  dexNumber: 10,
  name: "Anomalocaris",
  types: ["aquatic", "predator"],
  adultStats: { hp: 80, attack: 100, defense: 60, speed: 95, stamina: 80 },
  growsAt: [18, 35],
  catchRate: 0.2,
  xpYield: 75,
  learnset: [
    [1, "fin-swipe"],
    [1, "snap-jaw"],
    [10, "brine-spray"],
    [13, "grasping-arms"],
    [16, "rending-claw"],
    [24, "undertow"],
    [34, "pack-ambush"],
    [46, "abyssal-maw"],
  ],
  dex: {
    period: { unit: "cambrian", part: "middle", fromMa: 509, toMa: 505 },
    size: { kind: "length", meters: 0.4 },
    weightKg: 0.5,
  },
  text: {
    en: {
      meaning: "Abnormal shrimp",
      description:
        "Glides over the seabed with rippling side flaps, then snatches prey with its two spiny arms.",
      funFact:
        "Its fossil parts were first named as separate animals: its arms were taken for shrimp bodies and its round mouth for a jellyfish.",
    },
    fr: {
      meaning: "Crevette anormale",
      description:
        "Plane au-dessus du fond en ondulant ses nageoires latérales, puis saisit ses proies de ses deux bras épineux.",
      funFact:
        "Ses fossiles ont d'abord été décrits comme des animaux distincts : ses bras passaient pour des corps de crevettes et sa bouche ronde pour une méduse.",
    },
  },
});

import { defineSpecies } from "./define";

export const eoraptor = defineSpecies({
  id: "eoraptor",
  dexNumber: 40,
  name: "Eoraptor",
  types: ["predator"],
  adultStats: { hp: 55, attack: 70, defense: 40, speed: 105, stamina: 70 },
  growsAt: [13, 28],
  catchRate: 0.45,
  xpYield: 45,
  learnset: [
    [1, "snap-jaw"],
    [9, "raking-bite"],
    [13, "fern-whip"],
    [18, "rending-claw"],
    [25, "lunging-bite"],
    [34, "pack-ambush"],
  ],
  dex: {
    period: { unit: "triassic", part: "late", fromMa: 231, toMa: 228 },
    size: { kind: "length", meters: 1 },
    weightKg: 10,
  },
  text: {
    en: {
      meaning: "Dawn plunderer",
      description:
        "Scurries through dry floodplains on two quick legs, snapping up lizards, bugs and the odd juicy shoot.",
      funFact:
        "Found in Argentina in 1991, Eoraptor lived about 231 million years ago and is one of the oldest known dinosaurs. It was barely a meter long.",
    },
    fr: {
      meaning: "Pillard de l'aube",
      description:
        "Trottine dans les plaines sèches sur ses deux pattes vives, gobant lézards, insectes et parfois une pousse tendre.",
      funFact:
        "Découvert en Argentine en 1991, l'Eoraptor vivait il y a environ 231 millions d'années : c'est l'un des plus anciens dinosaures connus. Il mesurait à peine un mètre.",
    },
  },
});

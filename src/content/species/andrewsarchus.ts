import { defineSpecies } from "./define";

export const andrewsarchus = defineSpecies({
  id: "andrewsarchus",
  dexNumber: 96,
  name: "Andrewsarchus",
  types: ["predator"],
  adultStats: { hp: 105, attack: 120, defense: 75, speed: 75, stamina: 100 },
  growsAt: [22, 42],
  catchRate: 0.08,
  xpYield: 115,
  learnset: [
    [1, "snap-jaw"],
    [10, "raking-bite"],
    [16, "rending-claw"],
    [20, "herd-charge"],
    [26, "lunging-bite"],
    [34, "pack-ambush"],
    [48, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "eocene", part: "middle", fromMa: 45, toMa: 40 },
    size: { kind: "length", meters: 3.8 },
    weightKg: 1000,
  },
  text: {
    en: {
      meaning: "Andrews's ruler",
      description:
        "Roams coastal plains on blunt hooves, swinging its enormous skull to crush bones, shells and anything else it can scavenge.",
      funFact:
        "It is known mainly from a single 83 cm skull, found in Mongolia in 1923 during a fossil expedition led by Roy Chapman Andrews.",
    },
    fr: {
      meaning: "Souverain d'Andrews",
      description:
        "Parcourt les plaines côtières sur ses sabots émoussés et broie de son crâne énorme os, coquillages et tout ce qu'il peut récupérer.",
      funFact:
        "On le connaît surtout par un unique crâne de 83 cm, découvert en Mongolie en 1923 lors d'une expédition menée par Roy Chapman Andrews.",
    },
  },
});

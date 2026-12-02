import { defineSpecies } from "./define";

export const postosuchus = defineSpecies({
  id: "postosuchus",
  dexNumber: 44,
  name: "Postosuchus",
  types: ["predator", "armored"],
  adultStats: { hp: 100, attack: 115, defense: 95, speed: 70, stamina: 95 },
  growsAt: [21, 40],
  catchRate: 0.09,
  xpYield: 105,
  learnset: [
    [1, "snap-jaw"],
    [1, "plate-bash"],
    [10, "raking-bite"],
    [16, "club-swing"],
    [22, "lunging-bite"],
    [28, "fortress-slam"],
    [36, "pack-ambush"],
    [48, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "triassic", part: "late", fromMa: 225, toMa: 206 },
    size: { kind: "length", meters: 4.5 },
    weightKg: 300,
  },
  text: {
    en: {
      meaning: "Post crocodile",
      description:
        "Strides through the forest on straight, upright legs, its heavy skull able to crush through bone in one bite.",
      funFact:
        "Postosuchus was a cousin of crocodiles, not a dinosaur. It is named after Post, Texas, a town founded by the cereal maker C. W. Post.",
    },
    fr: {
      meaning: "Crocodile de Post",
      description:
        "Arpente la forêt sur ses pattes droites et dressées, son crâne massif capable de broyer un os d'une seule morsure.",
      funFact:
        "Le Postosuchus était un cousin des crocodiles, pas un dinosaure. Son nom vient de Post, au Texas, une ville fondée par le fabricant de céréales C. W. Post.",
    },
  },
});

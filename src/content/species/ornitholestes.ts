import { defineSpecies } from "./define";

export const ornitholestes = defineSpecies({
  id: "ornitholestes",
  dexNumber: 113,
  name: "Ornitholestes",
  types: ["predator"],
  adultStats: { hp: 55, attack: 80, defense: 45, speed: 110, stamina: 70 },
  growsAt: [14, 29],
  catchRate: 0.4,
  xpYield: 52,
  learnset: [
    [1, "snap-jaw"],
    [8, "raking-bite"],
    [18, "rending-claw"],
    [26, "lunging-bite"],
    [34, "pack-ambush"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 154, toMa: 150 },
    size: { kind: "length", meters: 2 },
    weightKg: 12,
  },
  text: {
    en: {
      meaning: "Bird robber",
      description:
        "Shadows the herds in small packs and darts in to snatch lizards, eggs and anything else stirred up by the giants' feet.",
      funFact:
        "Henry Fairfield Osborn named it in 1903 from a single partial skeleton dug up at Bone Cabin Quarry, Wyoming. Despite its name, nothing shows it ever caught a bird.",
    },
    fr: {
      meaning: "Voleur d'oiseaux",
      description:
        "Suit les troupeaux en petites meutes et se faufile entre les pattes des géants pour attraper lézards, œufs et tout ce qu'ils font fuir.",
      funFact:
        "Henry Fairfield Osborn l'a nommé en 1903 d'après un seul squelette partiel déterré à Bone Cabin Quarry, dans le Wyoming. Malgré son nom, rien ne montre qu'il ait jamais attrapé d'oiseau.",
    },
  },
});

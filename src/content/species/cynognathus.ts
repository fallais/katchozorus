import { defineSpecies } from "./define";

export const cynognathus = defineSpecies({
  id: "cynognathus",
  dexNumber: 139,
  name: "Cynognathus",
  types: ["predator"],
  adultStats: { hp: 85, attack: 115, defense: 65, speed: 105, stamina: 85 },
  growsAt: [18, 36],
  catchRate: 0.14,
  xpYield: 100,
  learnset: [
    [1, "snap-jaw"],
    [8, "raking-bite"],
    [14, "rending-claw"],
    [20, "lunging-bite"],
    [28, "pack-ambush"],
    [36, "herd-charge"],
    [44, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "triassic", part: null, fromMa: 247, toMa: 237 },
    size: { kind: "length", meters: 1.2 },
    weightKg: 40,
  },
  text: {
    en: {
      meaning: "Dog jaw",
      description:
        "Hunts in packs at night, round the edges of the herds. Its long jaws hold stabbing fangs in front and cutting teeth behind, much like a dog's.",
      funFact:
        "Its bones turn up in South Africa, South America and Antarctica, lands now far apart. That is part of how we know they were once joined.",
    },
    fr: {
      meaning: "Mâchoire de chien",
      description:
        "Chasse en meute la nuit, au bord des troupeaux. Ses longues mâchoires portent des crocs pour percer devant et des dents pour trancher derrière, un peu comme celles d'un chien.",
      funFact:
        "On trouve ses os en Afrique du Sud, en Amérique du Sud et en Antarctique, des terres aujourd'hui très éloignées. C'est en partie ainsi qu'on sait qu'elles étaient autrefois réunies.",
    },
  },
});

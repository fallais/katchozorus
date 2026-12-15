import { defineSpecies } from "./define";

export const erythrosuchus = defineSpecies({
  id: "erythrosuchus",
  dexNumber: 152,
  name: "Erythrosuchus",
  types: ["predator", "volcanic"],
  adultStats: { hp: 120, attack: 135, defense: 85, speed: 65, stamina: 100 },
  growsAt: [22, 42],
  catchRate: 0.07,
  xpYield: 130,
  learnset: [
    [1, "snap-jaw"],
    [1, "cinder-puff"],
    [10, "raking-bite"],
    [16, "ash-lash"],
    [22, "rending-claw"],
    [30, "lunging-bite"],
    [38, "lava-rush"],
    [46, "apex-frenzy"],
    [54, "pyroclast"],
  ],
  dex: {
    period: { unit: "triassic", part: "early", fromMa: 249, toMa: 245 },
    size: { kind: "length", meters: 5 },
    weightKg: 900,
  },
  text: {
    en: {
      meaning: "Red crocodile",
      description:
        "All head and appetite. It lies red against the red ferns, and comes down to the nesting slopes when the herds arrive, for the eggs and for the slow.",
      funFact:
        "Its skull was up to a metre long, enormous for its body: the biggest head of any land hunter of its day. It lived only a few million years after the great dying that ended the Permian, when it was the largest predator on land.",
    },
    fr: {
      meaning: "Crocodile rouge",
      description:
        "Tout en tête et en appétit. Il se couche, rouge contre les fougères rousses, et descend vers les pentes à nids quand les troupeaux arrivent, pour les œufs et pour les plus lents.",
      funFact:
        "Son crâne mesurait jusqu'à un mètre, énorme pour son corps : la plus grosse tête de tous les chasseurs terrestres de son temps. Il vivait quelques millions d'années à peine après la grande extinction de la fin du Permien, et il était alors le plus grand prédateur sur terre.",
    },
  },
});

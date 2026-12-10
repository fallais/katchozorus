import { defineSpecies } from "./define";

export const fruitafossor = defineSpecies({
  id: "fruitafossor",
  dexNumber: 128,
  name: "Fruitafossor",
  types: ["predator"],
  adultStats: { hp: 50, attack: 70, defense: 55, speed: 95, stamina: 75 },
  growsAt: [12, 25],
  catchRate: 0.55,
  xpYield: 42,
  learnset: [
    [1, "snap-jaw"],
    [1, "mud-fling"],
    [8, "raking-bite"],
    [13, "peat-toss"],
    [18, "rending-claw"],
    [26, "lunging-bite"],
    [33, "mire-grip"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 152, toMa: 150 },
    size: { kind: "length", meters: 0.1 },
    weightKg: 0.006,
  },
  text: {
    en: {
      meaning: "Digger from Fruita",
      description:
        "Comes out at dusk to tear open the hard mounds of the dry flats with its broad front claws, and laps up the insects that spill out. It is gone underground before anything big notices it.",
      funFact:
        "Its peg-like teeth had no enamel and kept growing from open roots, like an armadillo's. Living 150 million years ago, it shows that early mammals had already found the insect-digging way of life that armadillos and aardvarks would find again much later.",
    },
    fr: {
      meaning: "Fouisseur de Fruita",
      description:
        "Sort au crépuscule pour éventrer les buttes dures des plaines sèches de ses larges griffes avant, et lape les insectes qui s'en échappent. Il est sous terre avant que quoi que ce soit de gros l'ait remarqué.",
      funFact:
        "Ses dents en forme de chevilles n'avaient pas d'émail et poussaient sans cesse à partir de racines ouvertes, comme celles d'un tatou. Il y a 150 millions d'années, il montre que les premiers mammifères avaient déjà trouvé la vie de fouisseur mangeur d'insectes que les tatous et les oryctéropes retrouveraient bien plus tard.",
    },
  },
});

import { defineSpecies } from "./define";

export const crassigyrinus = defineSpecies({
  id: "crassigyrinus",
  dexNumber: 168,
  name: "Crassigyrinus",
  types: ["swamp", "predator"],
  adultStats: {
    hp: 90,
    attack: 100,
    defense: 65,
    speed: 75,
    stamina: 85,
  },
  growsAt: [18, 36],
  catchRate: 0.2,
  xpYield: 80,
  learnset: [
    [1, "mud-fling"],
    [1, "snap-jaw"],
    [10, "peat-toss"],
    [15, "raking-bite"],
    [20, "reed-lash"],
    [27, "lunging-bite"],
    [35, "bog-surge"],
    [44, "apex-frenzy"],
  ],
  dex: {
    period: {
      unit: "carboniferous",
      part: "early",
      fromMa: 333,
      toMa: 326,
    },
    size: {
      kind: "length",
      meters: 2,
    },
    weightKg: 60,
  },
  text: {
    en: {
      meaning: "Thick tadpole",
      description:
        "Winds through black water like an eel, huge eyes wide in the dark, and opens its jaws far enough to take prey half its own size.",
      funFact:
        "Its ancestors had legs, but its own had shrunk almost to nothing: the upper arm bone was about as long as your little finger.",
    },
    fr: {
      meaning: "Têtard épais",
      description:
        "Ondule dans l'eau noire comme une anguille, ses yeux immenses ouverts dans le noir, et ouvre assez grand la gueule pour avaler une proie de la moitié de sa taille.",
      funFact:
        "Ses ancêtres avaient des pattes, mais les siennes avaient presque disparu : l'os du bras était long comme ton petit doigt.",
    },
  },
});

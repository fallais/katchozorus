import { defineSpecies } from "./define";

export const titanoboa = defineSpecies({
  id: "titanoboa",
  dexNumber: 94,
  name: "Titanoboa",
  types: ["swamp", "predator"],
  adultStats: { hp: 125, attack: 110, defense: 85, speed: 50, stamina: 110 },
  growsAt: [22, 42],
  catchRate: 0.07,
  xpYield: 125,
  learnset: [
    [1, "mud-fling"],
    [1, "snap-jaw"],
    [10, "peat-toss"],
    [16, "reed-lash"],
    [24, "mire-grip"],
    [28, "lunging-bite"],
    [32, "crushing-coil"],
    [36, "bog-surge"],
    [48, "fen-deluge"],
  ],
  dex: {
    period: { unit: "paleocene", part: null, fromMa: 60, toMa: 58 },
    size: { kind: "length", meters: 13 },
    weightKg: 1135,
  },
  text: {
    en: {
      meaning: "Titanic boa",
      description:
        "Lurks coiled in warm jungle rivers, waiting for a careless crocodile or turtle to drift within reach of its crushing loops.",
      funFact:
        "Its fossils come from a coal mine in Colombia. Since snakes need warmth to grow huge, its size was used to argue the tropics were hotter then than today.",
    },
    fr: {
      meaning: "Boa titanesque",
      description:
        "Guette, enroulé dans les rivières tièdes de la jungle, qu'un crocodile ou une tortue imprudente passe à portée de ses anneaux broyeurs.",
      funFact:
        "Ses fossiles viennent d'une mine de charbon en Colombie. Comme les serpents ont besoin de chaleur pour devenir géants, sa taille suggère des tropiques plus chauds qu'aujourd'hui.",
    },
  },
});

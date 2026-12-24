import { defineSpecies } from "./define";

export const dimetrodon = defineSpecies({
  id: "dimetrodon",
  dexNumber: 9,
  name: "Dimetrodon",
  types: ["volcanic"],
  adultStats: { hp: 70, attack: 80, defense: 70, speed: 55, stamina: 75 },
  growsAt: [16, 32],
  catchRate: 0.4,
  xpYield: 65,
  learnset: [
    [1, "cinder-puff"],
    [1, "snap-jaw"],
    [12, "magma-spit"],
    [16, "sun-warmed-rush"],
    [20, "mud-fling"],
    [32, "pyroclast"],
  ],
  dex: {
    period: { unit: "permian", part: "early", fromMa: 295, toMa: 272 },
    size: { kind: "length", meters: 3.5 },
    weightKg: 150,
  },
  text: {
    en: {
      meaning: "Two-measure tooth",
      description:
        "Basks on warm rocks with its sail spread wide, soaking up heat before it moves.",
      funFact:
        "Dimetrodon is not a dinosaur. It is more closely related to mammals, including you, and died out about 40 million years before the first dinosaurs appeared.",
    },
    fr: {
      meaning: "Dent à deux mesures",
      description:
        "Se prélasse sur les rochers chauds, voile grande ouverte, pour faire le plein de chaleur avant de bouger.",
      funFact:
        "Le Dimetrodon n'est pas un dinosaure. Il est plus proche des mammifères, donc de vous, et a disparu environ 40 millions d'années avant les premiers dinosaures.",
    },
  },
});

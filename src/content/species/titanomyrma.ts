import { defineSpecies } from "./define";

export const titanomyrma = defineSpecies({
  id: "titanomyrma",
  dexNumber: 163,
  name: "Titanomyrma",
  types: ["volcanic", "sky"],
  adultStats: { hp: 50, attack: 95, defense: 70, speed: 85, stamina: 70 },
  growsAt: [16, 32],
  catchRate: 0.35,
  xpYield: 64,
  learnset: [
    [1, "cinder-puff"],
    [1, "swoop"],
    [9, "ash-lash"],
    [15, "talon-dive"],
    [20, "magma-spit"],
    [27, "lava-rush"],
    [35, "pyroclast"],
    [44, "caldera-burst"],
  ],
  dex: {
    period: { unit: "eocene", part: null, fromMa: 50, toMa: 47 },
    size: { kind: "length", meters: 0.055 },
    weightKg: 0.005,
  },
  text: {
    en: {
      meaning: "Titan ant",
      description:
        "A young queen leaves the nest on the hottest day of the year, looking for warm earth where she can begin her own.",
      funFact:
        "Queens grew longer than 5 centimeters, as big as a hummingbird. The same kinds lived in Europe and America, and probably crossed the Arctic while it was warm.",
    },
    fr: {
      meaning: "Fourmi titan",
      description:
        "Une jeune reine quitte le nid le jour le plus chaud de l'année et cherche une terre tiède où fonder le sien.",
      funFact:
        "Les reines dépassaient 5 centimètres, la taille d'un colibri. Cette fourmi vivait en Europe et en Amérique, et a sans doute traversé l'Arctique quand il y faisait chaud.",
    },
  },
});

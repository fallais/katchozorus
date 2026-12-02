import { defineSpecies } from "./define";

export const eryops = defineSpecies({
  id: "eryops",
  dexNumber: 27,
  name: "Eryops",
  types: ["swamp", "predator"],
  adultStats: { hp: 100, attack: 95, defense: 80, speed: 50, stamina: 90 },
  growsAt: [18, 36],
  catchRate: 0.18,
  xpYield: 78,
  learnset: [
    [1, "mud-fling"],
    [1, "snap-jaw"],
    [10, "raking-bite"],
    [12, "peat-toss"],
    [18, "reed-lash"],
    [24, "lunging-bite"],
    [32, "bog-surge"],
    [48, "fen-deluge"],
  ],
  dex: {
    period: { unit: "permian", part: "early", fromMa: 295, toMa: 285 },
    size: { kind: "length", meters: 2 },
    weightKg: 90,
  },
  text: {
    en: {
      meaning: "Drawn-out face",
      description:
        "Lies half sunk in warm pools like a log, then snaps its broad flat jaws shut on anything that swims too close.",
      funFact:
        "Eryops was named by Edward Drinker Cope in 1877. Many complete skeletons come from the Early Permian red beds of Texas.",
    },
    fr: {
      meaning: "Face allongée",
      description:
        "Reste à demi immergé dans les mares tièdes comme un tronc, puis referme ses larges mâchoires plates sur toute proie trop proche.",
      funFact:
        "Eryops a été nommé par Edward Drinker Cope en 1877. De nombreux squelettes complets viennent des couches rouges du Permien du Texas.",
    },
  },
});

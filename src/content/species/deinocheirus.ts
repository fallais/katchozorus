import { defineSpecies } from "./define";

export const deinocheirus = defineSpecies({
  id: "deinocheirus",
  dexNumber: 77,
  name: "Deinocheirus",
  types: ["herbivore", "swamp"],
  adultStats: { hp: 120, attack: 95, defense: 80, speed: 60, stamina: 110 },
  growsAt: [22, 42],
  catchRate: 0.08,
  xpYield: 120,
  learnset: [
    [1, "horn-jab"],
    [1, "mud-fling"],
    [10, "peat-toss"],
    [16, "herd-charge"],
    [24, "mire-grip"],
    [32, "stampede"],
    [38, "bog-surge"],
    [50, "great-migration"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 72, toMa: 68 },
    size: { kind: "length", meters: 11 },
    weightKg: 6400,
  },
  text: {
    en: {
      meaning: "Terrible hand",
      description:
        "Wades through marshes, scooping up soft water plants with its broad duck-like bill and raking the shallows with its long clawed arms.",
      funFact:
        "For nearly 50 years it was known only from a pair of giant arms 2.4 m long. The rest of its strange humped body was only described in 2014.",
    },
    fr: {
      meaning: "Main terrible",
      description:
        "Patauge dans les marais, ramasse les plantes aquatiques de son large bec de canard et ratisse les eaux peu profondes de ses longs bras griffus.",
      funFact:
        "Pendant près de 50 ans, on ne le connaissait que par deux bras géants de 2,4 m. Le reste de son étrange corps bossu n'a été décrit qu'en 2014.",
    },
  },
});

import { defineSpecies } from "./define";

export const mamenchisaurus = defineSpecies({
  id: "mamenchisaurus",
  dexNumber: 63,
  name: "Mamenchisaurus",
  types: ["herbivore", "swamp"],
  adultStats: { hp: 125, attack: 85, defense: 90, speed: 40, stamina: 125 },
  growsAt: [22, 42],
  catchRate: 0.08,
  xpYield: 110,
  learnset: [
    [1, "horn-jab"],
    [1, "mud-fling"],
    [10, "fern-whip"],
    [16, "reed-lash"],
    [24, "crest-slam"],
    [34, "bog-surge"],
    [48, "great-migration"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 160, toMa: 145 },
    size: { kind: "length", meters: 22 },
    weightKg: 15000,
  },
  text: {
    en: {
      meaning: "Lizard of Mamen Brook",
      description:
        "Stands at the edge of the marsh and sweeps its endless neck across the water, cropping reeds no other grazer can reach.",
      funFact:
        "Mamenchisaurus had 19 neck vertebrae, and one species may have had a neck about 15 m long, one of the longest of any animal.",
    },
    fr: {
      meaning: "Lézard du ruisseau de Mamen",
      description:
        "Posté au bord du marais, il balaie l'eau de son cou interminable et broute des roseaux qu'aucun autre ne peut atteindre.",
      funFact:
        "Mamenchisaurus avait 19 vertèbres cervicales, et une espèce aurait eu un cou d'environ 15 m, l'un des plus longs du règne animal.",
    },
  },
});

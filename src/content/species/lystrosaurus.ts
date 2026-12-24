import { defineSpecies } from "./define";

export const lystrosaurus = defineSpecies({
  id: "lystrosaurus",
  dexNumber: 35,
  name: "Lystrosaurus",
  types: ["herbivore", "swamp"],
  adultStats: { hp: 85, attack: 60, defense: 80, speed: 50, stamina: 100 },
  growsAt: [14, 30],
  catchRate: 0.48,
  xpYield: 42,
  learnset: [
    [1, "horn-jab"],
    [1, "mud-fling"],
    [9, "fern-whip"],
    [12, "peat-toss"],
    [17, "herd-charge"],
    [20, "survivors-grit"],
    [24, "crest-slam"],
    [28, "mire-grip"],
    [35, "stampede"],
  ],
  dex: {
    period: { unit: "triassic", part: "early", fromMa: 252, toMa: 247 },
    size: { kind: "length", meters: 1 },
    weightKg: 60,
  },
  text: {
    en: {
      meaning: "Shovel lizard",
      description:
        "Digs up roots along muddy riverbanks with its tusks and beak, unbothered by heat, drought or crowds of its own kind.",
      funFact:
        "It survived the great extinction that ended the Permian. In some Early Triassic rocks of South Africa, it makes up most vertebrate fossils.",
    },
    fr: {
      meaning: "Lézard pelle",
      description:
        "Déterre les racines des berges boueuses avec ses défenses et son bec, insensible à la chaleur, à la sécheresse et à la foule.",
      funFact:
        "Il a survécu à la grande extinction de la fin du Permien. Dans certaines roches du Trias d'Afrique du Sud, il domine les fossiles de vertébrés.",
    },
  },
});

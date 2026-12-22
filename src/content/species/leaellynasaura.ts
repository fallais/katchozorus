import { defineSpecies } from "./define";

export const leaellynasaura = defineSpecies({
  id: "leaellynasaura",
  dexNumber: 155,
  name: "Leaellynasaura",
  types: ["herbivore", "iceAge"],
  adultStats: { hp: 60, attack: 60, defense: 50, speed: 95, stamina: 80 },
  growsAt: [14, 30],
  catchRate: 0.42,
  xpYield: 50,
  learnset: [
    [1, "horn-jab"],
    [1, "frost-nip"],
    [8, "fern-whip"],
    [12, "rime-bite"],
    [17, "herd-charge"],
    [22, "hailstone-hurl"],
    [28, "crest-slam"],
    [36, "glacier-crush"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "early", fromMa: 118, toMa: 110 },
    size: { kind: "length", meters: 2 },
    weightKg: 8,
  },
  text: {
    en: {
      meaning: "Leaellyn's lizard",
      description:
        "Browses by starlight on moss and fern tips, and curls up under its own tail when the cold comes down.",
      funFact:
        "Its tail was about three times as long as the rest of its body. It lived in Australia when that land lay close enough to the South Pole for the winter sun not to rise.",
    },
    fr: {
      meaning: "Lézard de Leaellyn",
      description:
        "Broute mousses et pointes de fougères à la lueur des étoiles, et se roule en boule sous sa propre queue quand le froid descend.",
      funFact:
        "Sa queue était environ trois fois plus longue que le reste de son corps. Il vivait en Australie, alors si proche du pôle Sud que le soleil ne se levait pas en hiver.",
    },
  },
});

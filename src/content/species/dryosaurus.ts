import { defineSpecies } from "./define";

export const dryosaurus = defineSpecies({
  id: "dryosaurus",
  dexNumber: 110,
  name: "Dryosaurus",
  types: ["herbivore"],
  adultStats: { hp: 60, attack: 60, defense: 50, speed: 115, stamina: 80 },
  growsAt: [14, 30],
  catchRate: 0.45,
  xpYield: 50,
  learnset: [
    [1, "horn-jab"],
    [8, "fern-whip"],
    [18, "herd-charge"],
    [26, "crest-slam"],
    [36, "stampede"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 155, toMa: 145 },
    size: { kind: "length", meters: 3 },
    weightKg: 90,
  },
  text: {
    en: {
      meaning: "Oak lizard",
      description:
        "Grazes in skittish bands on the open fern plains and bolts at the first shadow, outrunning almost anything on two legs.",
      funFact:
        "It had no teeth at the front of its mouth, only a horny beak for cropping plants. Its name comes from its cheek teeth, shaped like oak leaves.",
    },
    fr: {
      meaning: "Lézard du chêne",
      description:
        "Broute en petites bandes craintives dans les plaines de fougères et détale à la première ombre, plus vite que presque tout ce qui court sur deux pattes.",
      funFact:
        "Il n'avait pas de dents à l'avant de la bouche, seulement un bec corné pour couper les plantes. Son nom vient de ses dents de joue, en forme de feuilles de chêne.",
    },
  },
});

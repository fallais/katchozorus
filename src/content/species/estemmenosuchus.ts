import { defineSpecies } from "./define";

export const estemmenosuchus = defineSpecies({
  id: "estemmenosuchus",
  dexNumber: 147,
  name: "Estemmenosuchus",
  types: ["herbivore", "volcanic"],
  adultStats: { hp: 125, attack: 100, defense: 95, speed: 50, stamina: 110 },
  growsAt: [20, 38],
  catchRate: 0.15,
  xpYield: 112,
  learnset: [
    [1, "horn-jab"],
    [1, "cinder-puff"],
    [10, "fern-whip"],
    [16, "ash-lash"],
    [22, "herd-charge"],
    [30, "magma-spit"],
    [38, "crest-slam"],
    [46, "lava-rush"],
    [54, "stampede"],
  ],
  dex: {
    period: { unit: "permian", part: "middle", fromMa: 267, toMa: 260 },
    size: { kind: "length", meters: 3 },
    weightKg: 500,
  },
  text: {
    en: {
      meaning: "Crowned crocodile",
      description:
        "Crops the tough shrubs round the hot springs and shoves rivals off them with its knobbed head. The bulls' bosses grow bigger every year.",
      funFact:
        "Bony horns stuck out above its eyes and from its cheeks, like a crown. Its fossil skin had no scales or hair, only glands, so it may have been smooth and moist.",
    },
    fr: {
      meaning: "Crocodile couronné",
      description:
        "Broute les buissons durs autour des sources chaudes et en chasse ses rivaux d'un coup de sa tête bosselée. Les bosses des mâles grandissent chaque année.",
      funFact:
        "Des cornes osseuses saillaient au-dessus de ses yeux et de ses joues, comme une couronne. Sa peau fossile n'avait ni écailles ni poils, seulement des glandes : elle était peut-être lisse et humide.",
    },
  },
});

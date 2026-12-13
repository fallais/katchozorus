import { defineSpecies } from "./define";

export const atopodentatus = defineSpecies({
  id: "atopodentatus",
  dexNumber: 143,
  name: "Atopodentatus",
  types: ["herbivore", "aquatic"],
  adultStats: { hp: 100, attack: 90, defense: 80, speed: 80, stamina: 105 },
  growsAt: [18, 36],
  catchRate: 0.18,
  xpYield: 100,
  learnset: [
    [1, "horn-jab"],
    [1, "fin-swipe"],
    [10, "fern-whip"],
    [16, "brine-spray"],
    [22, "herd-charge"],
    [30, "riptide"],
    [38, "crest-slam"],
    [46, "tidal-crush"],
  ],
  dex: {
    period: { unit: "triassic", part: "middle", fromMa: 247, toMa: 244 },
    size: { kind: "length", meters: 3 },
    weightKg: 60,
  },
  text: {
    en: {
      meaning: "Strangely toothed",
      description:
        "Scrapes the weed off reef rocks with the flat front of its hammer-shaped jaws, then sieves it out of the water through a comb of fine teeth.",
      funFact:
        "Its first skull was found crushed, and seemed to have a jaw split like a zip. A better one showed jaws shaped like a hammerhead shark's.",
    },
    fr: {
      meaning: "Aux dents étranges",
      description:
        "Racle les algues des rochers du récif avec l'avant plat de ses mâchoires en marteau, puis les filtre dans l'eau à travers un peigne de dents fines.",
      funFact:
        "Son premier crâne a été trouvé écrasé, et semblait avoir une mâchoire fendue comme une fermeture éclair. Un meilleur crâne a montré des mâchoires en forme de tête de requin-marteau.",
    },
  },
});

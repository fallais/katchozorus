import { defineSpecies } from "./define";

export const hyperodapedon = defineSpecies({
  id: "hyperodapedon",
  dexNumber: 137,
  name: "Hyperodapedon",
  types: ["herbivore", "swamp"],
  adultStats: { hp: 95, attack: 80, defense: 85, speed: 60, stamina: 105 },
  growsAt: [18, 36],
  catchRate: 0.22,
  xpYield: 80,
  learnset: [
    [1, "horn-jab"],
    [1, "mud-fling"],
    [9, "fern-whip"],
    [13, "peat-toss"],
    [18, "herd-charge"],
    [24, "mire-grip"],
    [30, "crest-slam"],
    [38, "bog-surge"],
    [46, "stampede"],
  ],
  dex: {
    period: { unit: "triassic", part: "late", fromMa: 231, toMa: 221 },
    size: { kind: "length", meters: 1.3 },
    weightKg: 40,
  },
  text: {
    en: {
      meaning: "Upper tooth pavement",
      description:
        "Snips tough seed-ferns with its hooked beak and slices them on rows of teeth in its upper jaw. It scratches up roots with its hind feet.",
      funFact:
        "Hyperodapedon was so common that a whole slice of Triassic time in Brazil, the Hyperodapedon Assemblage Zone, is named after it.",
    },
    fr: {
      meaning: "Pavé de dents supérieur",
      description:
        "Coupe les fougères à graines coriaces de son bec crochu et les tranche sur des rangées de dents de sa mâchoire supérieure. Il gratte le sol de ses pattes arrière pour déterrer les racines.",
      funFact:
        "L'Hyperodapedon était si commun qu'une tranche entière du Trias, au Brésil, porte son nom : la zone d'assemblage à Hyperodapedon.",
    },
  },
});

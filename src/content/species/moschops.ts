import { defineSpecies } from "./define";

export const moschops = defineSpecies({
  id: "moschops",
  dexNumber: 33,
  name: "Moschops",
  types: ["herbivore", "armored"],
  adultStats: { hp: 110, attack: 85, defense: 105, speed: 40, stamina: 95 },
  growsAt: [18, 35],
  catchRate: 0.2,
  xpYield: 78,
  learnset: [
    [1, "horn-jab"],
    [1, "plate-bash"],
    [10, "fern-whip"],
    [14, "scute-ram"],
    [18, "herd-charge"],
    [25, "crest-slam"],
    [34, "stampede"],
    [46, "great-migration"],
  ],
  dex: {
    period: { unit: "permian", part: "middle", fromMa: 265, toMa: 260 },
    size: { kind: "length", meters: 2.5 },
    weightKg: 500,
  },
  text: {
    en: {
      meaning: "Calf face",
      description:
        "Grazes with its broad shoulders held high, and settles disputes by ramming rivals head-on with its thick skull.",
      funFact:
        "Moschops lived in the Karoo of South Africa. Its very thick skull roof led scientists to suggest it fought by head-butting.",
    },
    fr: {
      meaning: "Tête de veau",
      description:
        "Broute les épaules hautes et règle ses querelles en chargeant ses rivaux tête la première avec son crâne épais.",
      funFact:
        "Moschops vivait dans le Karoo, en Afrique du Sud. Son crâne très épais a fait penser qu'il se battait à coups de tête.",
    },
  },
});

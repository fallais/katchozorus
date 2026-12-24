import { defineSpecies } from "./define";

export const pachycephalosaurus = defineSpecies({
  id: "pachycephalosaurus",
  dexNumber: 78,
  name: "Pachycephalosaurus",
  types: ["armored", "herbivore"],
  adultStats: { hp: 85, attack: 85, defense: 105, speed: 70, stamina: 85 },
  growsAt: [18, 35],
  catchRate: 0.2,
  xpYield: 75,
  learnset: [
    [1, "plate-bash"],
    [1, "horn-jab"],
    [10, "scute-ram"],
    [15, "herd-charge"],
    [20, "dome-butt"],
    [24, "fortress-slam"],
    [34, "stampede"],
    [46, "bastion-quake"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 68, toMa: 66 },
    size: { kind: "length", meters: 4.5 },
    weightKg: 450,
  },
  text: {
    en: {
      meaning: "Thick-headed lizard",
      description:
        "Lowers its domed head and charges rivals with a loud crack, then trots off on two legs to browse fruit and leaves.",
      funFact:
        "Its skull dome was up to 25 cm thick, and some domes show healed injuries that suggest these animals really butted heads.",
    },
    fr: {
      meaning: "Lézard à tête épaisse",
      description:
        "Baisse sa tête bombée et charge ses rivaux dans un grand craquement, puis repart en trottinant sur deux pattes brouter fruits et feuilles.",
      funFact:
        "Le dôme de son crâne atteignait 25 cm d'épaisseur, et certains portent des blessures guéries qui suggèrent de vrais combats à coups de tête.",
    },
  },
});

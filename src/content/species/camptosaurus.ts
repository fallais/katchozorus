import { defineSpecies } from "./define";

export const camptosaurus = defineSpecies({
  id: "camptosaurus",
  dexNumber: 111,
  name: "Camptosaurus",
  types: ["herbivore"],
  adultStats: { hp: 90, attack: 70, defense: 80, speed: 55, stamina: 95 },
  growsAt: [16, 33],
  catchRate: 0.3,
  xpYield: 68,
  learnset: [
    [1, "horn-jab"],
    [1, "plate-bash"],
    [10, "fern-whip"],
    [16, "herd-charge"],
    [24, "scute-ram"],
    [30, "crest-slam"],
    [40, "stampede"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 155, toMa: 150 },
    size: { kind: "length", meters: 6 },
    weightKg: 1000,
  },
  text: {
    en: {
      meaning: "Bent lizard",
      description:
        "Browses low cycads on all fours, then rears onto its hind legs to watch over the herd when something moves in the ferns.",
      funFact:
        "Othniel Marsh first named it Camptonotus in 1879, but a cricket already had that name, so he renamed it Camptosaurus in 1885.",
    },
    fr: {
      meaning: "Lézard courbé",
      description:
        "Broute les cycas bas à quatre pattes, puis se dresse sur ses pattes arrière pour surveiller le troupeau dès que les fougères bougent.",
      funFact:
        "Othniel Marsh l'a d'abord appelé Camptonotus en 1879, mais un grillon portait déjà ce nom : il l'a rebaptisé Camptosaurus en 1885.",
    },
  },
});

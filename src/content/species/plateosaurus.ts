import { defineSpecies } from "./define";

export const plateosaurus = defineSpecies({
  id: "plateosaurus",
  dexNumber: 43,
  name: "Plateosaurus",
  types: ["herbivore"],
  adultStats: { hp: 105, attack: 75, defense: 70, speed: 60, stamina: 105 },
  growsAt: [18, 36],
  catchRate: 0.18,
  xpYield: 80,
  learnset: [
    [1, "horn-jab"],
    [10, "fern-whip"],
    [14, "rending-claw"],
    [18, "herd-charge"],
    [26, "crest-slam"],
    [34, "stampede"],
    [46, "great-migration"],
  ],
  dex: {
    period: { unit: "triassic", part: "late", fromMa: 214, toMa: 204 },
    size: { kind: "length", meters: 8 },
    weightKg: 900,
  },
  text: {
    en: {
      meaning: "Broad lizard",
      description:
        "Rears up on its hind legs to strip high branches, keeping its big thumb claws ready for anyone who gets too close.",
      funFact:
        "Its hands could not turn palms-down, so Plateosaurus could not walk on all fours: it got around on its hind legs alone.",
    },
    fr: {
      meaning: "Lézard large",
      description:
        "Se dresse sur ses pattes arrière pour dépouiller les hautes branches, ses grosses griffes de pouce prêtes à repousser les curieux.",
      funFact:
        "Ses mains ne pouvaient pas se tourner paume vers le sol : le Plateosaurus ne marchait donc pas à quatre pattes, mais seulement sur ses pattes arrière.",
    },
  },
});

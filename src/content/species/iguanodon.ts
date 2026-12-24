import { defineSpecies } from "./define";

export const iguanodon = defineSpecies({
  id: "iguanodon",
  dexNumber: 64,
  name: "Iguanodon",
  types: ["herbivore", "armored"],
  adultStats: { hp: 95, attack: 80, defense: 90, speed: 60, stamina: 90 },
  growsAt: [18, 36],
  catchRate: 0.2,
  xpYield: 78,
  learnset: [
    [1, "horn-jab"],
    [1, "plate-bash"],
    [10, "fern-whip"],
    [13, "thumb-spike"],
    [16, "herd-charge"],
    [22, "crest-slam"],
    [28, "fortress-slam"],
    [36, "stampede"],
    [48, "great-migration"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "early", fromMa: 126, toMa: 122 },
    size: { kind: "length", meters: 10 },
    weightKg: 3500,
  },
  text: {
    en: {
      meaning: "Iguana tooth",
      description:
        "Ambles on all fours between meals, but rears onto its hind legs to fend off attackers with a jab of its conical thumb spike.",
      funFact:
        "When Gideon Mantell first reconstructed Iguanodon in the 1820s, he placed its thumb spike on the tip of its nose like a horn.",
    },
    fr: {
      meaning: "Dent d'iguane",
      description:
        "Avance à quatre pattes entre deux repas, mais se dresse sur ses pattes arrière pour repousser l'ennemi d'un coup d'ergot du pouce.",
      funFact:
        "En reconstituant Iguanodon dans les années 1820, Gideon Mantell avait placé l'ergot de son pouce au bout du nez, comme une corne.",
    },
  },
});

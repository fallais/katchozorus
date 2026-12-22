import { defineSpecies } from "./define";

export const ambulocetus = defineSpecies({
  id: "ambulocetus",
  dexNumber: 162,
  name: "Ambulocetus",
  types: ["swamp", "aquatic"],
  adultStats: { hp: 90, attack: 95, defense: 70, speed: 70, stamina: 90 },
  growsAt: [18, 36],
  catchRate: 0.2,
  xpYield: 78,
  learnset: [
    [1, "mud-fling"],
    [1, "fin-swipe"],
    [10, "peat-toss"],
    [14, "brine-spray"],
    [19, "reed-lash"],
    [25, "lunging-bite"],
    [33, "bog-surge"],
    [42, "tidal-crush"],
  ],
  dex: {
    period: { unit: "eocene", part: "middle", fromMa: 48, toMa: 47 },
    size: { kind: "length", meters: 3 },
    weightKg: 180,
  },
  text: {
    en: {
      meaning: "Walking whale",
      description:
        "Lies in the brown shallows with only its eyes showing, then drives forward with a kick of its huge hind feet.",
      funFact:
        "Its lower jaw had a wide channel like those of later whales, which carry sound through the jaw to the ear.",
    },
    fr: {
      meaning: "Baleine qui marche",
      description:
        "Reste tapi dans l'eau brune, seuls ses yeux dépassent, puis bondit d'un coup de ses immenses pattes arrière.",
      funFact:
        "Sa mâchoire inférieure avait un large canal, comme chez les baleines venues après lui, qui conduit les sons par la mâchoire jusqu'à l'oreille.",
    },
  },
});

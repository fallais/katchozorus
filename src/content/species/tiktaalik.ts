import { defineSpecies } from "./define";

export const tiktaalik = defineSpecies({
  id: "tiktaalik",
  dexNumber: 21,
  name: "Tiktaalik",
  types: ["swamp", "aquatic"],
  adultStats: { hp: 75, attack: 65, defense: 70, speed: 55, stamina: 95 },
  growsAt: [15, 30],
  catchRate: 0.4,
  xpYield: 55,
  learnset: [
    [1, "mud-fling"],
    [1, "fin-swipe"],
    [10, "peat-toss"],
    [16, "riptide"],
    [20, "reed-lash"],
    [26, "mire-grip"],
    [34, "bog-surge"],
  ],
  dex: {
    period: { unit: "devonian", part: "late", fromMa: 378, toMa: 375 },
    size: { kind: "length", meters: 2.7 },
    weightKg: 40,
  },
  text: {
    en: {
      meaning: "Large freshwater fish",
      description:
        "Props itself up on sturdy fins in the shallows, turning its flat head to peer above the waterline.",
      funFact:
        "Its finders searched Ellesmere Island in Arctic Canada because its rocks were the right age, and found it there in 2004.",
    },
    fr: {
      meaning: "Grand poisson d'eau douce",
      description:
        "Se redresse sur ses nageoires robustes en eau peu profonde et tourne sa tête plate pour guetter au-dessus de l'eau.",
      funFact:
        "Ses découvreurs ont fouillé l'île d'Ellesmere, dans l'Arctique canadien, car ses roches avaient le bon âge, et l'y ont trouvé en 2004.",
    },
  },
});

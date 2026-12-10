import { defineSpecies } from "./define";

export const miragaia = defineSpecies({
  id: "miragaia",
  dexNumber: 135,
  name: "Miragaia",
  types: ["armored", "herbivore"],
  adultStats: { hp: 90, attack: 85, defense: 100, speed: 55, stamina: 95 },
  growsAt: [20, 38],
  catchRate: 0.18,
  xpYield: 85,
  learnset: [
    [1, "plate-bash"],
    [1, "horn-jab"],
    [10, "fern-whip"],
    [16, "scute-ram"],
    [24, "club-swing"],
    [32, "crest-slam"],
    [40, "spiked-roll"],
    [50, "bastion-quake"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 152, toMa: 150 },
    size: { kind: "length", meters: 6 },
    weightKg: 2000,
  },
  text: {
    en: {
      meaning: "Long-necked one from Miragaia",
      description:
        "Reaches over the dunes to strip the tough shore pines that other plated creatures can't get their heads up to, and swings its spiked tail at anything that follows it.",
      funFact:
        "Its neck had at least seventeen bones, more than most long-necked sauropods. No other plated dinosaur is known with a neck anywhere near as long.",
    },
    fr: {
      meaning: "Long-cou de Miragaia",
      description:
        "Tend le cou par-dessus les dunes pour dépouiller les pins coriaces du rivage, hors de portée des autres créatures à plaques, et fouette de sa queue à pointes tout ce qui le suit.",
      funFact:
        "Son cou comptait au moins dix-sept os, plus que celui de la plupart des sauropodes à long cou. Aucun autre dinosaure à plaques connu n'avait un cou aussi long, de loin.",
    },
  },
});

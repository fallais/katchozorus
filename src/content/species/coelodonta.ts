import { defineSpecies } from "./define";

export const coelodonta = defineSpecies({
  id: "coelodonta",
  dexNumber: 105,
  name: "Coelodonta",
  types: ["iceAge", "armored"],
  adultStats: { hp: 100, attack: 100, defense: 115, speed: 55, stamina: 95 },
  growsAt: [22, 40],
  catchRate: 0.08,
  xpYield: 115,
  learnset: [
    [1, "frost-nip"],
    [1, "plate-bash"],
    [10, "scute-ram"],
    [16, "hailstone-hurl"],
    [20, "herd-charge"],
    [24, "fortress-slam"],
    [29, "woolly-charge"],
    [34, "glacier-crush"],
    [46, "permafrost-crash"],
  ],
  dex: {
    period: { unit: "pleistocene", part: null, fromMa: 0.35, toMa: 0.014 },
    size: { kind: "length", meters: 3.5 },
    weightKg: 2000,
  },
  text: {
    en: {
      meaning: "Hollow tooth",
      description:
        "Lowers its long front horn to scrape snow off the steppe, and charges anything that comes too close to its meal.",
      funFact:
        "Stone Age artists painted woolly rhinos on the walls of the Chauvet Cave in France more than 30,000 years ago.",
    },
    fr: {
      meaning: "Dent creuse",
      description:
        "Baisse sa longue corne avant pour dégager la neige de la steppe et charge quiconque s'approche trop de son repas.",
      funFact:
        "Des artistes de l'âge de pierre ont peint des rhinocéros laineux sur les parois de la grotte Chauvet, en France, il y a plus de 30 000 ans.",
    },
  },
});

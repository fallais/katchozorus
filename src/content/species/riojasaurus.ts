import { defineSpecies } from "./define";

export const riojasaurus = defineSpecies({
  id: "riojasaurus",
  dexNumber: 151,
  name: "Riojasaurus",
  types: ["herbivore"],
  adultStats: { hp: 155, attack: 85, defense: 95, speed: 35, stamina: 125 },
  growsAt: [24, 44],
  catchRate: 0.1,
  xpYield: 134,
  learnset: [
    [1, "horn-jab"],
    [1, "plate-bash"],
    [10, "fern-whip"],
    [16, "scute-ram"],
    [24, "herd-charge"],
    [32, "crest-slam"],
    [40, "fortress-slam"],
    [48, "stampede"],
    [56, "great-migration"],
  ],
  dex: {
    period: { unit: "triassic", part: "late", fromMa: 225, toMa: 208 },
    size: { kind: "length", meters: 10 },
    weightKg: 4000,
  },
  text: {
    en: {
      meaning: "La Rioja lizard",
      description:
        "Walks on all four legs and never hurries. The mothers come back to the same high slopes to lay, and lie down by their nests for days.",
      funFact:
        "One of the largest animals of its time, it walked on four legs of almost the same length, long before the great long-necks did. Its limb bones were thick and solid, built to carry its weight.",
    },
    fr: {
      meaning: "Lézard de La Rioja",
      description:
        "Marche à quatre pattes et ne se presse jamais. Les mères reviennent pondre sur les mêmes hautes pentes, et se couchent près de leurs nids pendant des jours.",
      funFact:
        "L'un des plus grands animaux de son temps, il marchait sur quatre pattes presque de même longueur, bien avant les grands longs-cous. Les os de ses membres étaient épais et pleins, faits pour porter son poids.",
    },
  },
});

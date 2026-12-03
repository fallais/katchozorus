import { defineSpecies } from "./define";

export const huayangosaurus = defineSpecies({
  id: "huayangosaurus",
  dexNumber: 119,
  name: "Huayangosaurus",
  types: ["armored", "herbivore"],
  adultStats: { hp: 80, attack: 75, defense: 105, speed: 55, stamina: 90 },
  growsAt: [17, 34],
  catchRate: 0.25,
  xpYield: 72,
  learnset: [
    [1, "plate-bash"],
    [1, "horn-jab"],
    [10, "scute-ram"],
    [16, "fern-whip"],
    [22, "club-swing"],
    [30, "fortress-slam"],
    [40, "spiked-roll"],
  ],
  dex: {
    period: { unit: "jurassic", part: "middle", fromMa: 168, toMa: 165 },
    size: { kind: "length", meters: 4.5 },
    weightKg: 850,
  },
  text: {
    en: {
      meaning: "Huayang lizard",
      description:
        "Picks through the needle litter under the pines for ferns and fallen cones, and swings round to point its shoulder spikes at anything that follows it.",
      funFact:
        "One of the oldest and most primitive plated dinosaurs. Unlike Stegosaurus, it still had teeth at the front of its upper jaw. Huayang is an old name for Sichuan, in China.",
    },
    fr: {
      meaning: "Lézard de Huayang",
      description:
        "Fouille la litière d'aiguilles sous les pins à la recherche de fougères et de cônes tombés, et pivote pour pointer ses épines d'épaule sur quiconque le suit.",
      funFact:
        "L'un des dinosaures à plaques les plus anciens et les plus primitifs. Contrairement à Stegosaurus, il avait encore des dents à l'avant de la mâchoire supérieure. Huayang est un ancien nom du Sichuan, en Chine.",
    },
  },
});

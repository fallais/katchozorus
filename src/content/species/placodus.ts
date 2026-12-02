import { defineSpecies } from "./define";

export const placodus = defineSpecies({
  id: "placodus",
  dexNumber: 38,
  name: "Placodus",
  types: ["aquatic", "armored"],
  adultStats: { hp: 95, attack: 75, defense: 110, speed: 40, stamina: 90 },
  growsAt: [18, 34],
  catchRate: 0.2,
  xpYield: 75,
  learnset: [
    [1, "fin-swipe"],
    [1, "plate-bash"],
    [10, "scute-ram"],
    [16, "riptide"],
    [24, "fortress-slam"],
    [32, "tidal-crush"],
    [44, "bastion-quake"],
  ],
  dex: {
    period: { unit: "triassic", part: "middle", fromMa: 245, toMa: 237 },
    size: { kind: "length", meters: 2 },
    weightKg: 80,
  },
  text: {
    en: {
      meaning: "Flat tooth",
      description:
        "Paddles slowly along the seabed, plucking shellfish off the rocks and cracking them with a loud crunch.",
      funFact:
        "Broad, flat teeth paved the roof of its mouth like cobblestones, while its jutting front teeth pried shellfish loose from the rocks.",
    },
    fr: {
      meaning: "Dent plate",
      description:
        "Nage lentement au ras du fond, arrache les coquillages des rochers et les brise dans un grand craquement.",
      funFact:
        "De larges dents plates pavaient son palais comme des galets, tandis que ses dents de devant, tournées vers l'avant, décrochaient les coquillages.",
    },
  },
});

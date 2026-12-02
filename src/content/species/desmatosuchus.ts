import { defineSpecies } from "./define";

export const desmatosuchus = defineSpecies({
  id: "desmatosuchus",
  dexNumber: 45,
  name: "Desmatosuchus",
  types: ["armored", "herbivore"],
  adultStats: { hp: 90, attack: 65, defense: 120, speed: 45, stamina: 95 },
  growsAt: [18, 35],
  catchRate: 0.2,
  xpYield: 76,
  learnset: [
    [1, "plate-bash"],
    [1, "horn-jab"],
    [10, "scute-ram"],
    [16, "herd-charge"],
    [24, "fortress-slam"],
    [32, "stampede"],
    [46, "bastion-quake"],
  ],
  dex: {
    period: { unit: "triassic", part: "late", fromMa: 220, toMa: 205 },
    size: { kind: "length", meters: 4.5 },
    weightKg: 300,
  },
  text: {
    en: {
      meaning: "Link crocodile",
      description:
        "Roots through soft soil with its shovel snout, and swings its long shoulder spikes at any hunter that comes near.",
      funFact:
        "Though it looked like a spiky crocodile, Desmatosuchus was a plant-eating aetosaur, covered in interlocking bony plates from neck to tail.",
    },
    fr: {
      meaning: "Crocodile à liens",
      description:
        "Fouille la terre meuble de son museau en pelle et balance ses longues pointes d'épaules vers tout prédateur trop proche.",
      funFact:
        "Malgré son air de crocodile épineux, le Desmatosuchus était un aétosaure herbivore, couvert de plaques osseuses imbriquées du cou à la queue.",
    },
  },
});

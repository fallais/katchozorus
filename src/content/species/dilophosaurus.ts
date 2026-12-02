import { defineSpecies } from "./define";

export const dilophosaurus = defineSpecies({
  id: "dilophosaurus",
  dexNumber: 48,
  name: "Dilophosaurus",
  types: ["predator", "swamp"],
  adultStats: { hp: 75, attack: 95, defense: 60, speed: 100, stamina: 80 },
  growsAt: [18, 35],
  catchRate: 0.2,
  xpYield: 75,
  learnset: [
    [1, "snap-jaw"],
    [1, "mud-fling"],
    [10, "raking-bite"],
    [16, "reed-lash"],
    [24, "lunging-bite"],
    [34, "bog-surge"],
    [46, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "jurassic", part: "early", fromMa: 193, toMa: 183 },
    size: { kind: "length", meters: 7 },
    weightKg: 400,
  },
  text: {
    en: {
      meaning: "Two-crested lizard",
      description:
        "Prowls the reedy shores of lakes, flashing its twin head crests at rivals before darting after fish and lizards.",
      funFact:
        "Its two thin, bony head crests were far too fragile for fighting, so they were most likely used for display.",
    },
    fr: {
      meaning: "Lézard à deux crêtes",
      description:
        "Rôde sur les rives des lacs parmi les roseaux, exhibe ses deux crêtes devant ses rivaux, puis fond sur poissons et lézards.",
      funFact:
        "Ses deux fines crêtes osseuses étaient bien trop fragiles pour le combat : elles servaient sans doute à la parade.",
    },
  },
});

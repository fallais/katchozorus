import { defineSpecies } from "./define";

export const torvosaurus = defineSpecies({
  id: "torvosaurus",
  dexNumber: 114,
  name: "Torvosaurus",
  types: ["predator"],
  adultStats: { hp: 105, attack: 125, defense: 80, speed: 70, stamina: 95 },
  growsAt: [24, 44],
  catchRate: 0.06,
  xpYield: 130,
  learnset: [
    [1, "snap-jaw"],
    [1, "plate-bash"],
    [10, "raking-bite"],
    [16, "rending-claw"],
    [24, "lunging-bite"],
    [32, "fortress-slam"],
    [40, "pack-ambush"],
    [50, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 155, toMa: 148 },
    size: { kind: "length", meters: 10 },
    weightKg: 3000,
  },
  text: {
    en: {
      meaning: "Savage lizard",
      description:
        "Waits by the river crossings where the herds must slow down. Its long, heavy skull can bring down a young long-neck in one strike.",
      funFact:
        "Fossil eggs with tiny embryos inside, found in Portugal in 2005, belong to Torvosaurus. They are among the most primitive meat-eating dinosaur embryos known.",
    },
    fr: {
      meaning: "Lézard sauvage",
      description:
        "Guette aux gués où les troupeaux doivent ralentir. Son crâne long et lourd peut abattre un jeune long-cou d'un seul coup.",
      funFact:
        "Des œufs fossiles contenant de minuscules embryons, trouvés au Portugal en 2005, appartiennent à Torvosaurus. Ce sont parmi les embryons de dinosaures carnivores les plus primitifs connus.",
    },
  },
});

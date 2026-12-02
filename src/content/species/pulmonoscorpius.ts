import { defineSpecies } from "./define";

export const pulmonoscorpius = defineSpecies({
  id: "pulmonoscorpius",
  dexNumber: 26,
  name: "Pulmonoscorpius",
  types: ["predator", "swamp"],
  adultStats: { hp: 60, attack: 95, defense: 75, speed: 80, stamina: 60 },
  growsAt: [14, 30],
  catchRate: 0.4,
  xpYield: 52,
  learnset: [
    [1, "snap-jaw"],
    [1, "mud-fling"],
    [9, "raking-bite"],
    [13, "peat-toss"],
    [17, "rending-claw"],
    [24, "lunging-bite"],
    [28, "mire-grip"],
    [35, "pack-ambush"],
  ],
  dex: {
    period: { unit: "carboniferous", part: "early", fromMa: 336, toMa: 326 },
    size: { kind: "length", meters: 0.7 },
    weightKg: 1,
  },
  text: {
    en: {
      meaning: "Breathing scorpion",
      description:
        "Lurks under bark and moss with its pincers raised, its curled tail quivering above its back before a strike.",
      funFact:
        "Pulmonoscorpius was found at East Kirkton, in Scotland. At about 70 cm long, it is one of the largest scorpions known.",
    },
    fr: {
      meaning: "Scorpion qui respire",
      description:
        "Guette sous l'écorce et la mousse, pinces levées, la queue recourbée frémissant au-dessus du dos avant de frapper.",
      funFact:
        "Pulmonoscorpius a été trouvé à East Kirkton, en Écosse. Long d'environ 70 cm, c'est l'un des plus grands scorpions connus.",
    },
  },
});

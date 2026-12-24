import { defineSpecies } from "./define";

export const smilodon = defineSpecies({
  id: "smilodon",
  dexNumber: 103,
  name: "Smilodon",
  types: ["predator", "iceAge"],
  adultStats: { hp: 90, attack: 125, defense: 75, speed: 85, stamina: 90 },
  growsAt: [22, 40],
  catchRate: 0.09,
  xpYield: 110,
  learnset: [
    [1, "snap-jaw"],
    [1, "frost-nip"],
    [10, "rime-bite"],
    [16, "rending-claw"],
    [24, "lunging-bite"],
    [29, "sabre-stab"],
    [34, "pack-ambush"],
    [46, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "pleistocene", part: null, fromMa: 2.5, toMa: 0.01 },
    size: { kind: "length", meters: 1.9 },
    weightKg: 280,
  },
  text: {
    en: {
      meaning: "Knife tooth",
      description:
        "Wrestles big prey to the ground with its muscular forelimbs before sinking in its long sabre teeth.",
      funFact:
        "Smilodon is the state fossil of California: the remains of thousands of them were pulled from the La Brea Tar Pits in Los Angeles.",
    },
    fr: {
      meaning: "Dent en couteau",
      description:
        "Plaque les grosses proies au sol de ses pattes avant musclées avant d'y planter ses longues dents en sabre.",
      funFact:
        "C'est le fossile emblème de la Californie : les restes de milliers d'entre eux ont été extraits des puits de goudron de La Brea, à Los Angeles.",
    },
  },
});

import { defineSpecies } from "./define";

export const megalodon = defineSpecies({
  id: "megalodon",
  dexNumber: 101,
  name: "Megalodon",
  types: ["aquatic", "predator"],
  adultStats: { hp: 130, attack: 122, defense: 85, speed: 65, stamina: 110 },
  growsAt: [28, 50],
  catchRate: 0.02,
  xpYield: 180,
  learnset: [
    [1, "fin-swipe"],
    [1, "snap-jaw"],
    [10, "raking-bite"],
    [16, "riptide"],
    [24, "lunging-bite"],
    [29, "feeding-frenzy"],
    [34, "tidal-crush"],
    [46, "abyssal-maw"],
    [54, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "miocene", part: null, fromMa: 23, toMa: 3.6 },
    size: { kind: "length", meters: 16 },
    weightKg: 48000,
  },
  text: {
    en: {
      meaning: "Big tooth",
      description:
        "Rises from the deep blue beneath whales and seals, its shadow alone enough to empty a bay.",
      funFact:
        "Shark skeletons are cartilage and rarely fossilise, so megalodon is known mostly from its teeth, which can be longer than a human hand.",
    },
    fr: {
      meaning: "Grande dent",
      description:
        "Surgit du grand bleu sous les baleines et les phoques ; son ombre suffit à vider une baie.",
      funFact:
        "Le squelette des requins est en cartilage et se fossilise mal : on connaît surtout ses dents, plus longues qu'une main humaine.",
    },
  },
});

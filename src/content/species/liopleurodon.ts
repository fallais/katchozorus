import { defineSpecies } from "./define";

export const liopleurodon = defineSpecies({
  id: "liopleurodon",
  dexNumber: 54,
  name: "Liopleurodon",
  types: ["aquatic", "predator"],
  adultStats: { hp: 105, attack: 115, defense: 85, speed: 70, stamina: 95 },
  growsAt: [22, 42],
  catchRate: 0.08,
  xpYield: 115,
  learnset: [
    [1, "fin-swipe"],
    [1, "snap-jaw"],
    [10, "brine-spray"],
    [16, "rending-claw"],
    [24, "undertow"],
    [32, "pack-ambush"],
    [46, "abyssal-maw"],
  ],
  dex: {
    period: { unit: "jurassic", part: "middle", fromMa: 166, toMa: 162 },
    size: { kind: "length", meters: 6.4 },
    weightKg: 1700,
  },
  text: {
    en: {
      meaning: "Smooth-sided teeth",
      description:
        "Cruises the open sea on four powerful flippers, then lunges up from below to seize prey in its enormous jaws.",
      funFact:
        "It was first named in 1873 by the French paleontologist Henri-Émile Sauvage from a single tooth found in northern France.",
    },
    fr: {
      meaning: "Dents à côtés lisses",
      description:
        "Patrouille en haute mer sur quatre puissantes nageoires, puis surgit des profondeurs pour saisir ses proies dans ses mâchoires énormes.",
      funFact:
        "Il a été nommé en 1873 par le paléontologue français Henri-Émile Sauvage à partir d'une seule dent trouvée dans le nord de la France.",
    },
  },
});

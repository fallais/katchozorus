import { defineSpecies } from "./define";

export const mixosaurus = defineSpecies({
  id: "mixosaurus",
  dexNumber: 145,
  name: "Mixosaurus",
  types: ["aquatic"],
  adultStats: { hp: 80, attack: 85, defense: 70, speed: 115, stamina: 95 },
  growsAt: [16, 32],
  catchRate: 0.24,
  xpYield: 90,
  learnset: [
    [1, "fin-swipe"],
    [8, "snap-jaw"],
    [12, "brine-spray"],
    [18, "riptide"],
    [26, "raking-bite"],
    [34, "undertow"],
    [44, "tidal-crush"],
  ],
  dex: {
    period: { unit: "triassic", part: "middle", fromMa: 244, toMa: 237 },
    size: { kind: "length", meters: 1.5 },
    weightKg: 25,
  },
  text: {
    en: {
      meaning: "Mixed lizard",
      description:
        "Darts along the foot of sea cliffs in quick little shoals, snapping up anything small enough to swallow.",
      funFact:
        "It was named for looking halfway between the first, eel-shaped ichthyosaurs and the later, dolphin-shaped ones. Its bones turn up from China to Nevada to Spitsbergen.",
    },
    fr: {
      meaning: "Lézard mélangé",
      description:
        "File au pied des falaises en petits bancs rapides, et happe tout ce qui est assez petit pour être avalé.",
      funFact:
        "On l'a nommé ainsi parce qu'il semblait à mi-chemin entre les premiers ichthyosaures, en forme d'anguille, et les suivants, en forme de dauphin. On trouve ses os de la Chine au Nevada et au Spitzberg.",
    },
  },
});

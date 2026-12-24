import { defineSpecies } from "./define";

export const pteranodon = defineSpecies({
  id: "pteranodon",
  dexNumber: 5,
  name: "Pteranodon",
  types: ["sky"],
  adultStats: { hp: 60, attack: 70, defense: 50, speed: 105, stamina: 75 },
  growsAt: [18, 34],
  catchRate: 0.45,
  xpYield: 60,
  learnset: [
    [1, "swoop"],
    [6, "fin-swipe"],
    [14, "updraft-strike"],
    [18, "skimming-snatch"],
    [22, "riptide"],
    [34, "thermal-plunge"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 86, toMa: 84 },
    size: { kind: "wingspan", meters: 6 },
    weightKg: 35,
  },
  text: {
    en: {
      meaning: "Toothless wing",
      description:
        "Rides warm coastal winds for hours, barely flapping, scanning the waves for silver flashes.",
      funFact:
        "Pteranodon was not a dinosaur but a pterosaur, a flying reptile. It had no teeth and probably swallowed fish whole, like a pelican.",
    },
    fr: {
      meaning: "Aile sans dents",
      description:
        "Plane des heures sur les vents chauds de la côte, battant à peine des ailes, à l'affût des reflets argentés dans les vagues.",
      funFact:
        "Le Pteranodon n'était pas un dinosaure mais un ptérosaure, un reptile volant. Sans dents, il avalait sans doute les poissons entiers, comme un pélican.",
    },
  },
});

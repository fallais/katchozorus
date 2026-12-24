import { defineSpecies } from "./define";

export const helicoprion = defineSpecies({
  id: "helicoprion",
  dexNumber: 30,
  name: "Helicoprion",
  types: ["aquatic", "predator"],
  adultStats: { hp: 100, attack: 115, defense: 70, speed: 95, stamina: 100 },
  growsAt: [22, 40],
  catchRate: 0.08,
  xpYield: 115,
  learnset: [
    [1, "fin-swipe"],
    [1, "snap-jaw"],
    [10, "brine-spray"],
    [16, "riptide"],
    [20, "rending-claw"],
    [23, "whorl-saw"],
    [26, "undertow"],
    [34, "tidal-crush"],
    [48, "abyssal-maw"],
  ],
  dex: {
    period: { unit: "permian", part: "early", fromMa: 290, toMa: 270 },
    size: { kind: "length", meters: 6 },
    weightKg: 1000,
  },
  text: {
    en: {
      meaning: "Spiral saw",
      description:
        "Cruises the open sea in wide circles, then slices through squid-like prey with the coil of teeth in its lower jaw.",
      funFact:
        "Its tooth whorl long puzzled scientists. CT scans of an Idaho fossil in 2013 showed it sat in the lower jaw of a ratfish relative.",
    },
    fr: {
      meaning: "Scie en spirale",
      description:
        "Décrit de larges cercles en haute mer, puis tranche ses proies molles avec la spirale de dents de sa mâchoire inférieure.",
      funFact:
        "Sa spirale de dents a longtemps intrigué. En 2013, un scanner d'un fossile de l'Idaho l'a placée dans la mâchoire d'un parent des chimères.",
    },
  },
});

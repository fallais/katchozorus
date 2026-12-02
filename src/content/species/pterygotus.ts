import { defineSpecies } from "./define";

export const pterygotus = defineSpecies({
  id: "pterygotus",
  dexNumber: 16,
  name: "Pterygotus",
  types: ["aquatic", "predator"],
  adultStats: { hp: 75, attack: 100, defense: 70, speed: 90, stamina: 80 },
  growsAt: [17, 34],
  catchRate: 0.2,
  xpYield: 72,
  learnset: [
    [1, "fin-swipe"],
    [1, "snap-jaw"],
    [10, "raking-bite"],
    [16, "riptide"],
    [24, "lunging-bite"],
    [34, "tidal-crush"],
    [46, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "silurian", part: "late", fromMa: 425, toMa: 419 },
    size: { kind: "length", meters: 1.6 },
    weightKg: 20,
  },
  text: {
    en: {
      meaning: "Winged one",
      description:
        "Rows through lagoons with its paddle legs and steers with its tail fan, claws held open to grab passing fish.",
      funFact:
        "Its fossils were first described in 1844 as those of a fish; Scottish quarrymen called the pieces seraphim for their wing-like shape.",
    },
    fr: {
      meaning: "L'ailé",
      description:
        "Rame dans les lagunes avec ses pattes en pagaie et se dirige avec sa queue en éventail, pinces ouvertes pour saisir les poissons.",
      funFact:
        "Ses fossiles ont d'abord été décrits en 1844 comme ceux d'un poisson ; les carriers écossais les appelaient « séraphins » à cause de leur forme d'aile.",
    },
  },
});

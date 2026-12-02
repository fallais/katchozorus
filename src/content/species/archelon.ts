import { defineSpecies } from "./define";

export const archelon = defineSpecies({
  id: "archelon",
  dexNumber: 88,
  name: "Archelon",
  types: ["aquatic", "armored"],
  adultStats: { hp: 120, attack: 70, defense: 120, speed: 55, stamina: 105 },
  growsAt: [22, 42],
  catchRate: 0.08,
  xpYield: 115,
  learnset: [
    [1, "fin-swipe"],
    [1, "plate-bash"],
    [9, "brine-spray"],
    [12, "scute-ram"],
    [18, "riptide"],
    [25, "fortress-slam"],
    [34, "tidal-crush"],
    [48, "bastion-quake"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 80, toMa: 74 },
    size: { kind: "length", meters: 4.6 },
    weightKg: 2200,
  },
  text: {
    en: {
      meaning: "Ruler turtle",
      description:
        "Rows slowly over shallow seas with its huge front flippers, cracking shellfish and jellies alike with its hooked beak.",
      funFact:
        "Archelon is the largest sea turtle ever found. Its shell was not solid bone but a light frame of bony struts, probably covered by thick leathery skin.",
    },
    fr: {
      meaning: "Tortue souveraine",
      description:
        "Rame lentement dans les mers peu profondes avec ses immenses nageoires avant et broie coquillages et méduses de son bec crochu.",
      funFact:
        "Archelon est la plus grande tortue marine jamais découverte. Sa carapace n'était pas un bloc d'os mais une charpente légère, sans doute couverte d'une peau épaisse.",
    },
  },
});

import { defineSpecies } from "./define";

export const perisphinctes = defineSpecies({
  id: "perisphinctes",
  dexNumber: 126,
  name: "Perisphinctes",
  types: ["aquatic", "armored"],
  adultStats: { hp: 60, attack: 55, defense: 85, speed: 45, stamina: 75 },
  growsAt: [12, 24],
  catchRate: 0.45,
  xpYield: 45,
  learnset: [
    [1, "fin-swipe"],
    [1, "plate-bash"],
    [8, "brine-spray"],
    [14, "scute-ram"],
    [20, "riptide"],
    [28, "fortress-slam"],
    [36, "undertow"],
    [44, "tidal-crush"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 161, toMa: 155 },
    size: { kind: "length", meters: 0.25 },
    weightKg: 2,
  },
  text: {
    en: {
      meaning: "Bound all around",
      description:
        "Drifts in shoals over warm shallows, rising and sinking by filling its coiled shell with gas or water. When threatened it pulls back into the coil and lets the ribbed shell take the blow.",
      funFact:
        "Ammonites like Perisphinctes changed so fast and spread so far that geologists use them to date rocks: one shell can tell the age of a rock layer to within a million years.",
    },
    fr: {
      meaning: "Lié tout autour",
      description:
        "Dérive en bancs au-dessus des hauts-fonds tièdes, montant et descendant en emplissant sa coquille enroulée de gaz ou d'eau. Menacé, il se retire dans sa spirale et laisse sa coquille côtelée encaisser le coup.",
      funFact:
        "Les ammonites comme Perisphinctes changeaient si vite et se répandaient si loin que les géologues s'en servent pour dater les roches : une seule coquille peut donner l'âge d'une couche à un million d'années près.",
    },
  },
});

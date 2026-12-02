import { defineSpecies } from "./define";

export const cameroceras = defineSpecies({
  id: "cameroceras",
  dexNumber: 15,
  name: "Cameroceras",
  types: ["aquatic", "armored"],
  adultStats: { hp: 105, attack: 95, defense: 120, speed: 45, stamina: 100 },
  growsAt: [22, 42],
  catchRate: 0.08,
  xpYield: 110,
  learnset: [
    [1, "fin-swipe"],
    [1, "plate-bash"],
    [10, "scute-ram"],
    [16, "riptide"],
    [24, "fortress-slam"],
    [34, "tidal-crush"],
    [46, "abyssal-maw"],
  ],
  dex: {
    period: { unit: "ordovician", part: "middle", fromMa: 470, toMa: 458 },
    size: { kind: "length", meters: 6 },
    weightKg: 800,
  },
  text: {
    en: {
      meaning: "Chambered horn",
      description:
        "Drifts above the reef like a giant spear, then lashes out with its tentacles at anything that strays close.",
      funFact:
        "Its long shell was split into gas-filled chambers, and heavy mineral deposits along a tube inside acted as ballast to keep it level.",
    },
    fr: {
      meaning: "Corne à chambres",
      description:
        "Dérive au-dessus du récif comme une lance géante, puis fouette de ses tentacules tout ce qui s'approche trop.",
      funFact:
        "Sa longue coquille était divisée en chambres remplies de gaz, et de lourds dépôts minéraux dans un tube interne servaient de lest pour la garder à l'horizontale.",
    },
  },
});

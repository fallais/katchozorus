import { defineSpecies } from "./define";

export const euoplocephalus = defineSpecies({
  id: "euoplocephalus",
  dexNumber: 84,
  name: "Euoplocephalus",
  types: ["armored"],
  adultStats: { hp: 90, attack: 75, defense: 125, speed: 45, stamina: 95 },
  growsAt: [19, 36],
  catchRate: 0.18,
  xpYield: 80,
  learnset: [
    [1, "plate-bash"],
    [10, "scute-ram"],
    [13, "fern-whip"],
    [17, "club-swing"],
    [25, "fortress-slam"],
    [33, "spiked-roll"],
    [46, "bastion-quake"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 77, toMa: 75 },
    size: { kind: "length", meters: 5.5 },
    weightKg: 2300,
  },
  text: {
    en: {
      meaning: "Well-armed head",
      description:
        "Ambles head-down through the brush in a coat of bony bands, swinging its heavy tail club at anything that tries to flip it over.",
      funFact:
        "Even its eyelids were armored: some skulls preserve small bony plates that closed over the eyes like shutters.",
    },
    fr: {
      meaning: "Tête bien armée",
      description:
        "Avance tête basse dans les buissons sous sa carapace de bandes osseuses et abat sa lourde massue caudale sur quiconque tente de le renverser.",
      funFact:
        "Même ses paupières étaient blindées : certains crânes conservent de petites plaques osseuses qui couvraient les yeux comme des volets.",
    },
  },
});

import { defineSpecies } from "./define";

export const castoroides = defineSpecies({
  id: "castoroides",
  dexNumber: 165,
  name: "Castoroides",
  types: ["iceAge", "aquatic"],
  adultStats: { hp: 110, attack: 85, defense: 95, speed: 45, stamina: 100 },
  growsAt: [20, 38],
  catchRate: 0.18,
  xpYield: 88,
  learnset: [
    [1, "frost-nip"],
    [1, "fin-swipe"],
    [10, "rime-bite"],
    [14, "brine-spray"],
    [20, "hailstone-hurl"],
    [26, "undertow"],
    [34, "glacier-crush"],
    [44, "permafrost-crash"],
  ],
  dex: {
    period: { unit: "pleistocene", part: null, fromMa: 1.4, toMa: 0.01 },
    size: { kind: "length", meters: 2 },
    weightKg: 100,
  },
  text: {
    en: {
      meaning: "Beaver-like",
      description:
        "Paddles slowly round cold ponds pulling up water weeds, and slaps the surface when a cat comes to drink.",
      funFact:
        "The chemistry of its bones shows that it ate water plants, not wood, and nobody has found proof that it built dams.",
    },
    fr: {
      meaning: "Semblable au castor",
      description:
        "Pagaie lentement dans les étangs froids en arrachant les herbes du fond, et claque l'eau quand un félin vient boire.",
      funFact:
        "La chimie de ses os montre qu'il mangeait des plantes d'eau, pas du bois, et rien ne prouve qu'il construisait des barrages.",
    },
  },
});

import { defineSpecies } from "./define";

export const gerrothorax = defineSpecies({
  id: "gerrothorax",
  dexNumber: 141,
  name: "Gerrothorax",
  types: ["aquatic", "armored"],
  adultStats: { hp: 95, attack: 85, defense: 115, speed: 50, stamina: 100 },
  growsAt: [18, 36],
  catchRate: 0.2,
  xpYield: 96,
  learnset: [
    [1, "fin-swipe"],
    [1, "plate-bash"],
    [10, "brine-spray"],
    [16, "scute-ram"],
    [22, "riptide"],
    [30, "club-swing"],
    [38, "undertow"],
    [46, "fortress-slam"],
  ],
  dex: {
    period: { unit: "triassic", part: "late", fromMa: 215, toMa: 203 },
    size: { kind: "length", meters: 1 },
    weightKg: 20,
  },
  text: {
    en: {
      meaning: "Wicker chest",
      description:
        "Flat as a stone, it lies on the bottom with feathery gills waving behind its head, breathing the water and waiting for a fish to swim into its mouth.",
      funFact:
        "Its head was so flat that it could not drop its jaw far. To open its mouth, it lifted the top of its skull instead.",
    },
    fr: {
      meaning: "Poitrine d'osier",
      description:
        "Plat comme une pierre, il reste couché au fond, ses branchies plumeuses ondulant derrière la tête, à respirer l'eau en attendant qu'un poisson nage dans sa bouche.",
      funFact:
        "Sa tête était si plate qu'il ne pouvait pas beaucoup abaisser la mâchoire. Pour ouvrir la bouche, il soulevait plutôt le haut de son crâne.",
    },
  },
});

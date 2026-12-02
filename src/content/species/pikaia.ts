import { defineSpecies } from "./define";

export const pikaia = defineSpecies({
  id: "pikaia",
  dexNumber: 14,
  name: "Pikaia",
  types: ["aquatic"],
  adultStats: { hp: 55, attack: 55, defense: 45, speed: 110, stamina: 80 },
  growsAt: [12, 26],
  catchRate: 0.5,
  xpYield: 40,
  learnset: [
    [1, "fin-swipe"],
    [10, "brine-spray"],
    [13, "mud-fling"],
    [16, "riptide"],
    [22, "undertow"],
    [30, "tidal-crush"],
  ],
  dex: {
    period: { unit: "cambrian", part: "middle", fromMa: 508, toMa: 505 },
    size: { kind: "length", meters: 0.05 },
    weightKg: 0.001,
  },
  text: {
    en: {
      meaning: "From Pika Peak",
      description:
        "Darts through the shallows in quick S-shaped wiggles, too small and slippery to catch on the first try.",
      funFact:
        "It had a notochord, a flexible rod running along its body, which places it among the chordates, the group that includes all vertebrates.",
    },
    fr: {
      meaning: "Du pic Pika",
      description:
        "File dans les eaux peu profondes en ondulant comme un S, trop petit et glissant pour être attrapé du premier coup.",
      funFact:
        "Il possédait une notocorde, une tige souple le long du corps, ce qui le range parmi les chordés, le groupe qui comprend tous les vertébrés.",
    },
  },
});

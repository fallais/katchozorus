import { defineSpecies } from "./define";

export const megaloceros = defineSpecies({
  id: "megaloceros",
  dexNumber: 108,
  name: "Megaloceros",
  types: ["iceAge", "herbivore"],
  adultStats: { hp: 80, attack: 95, defense: 75, speed: 95, stamina: 80 },
  growsAt: [18, 36],
  catchRate: 0.2,
  xpYield: 80,
  learnset: [
    [1, "frost-nip"],
    [1, "horn-jab"],
    [10, "fern-whip"],
    [16, "hailstone-hurl"],
    [20, "antler-clash"],
    [24, "tusk-sweep"],
    [34, "stampede"],
    [46, "permafrost-crash"],
  ],
  dex: {
    period: { unit: "pleistocene", part: null, fromMa: 0.4, toMa: 0.0077 },
    size: { kind: "length", meters: 3 },
    weightKg: 600,
  },
  text: {
    en: {
      meaning: "Great horn",
      description:
        "Bounds across open tundra, holding its vast antlers high, and clashes them against rivals in thundering duels.",
      funFact:
        'Nicknamed the "Irish elk", it was neither an elk nor only Irish: this giant deer ranged to Siberia and grew antlers up to 3.6 m across.',
    },
    fr: {
      meaning: "Grande corne",
      description:
        "Bondit sur la toundra, ses immenses bois dressés, et les entrechoque avec ceux de ses rivaux dans des duels tonitruants.",
      funFact:
        "Surnommé « élan irlandais », ce cerf géant n'était ni un élan ni seulement irlandais : il vivait jusqu'en Sibérie et ses bois atteignaient 3,6 m.",
    },
  },
});

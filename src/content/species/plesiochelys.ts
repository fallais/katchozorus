import { defineSpecies } from "./define";

export const plesiochelys = defineSpecies({
  id: "plesiochelys",
  dexNumber: 134,
  name: "Plesiochelys",
  types: ["aquatic", "armored"],
  adultStats: { hp: 85, attack: 55, defense: 115, speed: 45, stamina: 100 },
  growsAt: [16, 32],
  catchRate: 0.3,
  xpYield: 70,
  learnset: [
    [1, "fin-swipe"],
    [1, "plate-bash"],
    [8, "brine-spray"],
    [14, "scute-ram"],
    [20, "riptide"],
    [28, "fortress-slam"],
    [36, "undertow"],
    [46, "tidal-crush"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 157, toMa: 145 },
    size: { kind: "length", meters: 0.6 },
    weightKg: 18,
  },
  text: {
    en: {
      meaning: "Near turtle",
      description:
        "Crawls ashore on the darkest nights to bury its eggs above the tideline, then goes back to the sea and never sees them again. The hatchlings find the water on their own.",
      funFact:
        "It belonged to a family of turtles that took to the coastal seas of the Jurassic and died out long before today's sea turtles appeared. Turtles have gone back to the sea more than once.",
    },
    fr: {
      meaning: "Presque tortue",
      description:
        "Rampe sur la plage les nuits les plus noires pour enfouir ses œufs au-dessus de la laisse de mer, puis retourne à l'eau et ne les revoit jamais. Les petits trouvent la mer tout seuls.",
      funFact:
        "Elle appartenait à une famille de tortues partie vivre dans les mers côtières du Jurassique, éteinte bien avant l'arrivée des tortues marines actuelles. Les tortues sont retournées à la mer plus d'une fois.",
    },
  },
});

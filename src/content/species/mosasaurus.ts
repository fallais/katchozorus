import { defineSpecies } from "./define";

export const mosasaurus = defineSpecies({
  id: "mosasaurus",
  dexNumber: 86,
  name: "Mosasaurus",
  types: ["aquatic", "predator"],
  adultStats: { hp: 125, attack: 125, defense: 85, speed: 90, stamina: 105 },
  growsAt: [28, 48],
  catchRate: 0.03,
  xpYield: 170,
  learnset: [
    [1, "fin-swipe"],
    [1, "snap-jaw"],
    [10, "brine-spray"],
    [16, "riptide"],
    [22, "lunging-bite"],
    [28, "undertow"],
    [36, "tidal-crush"],
    [50, "abyssal-maw"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 82, toMa: 66 },
    size: { kind: "length", meters: 12 },
    weightKg: 10000,
  },
  text: {
    en: {
      meaning: "Meuse lizard",
      description:
        "Rules the open sea with lazy sweeps of its tail fluke, then bursts from the deep to swallow whatever swims too close.",
      funFact:
        "A Mosasaurus skull dug from a chalk quarry near Maastricht, in the Netherlands, was carried off to Paris by French revolutionary troops in the 1790s and is still kept there.",
    },
    fr: {
      meaning: "Lézard de la Meuse",
      description:
        "Règne sur la haute mer d'un lent battement de queue, puis jaillit des profondeurs pour avaler tout ce qui nage trop près.",
      funFact:
        "Un crâne de Mosasaurus extrait d'une carrière de craie près de Maastricht, aux Pays-Bas, fut emporté à Paris par les troupes révolutionnaires françaises dans les années 1790 ; il y est toujours.",
    },
  },
});

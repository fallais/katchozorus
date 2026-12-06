import { defineSpecies } from "./define";

export const europasaurus = defineSpecies({
  id: "europasaurus",
  dexNumber: 125,
  name: "Europasaurus",
  types: ["herbivore"],
  adultStats: { hp: 95, attack: 70, defense: 85, speed: 50, stamina: 100 },
  growsAt: [14, 26],
  catchRate: 0.25,
  xpYield: 70,
  learnset: [
    [1, "horn-jab"],
    [6, "fern-whip"],
    [14, "herd-charge"],
    [20, "scute-ram"],
    [26, "crest-slam"],
    [34, "stampede"],
    [44, "great-migration"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 155, toMa: 152 },
    size: { kind: "length", meters: 6.2 },
    weightKg: 800,
  },
  text: {
    en: {
      meaning: "Europe lizard",
      description:
        "Small herds wander the island's cycad scrub, cropping every branch to the same height. A grown one stands no taller than a hut, and is far bolder than its size.",
      funFact:
        "Growth rings in its bones show that even the adults were small. It lived on an island with little food, and over many generations its kind shrank: one of the best-known cases of island dwarfism among dinosaurs.",
    },
    fr: {
      meaning: "Lézard d'Europe",
      description:
        "De petits troupeaux parcourent les broussailles de cycas de l'île et taillent chaque branche à la même hauteur. Un adulte n'est pas plus haut qu'une hutte, et bien plus hardi que sa taille.",
      funFact:
        "Les cernes de croissance de ses os montrent que même les adultes étaient petits. Il vivait sur une île pauvre en nourriture, et au fil des générations, son espèce a rapetissé : c'est l'un des cas de nanisme insulaire les plus connus chez les dinosaures.",
    },
  },
});

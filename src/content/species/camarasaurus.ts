import { defineSpecies } from "./define";

export const camarasaurus = defineSpecies({
  id: "camarasaurus",
  dexNumber: 112,
  name: "Camarasaurus",
  types: ["herbivore", "armored"],
  adultStats: { hp: 125, attack: 90, defense: 110, speed: 40, stamina: 125 },
  growsAt: [26, 46],
  catchRate: 0.05,
  xpYield: 150,
  learnset: [
    [1, "horn-jab"],
    [1, "plate-bash"],
    [10, "fern-whip"],
    [18, "herd-charge"],
    [26, "fortress-slam"],
    [34, "stampede"],
    [42, "bastion-quake"],
    [50, "great-migration"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 155, toMa: 145 },
    size: { kind: "length", meters: 15 },
    weightKg: 18000,
  },
  text: {
    en: {
      meaning: "Chambered lizard",
      description:
        "Crosses the plains in slow herds that shake the ground for a day's walk around. The young walk in the middle, ringed by the adults.",
      funFact:
        "It is the most common long-necked dinosaur found in the Morrison Formation of the western United States. Its name comes from the hollow chambers in its backbone.",
    },
    fr: {
      meaning: "Lézard à chambres",
      description:
        "Traverse les plaines en lents troupeaux qui font trembler le sol à une journée de marche. Les petits marchent au milieu, entourés des adultes.",
      funFact:
        "C'est le dinosaure à long cou le plus souvent trouvé dans la formation de Morrison, dans l'ouest des États-Unis. Son nom vient des cavités creuses de ses vertèbres.",
    },
  },
});

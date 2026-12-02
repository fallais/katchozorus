import { defineSpecies } from "./define";

export const arthropleura = defineSpecies({
  id: "arthropleura",
  dexNumber: 25,
  name: "Arthropleura",
  types: ["armored", "swamp"],
  adultStats: { hp: 105, attack: 75, defense: 125, speed: 50, stamina: 115 },
  growsAt: [22, 41],
  catchRate: 0.09,
  xpYield: 110,
  learnset: [
    [1, "plate-bash"],
    [1, "mud-fling"],
    [10, "scute-ram"],
    [16, "club-swing"],
    [20, "reed-lash"],
    [26, "fortress-slam"],
    [34, "spiked-roll"],
    [48, "bastion-quake"],
  ],
  dex: {
    period: { unit: "carboniferous", part: "late", fromMa: 315, toMa: 299 },
    size: { kind: "length", meters: 2.6 },
    weightKg: 50,
  },
  text: {
    en: {
      meaning: "Jointed side",
      description:
        "Ripples across the forest floor on dozens of legs, rolling over fallen logs while its armoured plates clack together.",
      funFact:
        "At up to 2.6 m long, Arthropleura is the largest land arthropod known. It was a relative of today's millipedes.",
    },
    fr: {
      meaning: "Côtes articulées",
      description:
        "Ondule sur le sol de la forêt grâce à des dizaines de pattes, franchissant les troncs tombés dans un cliquetis de plaques.",
      funFact:
        "Avec jusqu'à 2,6 m de long, Arthropleura est le plus grand arthropode terrestre connu. C'était un parent des mille-pattes actuels.",
    },
  },
});

import { defineSpecies } from "./define";

export const argentinosaurus = defineSpecies({
  id: "argentinosaurus",
  dexNumber: 72,
  name: "Argentinosaurus",
  types: ["herbivore", "armored"],
  adultStats: { hp: 130, attack: 105, defense: 120, speed: 35, stamina: 130 },
  growsAt: [30, 52],
  catchRate: 0.02,
  xpYield: 180,
  learnset: [
    [1, "horn-jab"],
    [1, "plate-bash"],
    [10, "fern-whip"],
    [16, "club-swing"],
    [24, "crest-slam"],
    [34, "stampede"],
    [44, "bastion-quake"],
    [52, "great-migration"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 97, toMa: 93 },
    size: { kind: "length", meters: 35 },
    weightKg: 70000,
  },
  text: {
    en: {
      meaning: "Argentina lizard",
      description:
        "Each step shakes the ground for miles. It strips whole treetops as it walks, and few predators dare to test its bulk.",
      funFact:
        "Argentinosaurus is known from only a handful of bones, yet a single one of its back vertebrae stands about as tall as an adult human.",
    },
    fr: {
      meaning: "Lézard d'Argentine",
      description:
        "Chacun de ses pas fait trembler le sol au loin. Il dépouille des cimes entières en marchant, et rares sont les prédateurs qui osent l'approcher.",
      funFact:
        "On ne connaît d'Argentinosaurus qu'une poignée d'os, mais une seule de ses vertèbres dorsales est presque aussi haute qu'un adulte.",
    },
  },
});

import { defineSpecies } from "./define";

export const gargoyleosaurus = defineSpecies({
  id: "gargoyleosaurus",
  dexNumber: 115,
  name: "Gargoyleosaurus",
  types: ["armored"],
  adultStats: { hp: 80, attack: 65, defense: 120, speed: 40, stamina: 90 },
  growsAt: [16, 33],
  catchRate: 0.28,
  xpYield: 66,
  learnset: [
    [1, "plate-bash"],
    [8, "mud-fling"],
    [12, "scute-ram"],
    [18, "club-swing"],
    [26, "fortress-slam"],
    [36, "spiked-roll"],
    [46, "bastion-quake"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 154, toMa: 150 },
    size: { kind: "length", meters: 3.5 },
    weightKg: 1000,
  },
  text: {
    en: {
      meaning: "Gargoyle lizard",
      description:
        "Squats among the boulders so still that travellers sit on it by mistake. It only moves to swing its spiked flanks at whatever pokes it.",
      funFact:
        "One of the earliest known armoured dinosaurs of the ankylosaur family, described in 1998 from a nearly complete skull found in Wyoming.",
    },
    fr: {
      meaning: "Lézard gargouille",
      description:
        "Se tapit parmi les rochers, si immobile que des voyageurs s'assoient dessus par erreur. Il ne bouge que pour balancer ses flancs hérissés sur qui le dérange.",
      funFact:
        "L'un des plus anciens dinosaures cuirassés connus de la famille des ankylosaures, décrit en 1998 à partir d'un crâne presque complet trouvé dans le Wyoming.",
    },
  },
});

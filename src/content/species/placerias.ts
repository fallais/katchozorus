import { defineSpecies } from "./define";

export const placerias = defineSpecies({
  id: "placerias",
  dexNumber: 138,
  name: "Placerias",
  types: ["herbivore", "armored"],
  adultStats: { hp: 125, attack: 95, defense: 105, speed: 45, stamina: 110 },
  growsAt: [20, 38],
  catchRate: 0.16,
  xpYield: 110,
  learnset: [
    [1, "horn-jab"],
    [1, "plate-bash"],
    [10, "fern-whip"],
    [16, "scute-ram"],
    [22, "herd-charge"],
    [30, "crest-slam"],
    [38, "club-swing"],
    [46, "stampede"],
  ],
  dex: {
    period: { unit: "triassic", part: "late", fromMa: 221, toMa: 210 },
    size: { kind: "length", meters: 3.5 },
    weightKg: 1000,
  },
  text: {
    en: {
      meaning: "Broad body",
      description:
        "A barrel of a beast with a horny beak and two tusks. Herds of them shoulder their way to the water holes in the dry season and won't give way to anything.",
      funFact:
        "A single quarry in Arizona held the bones of about forty Placerias together, perhaps a herd that died round a water hole as it dried up.",
    },
    fr: {
      meaning: "Corps large",
      description:
        "Un tonneau sur pattes, avec un bec corné et deux défenses. À la saison sèche, les troupeaux jouent des épaules jusqu'aux points d'eau et ne cèdent la place à personne.",
      funFact:
        "Une seule carrière de l'Arizona contenait les os d'une quarantaine de Placerias réunis, peut-être un troupeau mort autour d'un point d'eau en train de s'assécher.",
    },
  },
});

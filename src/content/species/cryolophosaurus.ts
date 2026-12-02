import { defineSpecies } from "./define";

export const cryolophosaurus = defineSpecies({
  id: "cryolophosaurus",
  dexNumber: 8,
  name: "Cryolophosaurus",
  types: ["predator", "iceAge"],
  adultStats: { hp: 75, attack: 95, defense: 65, speed: 75, stamina: 70 },
  growsAt: [20, 38],
  catchRate: 0.2,
  xpYield: 100,
  learnset: [
    [1, "snap-jaw"],
    [1, "frost-nip"],
    [12, "hailstone-hurl"],
    [18, "rending-claw"],
    [38, "glacier-crush"],
    [44, "pack-ambush"],
  ],
  dex: {
    period: { unit: "jurassic", part: "early", fromMa: 194, toMa: 188 },
    size: { kind: "length", meters: 6.5 },
    weightKg: 465,
  },
  text: {
    en: {
      meaning: "Frozen crest lizard",
      description:
        "Flares its curled crest before a hunt. Its breath leaves frost on the grass at dawn.",
      funFact:
        'Its curled head crest earned it the nickname "Elvisaurus". Its fossils were dug out of Antarctica\'s Mount Kirkpatrick, about 4,000 m above sea level.',
    },
    fr: {
      meaning: "Lézard à crête gelée",
      description:
        "Déploie sa crête recourbée avant de chasser. Son souffle laisse du givre sur l'herbe à l'aube.",
      funFact:
        "Sa crête recourbée lui a valu le surnom d'« Elvisaurus ». Ses fossiles ont été extraits du mont Kirkpatrick, en Antarctique, à environ 4 000 m d'altitude.",
    },
  },
});

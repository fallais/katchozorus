import { defineSpecies } from "./define";

export const kalligramma = defineSpecies({
  id: "kalligramma",
  dexNumber: 130,
  name: "Kalligramma",
  types: ["sky", "herbivore"],
  adultStats: { hp: 45, attack: 60, defense: 40, speed: 115, stamina: 85 },
  growsAt: [14, 30],
  catchRate: 0.45,
  xpYield: 50,
  learnset: [
    [1, "swoop"],
    [1, "horn-jab"],
    [9, "fern-whip"],
    [15, "talon-dive"],
    [21, "updraft-strike"],
    [28, "gale-wing"],
    [36, "thermal-plunge"],
    [45, "skyfall-strike"],
  ],
  dex: {
    period: { unit: "jurassic", part: null, fromMa: 165, toMa: 150 },
    size: { kind: "wingspan", meters: 0.16 },
    weightKg: 0.002,
  },
  text: {
    en: {
      meaning: "Beautiful line",
      description:
        "Comes out at dusk to sip the sweet drops that cone-flowers hold out at night. Flicked open, its wings stare back at whatever is hunting it with a pair of great dark eyes.",
      funFact:
        "Its wings had eyespots and were dusted with tiny scales, and it drank with a long tube of a mouth, just like a butterfly. Yet it was a lacewing, and it lived tens of millions of years before the first butterfly.",
    },
    fr: {
      meaning: "Belle ligne",
      description:
        "Sort au crépuscule pour boire les gouttes sucrées que les fleurs-cônes offrent la nuit. Quand il ouvre les ailes d'un coup, une paire de grands yeux sombres fixe celui qui le chasse.",
      funFact:
        "Ses ailes portaient des ocelles et une fine poudre d'écailles, et il buvait par une longue trompe, exactement comme un papillon. C'était pourtant un névroptère, et il a vécu des dizaines de millions d'années avant le premier papillon.",
    },
  },
});

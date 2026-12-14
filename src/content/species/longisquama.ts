import { defineSpecies } from "./define";

export const longisquama = defineSpecies({
  id: "longisquama",
  dexNumber: 149,
  name: "Longisquama",
  types: ["sky"],
  adultStats: { hp: 55, attack: 70, defense: 50, speed: 120, stamina: 75 },
  growsAt: [13, 28],
  catchRate: 0.4,
  xpYield: 46,
  learnset: [
    [1, "swoop"],
    [1, "snap-jaw"],
    [10, "talon-dive"],
    [16, "raking-bite"],
    [22, "updraft-strike"],
    [30, "gale-wing"],
    [38, "rending-claw"],
    [46, "thermal-plunge"],
  ],
  dex: {
    period: { unit: "triassic", part: "late", fromMa: 230, toMa: 225 },
    size: { kind: "length", meters: 0.15 },
    weightKg: 0.05,
  },
  text: {
    en: {
      meaning: "Long scale",
      description:
        "Darts along fern stems after insects and flicks up the tall plumes on its back when anything comes near.",
      funFact:
        "A single fossil from a lake bed in Kyrgyzstan shows a row of long, thin plumes on its back. Nobody yet agrees whether they were scales, early feathers or something else.",
    },
    fr: {
      meaning: "Longue écaille",
      description:
        "File le long des tiges de fougère après les insectes et dresse les hautes plumes de son dos dès qu'on approche.",
      funFact:
        "Un seul fossile, trouvé dans un ancien lac du Kirghizistan, montre une rangée de longues plumes fines sur son dos. Personne ne s'accorde encore : écailles, premières plumes, ou autre chose ?",
    },
  },
});

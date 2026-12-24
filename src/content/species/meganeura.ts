import { defineSpecies } from "./define";

export const meganeura = defineSpecies({
  id: "meganeura",
  dexNumber: 24,
  name: "Meganeura",
  types: ["sky", "swamp"],
  adultStats: { hp: 65, attack: 90, defense: 55, speed: 125, stamina: 80 },
  growsAt: [18, 35],
  catchRate: 0.2,
  xpYield: 70,
  learnset: [
    [1, "swoop"],
    [1, "mud-fling"],
    [10, "talon-dive"],
    [13, "hawking-dart"],
    [16, "updraft-strike"],
    [20, "reed-lash"],
    [25, "gale-wing"],
    [33, "thermal-plunge"],
    [46, "skyfall-strike"],
  ],
  dex: {
    period: { unit: "carboniferous", part: "late", fromMa: 305, toMa: 299 },
    size: { kind: "wingspan", meters: 0.7 },
    weightKg: 0.15,
  },
  text: {
    en: {
      meaning: "Large nerve",
      description:
        "Patrols the steaming fern forests on rattling wings, snatching smaller insects out of the air with its spiny legs.",
      funFact:
        "Meganeura was a griffinfly, an extinct cousin of dragonflies. Its fossils come from the coal mines of Commentry in central France.",
    },
    fr: {
      meaning: "Grande nervure",
      description:
        "Patrouille les forêts de fougères sur des ailes bruissantes et attrape au vol les petits insectes avec ses pattes épineuses.",
      funFact:
        "Meganeura était un méganisoptère, un cousin disparu des libellules. Ses fossiles proviennent des mines de charbon de Commentry, en France.",
    },
  },
});

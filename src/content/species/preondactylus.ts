import { defineSpecies } from "./define";

export const preondactylus = defineSpecies({
  id: "preondactylus",
  dexNumber: 153,
  name: "Preondactylus",
  types: ["sky"],
  adultStats: { hp: 52, attack: 74, defense: 44, speed: 112, stamina: 70 },
  growsAt: [13, 28],
  catchRate: 0.42,
  xpYield: 48,
  learnset: [
    [1, "swoop"],
    [1, "snap-jaw"],
    [9, "talon-dive"],
    [14, "raking-bite"],
    [20, "updraft-strike"],
    [28, "gale-wing"],
    [36, "rending-claw"],
    [44, "thermal-plunge"],
    [54, "skyfall-strike"],
  ],
  dex: {
    period: { unit: "triassic", part: "late", fromMa: 219, toMa: 210 },
    size: { kind: "wingspan", meters: 0.45 },
    weightKg: 0.1,
  },
  text: {
    en: {
      meaning: "From the Preone valley",
      description:
        "Nests on the cliff ledges above the highland streams, and drops off them after the insects that rise from the water at dusk.",
      funFact:
        "One of the oldest flying reptiles known, from the Italian Alps. One of its few fossils is a tangle of bones that a large fish seems to have swallowed and then coughed back up.",
    },
    fr: {
      meaning: "De la vallée de Preone",
      description:
        "Niche sur les corniches au-dessus des torrents des hautes terres, et s'en laisse tomber à la nuit tombante après les insectes qui montent de l'eau.",
      funFact:
        "L'un des plus anciens reptiles volants connus, trouvé dans les Alpes italiennes. L'un de ses rares fossiles est un paquet d'os qu'un gros poisson semble avoir avalé, puis recraché.",
    },
  },
});

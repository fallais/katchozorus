import { defineSpecies } from "./define";

export const eudimorphodon = defineSpecies({
  id: "eudimorphodon",
  dexNumber: 47,
  name: "Eudimorphodon",
  types: ["sky", "aquatic"],
  adultStats: { hp: 50, attack: 70, defense: 40, speed: 110, stamina: 70 },
  growsAt: [13, 28],
  catchRate: 0.45,
  xpYield: 45,
  learnset: [
    [1, "swoop"],
    [1, "fin-swipe"],
    [9, "talon-dive"],
    [12, "brine-spray"],
    [18, "updraft-strike"],
    [25, "gale-wing"],
    [34, "thermal-plunge"],
  ],
  dex: {
    period: { unit: "triassic", part: "late", fromMa: 210, toMa: 203 },
    size: { kind: "wingspan", meters: 1 },
    weightKg: 0.5,
  },
  text: {
    en: {
      meaning: "True two-form tooth",
      description:
        "Skims low over coastal lagoons, steering with the diamond vane on its tail before snatching a fish from the waves.",
      funFact:
        "Found near Bergamo, Italy, in 1973, it is one of the oldest known pterosaurs. Its small jaws held over a hundred teeth, many with several points.",
    },
    fr: {
      meaning: "Vraie dent à deux formes",
      description:
        "Rase les lagunes côtières en se dirigeant avec le losange au bout de sa queue, puis cueille un poisson dans les vagues.",
      funFact:
        "Découvert près de Bergame, en Italie, en 1973, c'est l'un des plus anciens ptérosaures connus. Ses petites mâchoires portaient plus de cent dents, souvent à plusieurs pointes.",
    },
  },
});

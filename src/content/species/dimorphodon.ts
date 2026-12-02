import { defineSpecies } from "./define";

export const dimorphodon = defineSpecies({
  id: "dimorphodon",
  dexNumber: 50,
  name: "Dimorphodon",
  types: ["sky", "predator"],
  adultStats: { hp: 55, attack: 80, defense: 45, speed: 95, stamina: 70 },
  growsAt: [13, 28],
  catchRate: 0.45,
  xpYield: 45,
  learnset: [
    [1, "swoop"],
    [1, "snap-jaw"],
    [9, "talon-dive"],
    [12, "raking-bite"],
    [18, "updraft-strike"],
    [25, "gale-wing"],
    [33, "thermal-plunge"],
  ],
  dex: {
    period: { unit: "jurassic", part: "early", fromMa: 199, toMa: 191 },
    size: { kind: "wingspan", meters: 1.45 },
    weightKg: 2,
  },
  text: {
    en: {
      meaning: "Two-form tooth",
      description:
        "Scrambles over sea cliffs on clawed hands and feet, then drops off the edge to snatch insects and lizards in its huge toothy jaws.",
      funFact:
        "The first Dimorphodon skeleton was found in 1828 at Lyme Regis, England, by the famous fossil hunter Mary Anning.",
    },
    fr: {
      meaning: "Dent à deux formes",
      description:
        "Escalade les falaises sur ses mains et ses pieds griffus, puis se laisse tomber pour happer insectes et lézards de sa grosse gueule dentée.",
      funFact:
        "Le premier squelette de Dimorphodon a été trouvé en 1828 à Lyme Regis, en Angleterre, par la célèbre chasseuse de fossiles Mary Anning.",
    },
  },
});

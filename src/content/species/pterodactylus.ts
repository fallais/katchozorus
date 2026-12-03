import { defineSpecies } from "./define";

export const pterodactylus = defineSpecies({
  id: "pterodactylus",
  dexNumber: 116,
  name: "Pterodactylus",
  types: ["sky"],
  adultStats: { hp: 55, attack: 65, defense: 45, speed: 110, stamina: 75 },
  growsAt: [14, 30],
  catchRate: 0.42,
  xpYield: 50,
  learnset: [
    [1, "swoop"],
    [1, "fin-swipe"],
    [10, "talon-dive"],
    [16, "updraft-strike"],
    [24, "gale-wing"],
    [34, "thermal-plunge"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 151, toMa: 148 },
    size: { kind: "wingspan", meters: 1 },
    weightKg: 1,
  },
  text: {
    en: {
      meaning: "Winged finger",
      description:
        "Circles over the herds in noisy flocks and drops onto the insects and small creatures their hooves kick up.",
      funFact:
        "The first pterosaur ever named. When Cosimo Collini described its fossil in 1784, he thought it was a sea animal that used its wings as paddles.",
    },
    fr: {
      meaning: "Doigt ailé",
      description:
        "Tournoie au-dessus des troupeaux en bandes bruyantes et fond sur les insectes et les petites créatures que soulèvent leurs pas.",
      funFact:
        "Le tout premier ptérosaure à avoir reçu un nom. Quand Cosimo Collini a décrit son fossile en 1784, il croyait que c'était un animal marin qui nageait avec ses ailes.",
    },
  },
});

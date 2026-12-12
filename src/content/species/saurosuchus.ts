import { defineSpecies } from "./define";

export const saurosuchus = defineSpecies({
  id: "saurosuchus",
  dexNumber: 136,
  name: "Saurosuchus",
  types: ["predator", "volcanic"],
  adultStats: { hp: 110, attack: 125, defense: 90, speed: 70, stamina: 100 },
  growsAt: [22, 42],
  catchRate: 0.08,
  xpYield: 120,
  learnset: [
    [1, "snap-jaw"],
    [1, "cinder-puff"],
    [10, "raking-bite"],
    [16, "ash-lash"],
    [22, "lunging-bite"],
    [30, "magma-spit"],
    [38, "pack-ambush"],
    [46, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "triassic", part: "late", fromMa: 231, toMa: 225 },
    size: { kind: "length", meters: 7 },
    weightKg: 500,
  },
  text: {
    en: {
      meaning: "Lizard crocodile",
      description:
        "The largest hunter of its valley. It walks on straight legs held under its body and follows its prey for days.",
      funFact:
        "The rocks Saurosuchus is found in are layered with volcanic ash, and dating that ash is how we know their age.",
    },
    fr: {
      meaning: "Crocodile lézard",
      description:
        "Le plus grand chasseur de sa vallée. Il marche sur des pattes droites, placées sous son corps, et suit ses proies pendant des jours.",
      funFact:
        "Les roches où l'on trouve le Saurosuchus sont entrecoupées de couches de cendre volcanique, et c'est en datant cette cendre qu'on connaît leur âge.",
    },
  },
});

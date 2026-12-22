import { defineSpecies } from "./define";

export const mononykus = defineSpecies({
  id: "mononykus",
  dexNumber: 159,
  name: "Mononykus",
  types: ["volcanic"],
  adultStats: { hp: 55, attack: 75, defense: 45, speed: 120, stamina: 70 },
  growsAt: [14, 30],
  catchRate: 0.35,
  xpYield: 56,
  learnset: [
    [1, "cinder-puff"],
    [8, "ash-lash"],
    [13, "raking-bite"],
    [18, "magma-spit"],
    [26, "lava-rush"],
    [35, "pyroclast"],
    [45, "caldera-burst"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 72, toMa: 68 },
    size: { kind: "length", meters: 1.2 },
    weightKg: 4,
  },
  text: {
    en: {
      meaning: "One claw",
      description:
        "Sprints across burning sand from one mound to the next, and breaks each open with the single big claw on its hand.",
      funFact:
        "It was first named Mononychus, but a beetle already had that name, so its spelling was changed the same year.",
    },
    fr: {
      meaning: "Une seule griffe",
      description:
        "File sur le sable brûlant d'un monticule à l'autre, et les ouvre de l'unique grande griffe de sa main.",
      funFact:
        "On l'a d'abord nommé Mononychus, mais un scarabée portait déjà ce nom : l'orthographe a été changée la même année.",
    },
  },
});

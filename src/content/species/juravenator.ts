import { defineSpecies } from "./define";

export const juravenator = defineSpecies({
  id: "juravenator",
  dexNumber: 123,
  name: "Juravenator",
  types: ["predator"],
  adultStats: { hp: 55, attack: 85, defense: 45, speed: 115, stamina: 75 },
  growsAt: [16, 30],
  catchRate: 0.36,
  xpYield: 60,
  learnset: [
    [1, "snap-jaw"],
    [1, "fin-swipe"],
    [10, "raking-bite"],
    [16, "rending-claw"],
    [24, "brine-spray"],
    [30, "lunging-bite"],
    [40, "pack-ambush"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 152, toMa: 151 },
    size: { kind: "length", meters: 0.8 },
    weightKg: 0.5,
  },
  text: {
    en: {
      meaning: "Jura hunter",
      description:
        "Comes out along the lagoon's edge when the light goes. Its huge eyes catch the shine of a fish in the shallows from far away, and it strikes before the ripple fades.",
      funFact:
        "Only one Juravenator has ever been found, a youngster, so nobody knows how big the adults grew. Patches of its scaly skin are still pressed into the stone.",
    },
    fr: {
      meaning: "Chasseur du Jura",
      description:
        "Sort au bord de la lagune quand la lumière baisse. Ses yeux immenses repèrent de loin l'éclat d'un poisson dans les hauts-fonds, et il frappe avant que les rides de l'eau ne s'effacent.",
      funFact:
        "On n'a jamais trouvé qu'un seul Juravenator, un jeune : personne ne sait donc quelle taille atteignaient les adultes. Des morceaux de sa peau écailleuse sont encore imprimés dans la pierre.",
    },
  },
});

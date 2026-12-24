import { defineSpecies } from "./define";

export const compsognathus = defineSpecies({
  id: "compsognathus",
  dexNumber: 4,
  name: "Compsognathus",
  types: ["predator"],
  adultStats: { hp: 45, attack: 60, defense: 40, speed: 100, stamina: 65 },
  growsAt: [12, 26],
  catchRate: 0.6,
  xpYield: 40,
  learnset: [
    [1, "snap-jaw"],
    [7, "mud-fling"],
    [10, "darting-nip"],
    [14, "rending-claw"],
    [30, "pack-ambush"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 151, toMa: 150 },
    size: { kind: "length", meters: 1 },
    weightKg: 3,
  },
  text: {
    en: {
      meaning: "Elegant jaw",
      description:
        "Darts through tall grass in quick zigzags, snapping at anything small enough to swallow.",
      funFact:
        "One Compsognathus fossil still holds its last meal: a small, fast lizard called Bavarisaurus, swallowed whole.",
    },
    fr: {
      meaning: "Mâchoire élégante",
      description:
        "File dans les hautes herbes en zigzags rapides et happe tout ce qui est assez petit pour être avalé.",
      funFact:
        "Un fossile de Compsognathus contient encore son dernier repas : un petit lézard rapide, Bavarisaurus, avalé tout entier.",
    },
  },
});

import { defineSpecies } from "./define";

export const sarcosuchus = defineSpecies({
  id: "sarcosuchus",
  dexNumber: 68,
  name: "Sarcosuchus",
  types: ["swamp", "predator"],
  adultStats: { hp: 115, attack: 110, defense: 100, speed: 45, stamina: 105 },
  growsAt: [22, 42],
  catchRate: 0.08,
  xpYield: 115,
  learnset: [
    [1, "mud-fling"],
    [1, "snap-jaw"],
    [10, "raking-bite"],
    [16, "reed-lash"],
    [24, "mire-grip"],
    [30, "lunging-bite"],
    [36, "bog-surge"],
    [48, "fen-deluge"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "early", fromMa: 133, toMa: 112 },
    size: { kind: "length", meters: 11 },
    weightKg: 8000,
  },
  text: {
    en: {
      meaning: "Flesh crocodile",
      description:
        "Lies like a drifting log in muddy rivers, only its eyes and the bulb on its snout showing, until something wades too close.",
      funFact:
        "The tip of its snout carried a large bony bulb, the bulla. Its purpose is still unknown: it may have helped it call or show off.",
    },
    fr: {
      meaning: "Crocodile de chair",
      description:
        "Flotte comme un tronc dans les rivières boueuses, seuls ses yeux et le bulbe de son museau dépassant, jusqu'à ce qu'une proie approche.",
      funFact:
        "Le bout de son museau portait un gros bulbe osseux, la bulla. Son rôle reste inconnu : il servait peut-être à appeler ou à parader.",
    },
  },
});

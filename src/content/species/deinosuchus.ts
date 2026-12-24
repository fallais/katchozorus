import { defineSpecies } from "./define";

export const deinosuchus = defineSpecies({
  id: "deinosuchus",
  dexNumber: 89,
  name: "Deinosuchus",
  types: ["swamp", "armored"],
  adultStats: { hp: 115, attack: 110, defense: 110, speed: 45, stamina: 100 },
  growsAt: [22, 42],
  catchRate: 0.07,
  xpYield: 120,
  learnset: [
    [1, "mud-fling"],
    [1, "plate-bash"],
    [10, "peat-toss"],
    [16, "reed-lash"],
    [24, "mire-grip"],
    [28, "lunging-bite"],
    [32, "death-roll"],
    [36, "bog-surge"],
    [48, "fen-deluge"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 82, toMa: 73 },
    size: { kind: "length", meters: 10 },
    weightKg: 4000,
  },
  text: {
    en: {
      meaning: "Terrible crocodile",
      description:
        "Lies like a mossy log in coastal swamps for days, then explodes from the water to drag drinking dinosaurs under.",
      funFact:
        "Several dinosaur bones, including hadrosaur vertebrae, carry Deinosuchus tooth marks, showing this giant crocodilian fed on dinosaurs.",
    },
    fr: {
      meaning: "Crocodile terrible",
      description:
        "Reste des jours immobile comme un tronc moussu dans les marais côtiers, puis surgit pour entraîner sous l'eau les dinosaures venus boire.",
      funFact:
        "Plusieurs os de dinosaures, dont des vertèbres d'hadrosaures, portent des traces de dents de Deinosuchus : ce crocodilien géant se nourrissait de dinosaures.",
    },
  },
});

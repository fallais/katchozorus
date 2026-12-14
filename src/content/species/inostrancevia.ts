import { defineSpecies } from "./define";

export const inostrancevia = defineSpecies({
  id: "inostrancevia",
  dexNumber: 146,
  name: "Inostrancevia",
  types: ["predator", "volcanic"],
  adultStats: { hp: 115, attack: 130, defense: 85, speed: 85, stamina: 100 },
  growsAt: [22, 42],
  catchRate: 0.06,
  xpYield: 128,
  learnset: [
    [1, "snap-jaw"],
    [1, "cinder-puff"],
    [10, "raking-bite"],
    [16, "ash-lash"],
    [22, "rending-claw"],
    [30, "lunging-bite"],
    [38, "lava-rush"],
    [46, "apex-frenzy"],
    [54, "pyroclast"],
  ],
  dex: {
    period: { unit: "permian", part: "late", fromMa: 259, toMa: 252 },
    size: { kind: "length", meters: 3.5 },
    weightKg: 300,
  },
  text: {
    en: {
      meaning: "Inostrantsev's one",
      description:
        "Lies up among hot rocks through the day and hunts at the springs at dusk. Nothing else in the old world bites as hard, and it knows it.",
      funFact:
        "Its upper fangs were about 15 cm long, sabres that slid down outside its lower jaw. It was the biggest hunter of its time, millions of years before the first dinosaurs.",
    },
    fr: {
      meaning: "Celui d'Inostrantsev",
      description:
        "Reste couché parmi les roches chaudes le jour et chasse aux sources au crépuscule. Rien d'autre dans le vieux monde ne mord aussi fort, et il le sait.",
      funFact:
        "Ses crocs supérieurs mesuraient environ 15 cm, des sabres qui descendaient le long de sa mâchoire inférieure. C'était le plus grand chasseur de son temps, des millions d'années avant les premiers dinosaures.",
    },
  },
});

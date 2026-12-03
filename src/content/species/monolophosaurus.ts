import { defineSpecies } from "./define";

export const monolophosaurus = defineSpecies({
  id: "monolophosaurus",
  dexNumber: 121,
  name: "Monolophosaurus",
  types: ["predator", "volcanic"],
  adultStats: { hp: 85, attack: 105, defense: 65, speed: 90, stamina: 85 },
  growsAt: [20, 38],
  catchRate: 0.14,
  xpYield: 92,
  learnset: [
    [1, "snap-jaw"],
    [1, "cinder-puff"],
    [10, "raking-bite"],
    [16, "ash-lash"],
    [22, "rending-claw"],
    [30, "lunging-bite"],
    [38, "lava-rush"],
    [48, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "jurassic", part: "middle", fromMa: 167, toMa: 161 },
    size: { kind: "length", meters: 5.5 },
    weightKg: 475,
  },
  text: {
    en: {
      meaning: "Single-crested lizard",
      description:
        "Basks on sun-warmed granite above the hot springs, and booms through the hollow crest on its snout to claim its ridge.",
      funFact:
        "Its single crest ran along the top of its snout and was hollow inside, linked to the airways of its nose. It was probably used for display.",
    },
    fr: {
      meaning: "Lézard à une crête",
      description:
        "Se chauffe sur le granite au-dessus des sources chaudes et lance des appels sourds par la crête creuse de son museau pour revendiquer sa crête rocheuse.",
      funFact:
        "Son unique crête courait sur le dessus du museau et était creuse, reliée aux voies respiratoires du nez. Elle servait probablement à parader.",
    },
  },
});

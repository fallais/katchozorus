import { defineSpecies } from "./define";

export const allosaurus = defineSpecies({
  id: "allosaurus",
  dexNumber: 56,
  name: "Allosaurus",
  types: ["predator", "volcanic"],
  adultStats: { hp: 95, attack: 120, defense: 75, speed: 90, stamina: 95 },
  growsAt: [22, 42],
  catchRate: 0.08,
  xpYield: 120,
  learnset: [
    [1, "snap-jaw"],
    [1, "cinder-puff"],
    [10, "ash-lash"],
    [16, "rending-claw"],
    [24, "lava-rush"],
    [29, "hatchet-bite"],
    [34, "pack-ambush"],
    [48, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 155, toMa: 145 },
    size: { kind: "length", meters: 8.5 },
    weightKg: 1700,
  },
  text: {
    en: {
      meaning: "Different lizard",
      description:
        "Patrols ash-dusted plains near smoking vents, slashing at big prey with its upper jaw like a hatchet.",
      funFact:
        'A nearly complete skeleton nicknamed "Big Al", found in Wyoming in 1991, shows many broken bones and infections that the animal lived with.',
    },
    fr: {
      meaning: "Lézard différent",
      description:
        "Patrouille les plaines couvertes de cendres près des fumerolles et frappe ses grandes proies de sa mâchoire supérieure, comme une hache.",
      funFact:
        "Un squelette presque complet surnommé « Big Al », trouvé dans le Wyoming en 1991, montre de nombreuses fractures et infections avec lesquelles l'animal a vécu.",
    },
  },
});

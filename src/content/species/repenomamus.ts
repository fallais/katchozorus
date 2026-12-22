import { defineSpecies } from "./define";

export const repenomamus = defineSpecies({
  id: "repenomamus",
  dexNumber: 157,
  name: "Repenomamus",
  types: ["predator"],
  adultStats: { hp: 65, attack: 80, defense: 55, speed: 75, stamina: 75 },
  growsAt: [13, 28],
  catchRate: 0.4,
  xpYield: 50,
  learnset: [
    [1, "snap-jaw"],
    [8, "raking-bite"],
    [12, "mud-fling"],
    [17, "rending-claw"],
    [25, "lunging-bite"],
    [34, "pack-ambush"],
    [44, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "early", fromMa: 125, toMa: 123 },
    size: { kind: "length", meters: 1 },
    weightKg: 13,
  },
  text: {
    en: {
      meaning: "Reptile mammal",
      description:
        "Noses along the forest floor at dusk like a badger, and will not let go of anything it has bitten.",
      funFact:
        "One was found with a young Psittacosaurus in its stomach, proof that some mammals ate dinosaurs.",
    },
    fr: {
      meaning: "Mammifère reptile",
      description:
        "Fouille le sol de la forêt au crépuscule, comme un blaireau, et ne lâche jamais ce qu'il a mordu.",
      funFact:
        "On en a trouvé un avec un jeune Psittacosaurus dans l'estomac : la preuve que certains mammifères mangeaient des dinosaures.",
    },
  },
});

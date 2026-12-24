import { defineSpecies } from "./define";

export const tyrannosaurus = defineSpecies({
  id: "tyrannosaurus",
  dexNumber: 81,
  name: "Tyrannosaurus",
  types: ["predator", "volcanic"],
  adultStats: { hp: 120, attack: 130, defense: 95, speed: 70, stamina: 115 },
  growsAt: [28, 50],
  catchRate: 0.02,
  xpYield: 180,
  learnset: [
    [1, "snap-jaw"],
    [1, "cinder-puff"],
    [10, "raking-bite"],
    [17, "magma-spit"],
    [25, "lunging-bite"],
    [33, "pyroclast"],
    [40, "bone-crusher"],
    [46, "apex-frenzy"],
    [54, "caldera-burst"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 68, toMa: 66 },
    size: { kind: "length", meters: 12 },
    weightKg: 8400,
  },
  text: {
    en: {
      meaning: "Tyrant lizard",
      description:
        "Rules the scorched lowlands below the volcanoes, crushing bone with every bite while its tiny arms hang almost forgotten.",
      funFact:
        "Its bite was one of the most powerful of any land animal ever, and a huge fossil dropping attributed to it is packed with crushed bone.",
    },
    fr: {
      meaning: "Lézard tyran",
      description:
        "Règne sur les plaines brûlées au pied des volcans, broyant les os à chaque morsure tandis que ses bras minuscules pendent, presque oubliés.",
      funFact:
        "Sa morsure comptait parmi les plus puissantes de tous les animaux terrestres, et un énorme excrément fossile qu'on lui attribue est rempli d'os broyés.",
    },
  },
});

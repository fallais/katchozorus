import { defineSpecies } from "./define";

export const limusaurus = defineSpecies({
  id: "limusaurus",
  dexNumber: 122,
  name: "Limusaurus",
  types: ["herbivore", "swamp"],
  adultStats: { hp: 65, attack: 70, defense: 55, speed: 100, stamina: 85 },
  growsAt: [14, 22],
  catchRate: 0.34,
  xpYield: 58,
  learnset: [
    [1, "snap-jaw"],
    [1, "mud-fling"],
    [8, "raking-bite"],
    [14, "peat-toss"],
    [22, "fern-whip"],
    [28, "herd-charge"],
    [34, "mire-grip"],
    [42, "stampede"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 161, toMa: 158 },
    size: { kind: "length", meters: 1.7 },
    weightKg: 15,
  },
  text: {
    en: {
      meaning: "Mud lizard",
      description:
        "Young ones snap at beetles and lizards with a mouth full of tiny teeth. Grown ones have a bare beak and graze along the mire's edge, stepping lightly where heavier creatures sink.",
      funFact:
        "Young Limusaurus had teeth, but the adults had none: they lost them as they grew. It is the first dinosaur known to have changed like this. Several were found stuck together in ancient mud pits.",
    },
    fr: {
      meaning: "Lézard de la boue",
      description:
        "Les jeunes happent scarabées et lézards d'une bouche pleine de petites dents. Les adultes n'ont plus qu'un bec nu et broutent au bord des tourbières, d'un pas léger là où les créatures plus lourdes s'enlisent.",
      funFact:
        "Les jeunes Limusaurus avaient des dents, mais pas les adultes : ils les perdaient en grandissant. C'est le premier dinosaure connu à avoir changé ainsi. Plusieurs ont été trouvés pris ensemble dans d'anciens trous de boue.",
    },
  },
});

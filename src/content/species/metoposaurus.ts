import { defineSpecies } from "./define";

export const metoposaurus = defineSpecies({
  id: "metoposaurus",
  dexNumber: 140,
  name: "Metoposaurus",
  types: ["swamp", "aquatic"],
  adultStats: { hp: 115, attack: 100, defense: 90, speed: 45, stamina: 110 },
  growsAt: [20, 38],
  catchRate: 0.16,
  xpYield: 108,
  learnset: [
    [1, "mud-fling"],
    [1, "fin-swipe"],
    [10, "peat-toss"],
    [16, "brine-spray"],
    [22, "mire-grip"],
    [30, "riptide"],
    [38, "bog-surge"],
    [46, "fen-deluge"],
  ],
  dex: {
    period: { unit: "triassic", part: "late", fromMa: 228, toMa: 216 },
    size: { kind: "length", meters: 2 },
    weightKg: 150,
  },
  text: {
    en: {
      meaning: "Forehead lizard",
      description:
        "Lies on the bottom of shallow pools with its flat head pressed into the mud, and snaps up anything that swims over it. In a drought, whole crowds of them pack into the last wet mud together.",
      funFact:
        "A single bed of rock in the Algarve, in Portugal, holds hundreds of Metoposaurus, perhaps a whole lake's worth that died when its water dried up.",
    },
    fr: {
      meaning: "Lézard front",
      description:
        "Se couche au fond des mares, sa tête plate enfoncée dans la vase, et happe tout ce qui nage au-dessus. Pendant les sécheresses, des foules entières s'entassent ensemble dans la dernière boue humide.",
      funFact:
        "Une seule couche de roche de l'Algarve, au Portugal, contient des centaines de Metoposaurus, peut-être tout un lac de ces bêtes, mortes quand son eau s'est asséchée.",
    },
  },
});

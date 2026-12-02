import { defineSpecies } from "./define";

export const cladoselache = defineSpecies({
  id: "cladoselache",
  dexNumber: 19,
  name: "Cladoselache",
  types: ["aquatic", "predator"],
  adultStats: { hp: 70, attack: 95, defense: 55, speed: 115, stamina: 80 },
  growsAt: [17, 34],
  catchRate: 0.22,
  xpYield: 70,
  learnset: [
    [1, "fin-swipe"],
    [1, "snap-jaw"],
    [9, "brine-spray"],
    [15, "rending-claw"],
    [22, "undertow"],
    [32, "pack-ambush"],
    [44, "abyssal-maw"],
  ],
  dex: {
    period: { unit: "devonian", part: "late", fromMa: 370, toMa: 359 },
    size: { kind: "length", meters: 1.8 },
    weightKg: 25,
  },
  text: {
    en: {
      meaning: "Branch shark",
      description:
        "Cuts through open water in sudden bursts of speed, its spined fins slicing the surface as it closes in.",
      funFact:
        "Some fossils still hold small fish in the stomach, swallowed tail first, a sign that it chased down fast prey.",
    },
    fr: {
      meaning: "Requin à branches",
      description:
        "Fend l'eau libre en brusques accélérations, ses nageoires épineuses tranchant la surface quand il fond sur sa proie.",
      funFact:
        "Certains fossiles contiennent encore de petits poissons avalés par la queue, signe qu'il poursuivait des proies rapides.",
    },
  },
});

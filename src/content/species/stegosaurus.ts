import { defineSpecies } from "./define";

export const stegosaurus = defineSpecies({
  id: "stegosaurus",
  dexNumber: 1,
  name: "Stegosaurus",
  types: ["volcanic", "armored"],
  adultStats: { hp: 90, attack: 85, defense: 105, speed: 50, stamina: 90 },
  growsAt: [16, 34],
  catchRate: 0.12,
  xpYield: 64,
  learnset: [
    [1, "plate-bash"],
    [1, "cinder-puff"],
    [10, "magma-spit"],
    [16, "club-swing"],
    [22, "tail-spikes"],
    [28, "pyroclast"],
    [40, "spiked-roll"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 155, toMa: 145 },
    size: { kind: "length", meters: 9 },
    weightKg: 5000,
  },
  text: {
    en: {
      meaning: "Roof lizard",
      description:
        "Browses low ferns with its head near the ground while its tall back plates soak up the morning sun.",
      funFact:
        'The four tail spikes of Stegosaurus are nicknamed the "thagomizer", a word from a 1982 Far Side cartoon that paleontologists later adopted.',
    },
    fr: {
      meaning: "Lézard à toit",
      description:
        "Broute les fougères basses, la tête près du sol, pendant que ses hautes plaques dorsales captent le soleil du matin.",
      funFact:
        "Les quatre pointes de sa queue sont surnommées « thagomizer », un mot né d'une bande dessinée de 1982 que les paléontologues ont fini par adopter.",
    },
  },
});

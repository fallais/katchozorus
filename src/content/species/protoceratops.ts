import { defineSpecies } from "./define";

export const protoceratops = defineSpecies({
  id: "protoceratops",
  dexNumber: 6,
  name: "Protoceratops",
  types: ["herbivore"],
  adultStats: { hp: 70, attack: 65, defense: 85, speed: 50, stamina: 70 },
  growsAt: [15, 30],
  catchRate: 0.5,
  xpYield: 55,
  learnset: [
    [1, "horn-jab"],
    [6, "plate-bash"],
    [10, "nest-guard"],
    [14, "herd-charge"],
    [30, "stampede"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 75, toMa: 71 },
    size: { kind: "length", meters: 1.8 },
    weightKg: 85,
  },
  text: {
    en: {
      meaning: "First horned face",
      description:
        "Stubborn and sturdy. It plants its feet and shoves back with its bony frill when threatened.",
      funFact:
        'The famous "Fighting Dinosaurs" fossil shows a Protoceratops locked in combat with a Velociraptor, both buried in an instant, probably by a collapsing sand dune.',
    },
    fr: {
      meaning: "Première face à cornes",
      description:
        "Têtu et robuste. Menacé, il se campe sur ses pattes et repousse l'adversaire avec sa collerette osseuse.",
      funFact:
        "Le célèbre fossile des « dinosaures combattants » montre un Protoceratops aux prises avec un Velociraptor, ensevelis d'un coup, sans doute par l'effondrement d'une dune.",
    },
  },
});

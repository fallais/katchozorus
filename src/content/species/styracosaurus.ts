import { defineSpecies } from "./define";

export const styracosaurus = defineSpecies({
  id: "styracosaurus",
  dexNumber: 80,
  name: "Styracosaurus",
  types: ["armored", "herbivore"],
  adultStats: { hp: 90, attack: 95, defense: 100, speed: 60, stamina: 85 },
  growsAt: [19, 36],
  catchRate: 0.18,
  xpYield: 80,
  learnset: [
    [1, "plate-bash"],
    [1, "horn-jab"],
    [9, "scute-ram"],
    [16, "herd-charge"],
    [23, "fortress-slam"],
    [31, "spiked-roll"],
    [37, "stampede"],
    [48, "bastion-quake"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 76, toMa: 75 },
    size: { kind: "length", meters: 5.5 },
    weightKg: 2700,
  },
  text: {
    en: {
      meaning: "Spiked lizard",
      description:
        "Shakes its spiked frill and lowers its long nose horn at intruders, a warning display that usually ends a fight before it starts.",
      funFact:
        "Its frill carried four to six spikes up to about half a meter long, and its single nose horn was nearly 60 cm long.",
    },
    fr: {
      meaning: "Lézard à épines",
      description:
        "Secoue sa collerette hérissée et pointe sa longue corne nasale vers les intrus, une menace qui suffit souvent à éviter le combat.",
      funFact:
        "Sa collerette portait de quatre à six pointes atteignant un demi-mètre, et sa corne nasale unique mesurait près de 60 cm.",
    },
  },
});

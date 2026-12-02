import { defineSpecies } from "./define";

export const troodon = defineSpecies({
  id: "troodon",
  dexNumber: 90,
  name: "Troodon",
  types: ["predator", "iceAge"],
  adultStats: { hp: 55, attack: 75, defense: 45, speed: 105, stamina: 70 },
  growsAt: [14, 30],
  catchRate: 0.42,
  xpYield: 50,
  learnset: [
    [1, "snap-jaw"],
    [1, "frost-nip"],
    [8, "raking-bite"],
    [12, "rime-bite"],
    [16, "rending-claw"],
    [20, "hailstone-hurl"],
    [26, "lunging-bite"],
    [34, "glacier-crush"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 77, toMa: 75 },
    size: { kind: "length", meters: 2.4 },
    weightKg: 50,
  },
  text: {
    en: {
      meaning: "Wounding tooth",
      description:
        "Hunts through long polar twilight, its huge eyes catching every scurry of small prey in the snowy undergrowth.",
      funFact:
        "Compared with its body size, Troodon had one of the largest brains of any known dinosaur. Its eyes also faced partly forward, giving it good depth vision.",
    },
    fr: {
      meaning: "Dent qui blesse",
      description:
        "Chasse dans la longue pénombre polaire, ses grands yeux repérant la moindre petite proie qui file dans les sous-bois enneigés.",
      funFact:
        "Par rapport à sa taille, Troodon avait l'un des plus gros cerveaux connus chez les dinosaures. Ses yeux, tournés en partie vers l'avant, lui donnaient une bonne vision du relief.",
    },
  },
});

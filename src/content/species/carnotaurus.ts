import { defineSpecies } from "./define";

export const carnotaurus = defineSpecies({
  id: "carnotaurus",
  dexNumber: 85,
  name: "Carnotaurus",
  types: ["predator"],
  adultStats: { hp: 80, attack: 105, defense: 60, speed: 110, stamina: 75 },
  growsAt: [18, 35],
  catchRate: 0.2,
  xpYield: 76,
  learnset: [
    [1, "snap-jaw"],
    [6, "horn-jab"],
    [10, "raking-bite"],
    [16, "rending-claw"],
    [20, "bull-rush"],
    [24, "lunging-bite"],
    [34, "pack-ambush"],
    [46, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 72, toMa: 69 },
    size: { kind: "length", meters: 7.5 },
    weightKg: 1500,
  },
  text: {
    en: {
      meaning: "Meat-eating bull",
      description:
        "Sprints across open plains on long legs, lowering its horned head to butt rivals while its stubby arms twitch uselessly.",
      funFact:
        "The only known skeleton, found in Patagonia in 1984, kept large patches of skin impressions: small scales studded with bigger cone-shaped ones.",
    },
    fr: {
      meaning: "Taureau carnivore",
      description:
        "Fonce à travers les plaines sur ses longues pattes et charge ses rivaux tête baissée, ses minuscules bras gigotant dans le vide.",
      funFact:
        "Le seul squelette connu, découvert en Patagonie en 1984, a conservé de grandes empreintes de peau : de petites écailles parsemées d'écailles coniques plus grosses.",
    },
  },
});

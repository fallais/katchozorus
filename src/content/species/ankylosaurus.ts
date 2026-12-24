import { defineSpecies } from "./define";

export const ankylosaurus = defineSpecies({
  id: "ankylosaurus",
  dexNumber: 7,
  name: "Ankylosaurus",
  types: ["armored"],
  adultStats: { hp: 80, attack: 75, defense: 130, speed: 30, stamina: 75 },
  growsAt: [22, 40],
  catchRate: 0.15,
  xpYield: 110,
  learnset: [
    [1, "plate-bash"],
    [1, "horn-jab"],
    [12, "club-swing"],
    [18, "shin-breaker"],
    [24, "herd-charge"],
    [40, "spiked-roll"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 68, toMa: 66 },
    size: { kind: "length", meters: 7 },
    weightKg: 6000,
  },
  text: {
    en: {
      meaning: "Fused lizard",
      description: "Slow and unbothered. Predators that get too close learn to respect the tail.",
      funFact:
        "Its tail club was made of fused bony plates, and locked tail bones stiffened the tail so the whole thing swung like a sledgehammer.",
    },
    fr: {
      meaning: "Lézard soudé",
      description:
        "Lent et imperturbable. Les prédateurs qui s'approchent trop apprennent vite à respecter sa queue.",
      funFact:
        "Sa massue caudale était faite de plaques osseuses soudées, et des vertèbres verrouillées rigidifiaient la queue pour qu'elle frappe comme une masse.",
    },
  },
});

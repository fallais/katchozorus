import { defineSpecies } from "./define";

export const mastodonsaurus = defineSpecies({
  id: "mastodonsaurus",
  dexNumber: 36,
  name: "Mastodonsaurus",
  types: ["aquatic", "predator"],
  adultStats: { hp: 115, attack: 110, defense: 85, speed: 40, stamina: 105 },
  growsAt: [22, 40],
  catchRate: 0.08,
  xpYield: 110,
  learnset: [
    [1, "fin-swipe"],
    [1, "snap-jaw"],
    [10, "brine-spray"],
    [16, "rending-claw"],
    [24, "riptide"],
    [34, "undertow"],
    [46, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "triassic", part: "middle", fromMa: 242, toMa: 237 },
    size: { kind: "length", meters: 6 },
    weightKg: 1000,
  },
  text: {
    en: {
      meaning: "Nipple-tooth lizard",
      description:
        "Lies flat in the mud of murky lagoons with only its eyes showing, then flings open its enormous jaws.",
      funFact:
        "Mastodonsaurus was an amphibian, not a reptile. Two big fangs at the tip of its lower jaw slotted into holes in the top of its snout when it shut its mouth.",
    },
    fr: {
      meaning: "Lézard aux dents en mamelon",
      description:
        "Reste plaqué dans la vase des lagunes troubles, seuls les yeux dépassant, puis ouvre d'un coup son énorme gueule.",
      funFact:
        "Le Mastodonsaurus était un amphibien, pas un reptile. Bouche fermée, deux gros crocs du bout de sa mâchoire inférieure se logeaient dans des trous sur le dessus de son museau.",
    },
  },
});

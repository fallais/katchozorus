import { defineSpecies } from "./define";

export const machimosaurus = defineSpecies({
  id: "machimosaurus",
  dexNumber: 124,
  name: "Machimosaurus",
  types: ["aquatic", "armored"],
  adultStats: { hp: 105, attack: 95, defense: 110, speed: 45, stamina: 90 },
  growsAt: [20, 38],
  catchRate: 0.16,
  xpYield: 88,
  learnset: [
    [1, "fin-swipe"],
    [1, "plate-bash"],
    [10, "brine-spray"],
    [16, "scute-ram"],
    [22, "riptide"],
    [28, "club-swing"],
    [36, "undertow"],
    [46, "fortress-slam"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 157, toMa: 145 },
    size: { kind: "length", meters: 7 },
    weightKg: 3000,
  },
  text: {
    en: {
      meaning: "Fighting lizard",
      description:
        "Lies in the warm channels between the islets with only its eyes above the water. It cracks shells the way others crack nuts, and the crunch carries across the whole lagoon.",
      funFact:
        "Its teeth were blunt and rounded, made for crushing rather than slicing. Fossil turtle shells from the same rocks still carry its bite marks.",
    },
    fr: {
      meaning: "Lézard combattant",
      description:
        "Repose dans les chenaux tièdes entre les îlots, seuls les yeux hors de l'eau. Il casse les carapaces comme d'autres cassent des noix, et le craquement porte sur toute la lagune.",
      funFact:
        "Ses dents étaient émoussées et arrondies, faites pour broyer plutôt que pour trancher. Des carapaces de tortues fossiles trouvées dans les mêmes roches portent encore ses morsures.",
    },
  },
});

import { describe, expect, it } from "vitest";
import { createCreature } from "../creature/creature";
import {
  constantRng,
  EXHAUSTED_MOVE,
  makeCatalog,
  makeMove,
  makeSpecies,
} from "../testing/fixtures";
import { chooseWildMove } from "./wildAi";

const strong = makeMove({ id: "strong", type: "herbivore", power: 80, staminaCost: 5 });
const resisted = makeMove({ id: "resisted", type: "predator", power: 80, staminaCost: 5 });
const wildSpecies = makeSpecies({
  id: "wild",
  types: ["sky"],
  learnset: [
    { level: 1, moveId: "resisted" },
    { level: 1, moveId: "strong" },
  ],
});
const targetSpecies = makeSpecies({ id: "target", types: ["predator"] });
const catalog = makeCatalog({ species: [wildSpecies, targetSpecies], moves: [strong, resisted] });
const wild = createCreature({ uid: "w", species: wildSpecies, level: 5, originalTrainerId: "x" });
const target = createCreature({
  uid: "t",
  species: targetSpecies,
  level: 5,
  originalTrainerId: "x",
});

describe("chooseWildMove", () => {
  it("favours moves the target is weak to", () => {
    // Herbivore beats predator (×2) while predator-on-predator is neutral: weights 160 vs 80.
    expect(chooseWildMove(wild, target, catalog, constantRng(0.4))).toBe("strong");
    expect(chooseWildMove(wild, target, catalog, constantRng(0.2))).toBe("resisted");
  });

  it("falls back to the exhausted move without stamina", () => {
    expect(chooseWildMove({ ...wild, stamina: 0 }, target, catalog, constantRng(0.5))).toBe(
      EXHAUSTED_MOVE.id,
    );
  });
});

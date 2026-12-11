import { describe, expect, it } from "vitest";
import { startSetBattle, startWildBattle, type BattleState } from "@/domain/battle/battle";
import { createCreature, statsOf, type Creature } from "@/domain/creature/creature";
import type { Item } from "@/domain/item/item";
import { makeCatalog, makeMove, makeSpecies } from "@/domain/testing/fixtures";
import { chooseAction, FIGHTER, leadWith } from "./battlePolicy";

const bite = makeMove({ id: "bite", type: "predator", power: 40 });
const splash = makeMove({ id: "splash", type: "aquatic", power: 40 });
const nibble = makeMove({ id: "nibble", type: null, power: 5, staminaCost: 1 });
const salve: Item = { id: "salve", price: 10, effect: { kind: "restoreHp", amount: 20 } };
const poultice: Item = { id: "poultice", price: 30, effect: { kind: "restoreHp", amount: 80 } };
const lure: Item = { id: "lure", price: 10, effect: { kind: "lure", bonus: 1 } };
const greatLure: Item = { id: "great-lure", price: 30, effect: { kind: "lure", bonus: 1.5 } };

const hunter = makeSpecies({
  id: "hunter",
  types: ["predator"],
  learnset: [
    { level: 1, moveId: "bite" },
    { level: 1, moveId: "splash" },
    { level: 1, moveId: "nibble" },
  ],
});
const swimmer = makeSpecies({
  id: "swimmer",
  types: ["aquatic"],
  learnset: [{ level: 1, moveId: "splash" }],
});
const grazer = makeSpecies({
  id: "grazer",
  types: ["herbivore"],
  learnset: [{ level: 1, moveId: "bite" }],
});
const catalog = makeCatalog({
  species: [hunter, swimmer, grazer],
  moves: [bite, splash, nibble],
  items: [salve, poultice, lure, greatLure],
});

const creature = (speciesId: string, level: number, uid: string): Creature =>
  createCreature({ uid, species: catalog.species(speciesId), level, originalTrainerId: "t" });

const battle = (
  party: readonly Creature[],
  wild: Creature,
  inventory: Readonly<Record<string, number>> = {},
): BattleState => startWildBattle({ trainerId: "t", party, inventory, wild });

describe("chooseAction", () => {
  it("picks the move that hits hardest after type matchups", () => {
    const state = battle([creature("hunter", 10, "a")], creature("grazer", 10, "w"));
    expect(chooseAction(state, catalog, FIGHTER)).toEqual({ kind: "fight", moveId: "bite" });
  });

  it("heals with the smallest salve that closes the wound once HP runs low", () => {
    const lead = creature("hunter", 10, "a");
    const maxHp = statsOf(lead, hunter).hp;
    const hurt = { ...lead, hp: Math.floor(maxHp * 0.2) };
    const state = battle([hurt], creature("grazer", 10, "w"), { salve: 5, poultice: 5 });
    const missing = maxHp - hurt.hp;
    const expected = missing <= 20 ? "salve" : "poultice";
    expect(chooseAction(state, catalog, FIGHTER)).toEqual({
      kind: "item",
      itemId: expected,
      targetIndex: 0,
    });
  });

  it("keeps fighting when hurt but carrying nothing to heal with", () => {
    const lead = creature("hunter", 10, "a");
    const state = battle([{ ...lead, hp: 1 }], creature("grazer", 10, "w"));
    expect(chooseAction(state, catalog, FIGHTER).kind).toBe("fight");
  });

  it("sends out whoever is best placed when the active creature collapses", () => {
    const fallen = { ...creature("hunter", 10, "a"), hp: 0 };
    const party = [fallen, creature("grazer", 10, "b"), creature("hunter", 10, "c")];
    const state: BattleState = {
      ...battle([creature("hunter", 10, "x")], creature("grazer", 10, "w")),
      party,
      phase: "replace",
    };
    expect(chooseAction(state, catalog, FIGHTER)).toEqual({ kind: "switch", partyIndex: 2 });
  });

  it("wears a creature down without felling it, then throws the best lure", () => {
    const taming = { healBelow: 0, tameBelow: 0.25 };
    const wild = creature("grazer", 30, "w");
    const lead = creature("hunter", 5, "a");
    const fresh = battle([lead], wild, { lure: 3, "great-lure": 1 });
    expect(chooseAction(fresh, catalog, taming)).toEqual({ kind: "fight", moveId: "bite" });

    const worn = { ...fresh, wild: { ...wild, hp: 1 } };
    expect(chooseAction(worn, catalog, taming)).toEqual({
      kind: "item",
      itemId: "great-lure",
      targetIndex: null,
    });
  });

  it("throws a lure rather than risk felling a creature it wants", () => {
    const taming = { healBelow: 0, tameBelow: 0 };
    const wild = { ...creature("grazer", 5, "w"), hp: 1 };
    const state = battle([creature("hunter", 50, "a")], wild, { lure: 1 });
    expect(chooseAction(state, catalog, taming)).toEqual({
      kind: "item",
      itemId: "lure",
      targetIndex: null,
    });
  });

  it("falls back to the exhausted move when out of stamina", () => {
    const lead = { ...creature("hunter", 10, "a"), stamina: 0 };
    const state = startSetBattle(
      { trainerId: "t", party: [lead], inventory: {}, wild: creature("grazer", 10, "w") },
      "set",
    );
    expect(chooseAction(state, catalog, FIGHTER)).toEqual({
      kind: "fight",
      moveId: catalog.exhaustedMoveId,
    });
  });
});

describe("leadWith", () => {
  it("puts the best-placed standing member first", () => {
    const party = [creature("grazer", 10, "a"), creature("hunter", 10, "b")];
    const ordered = leadWith(party, creature("grazer", 10, "w"), catalog);
    expect(ordered.map((member) => member.uid)).toEqual(["b", "a"]);
  });

  it("never leads with a collapsed member", () => {
    const party = [{ ...creature("hunter", 10, "a"), hp: 0 }, creature("swimmer", 10, "b")];
    expect(leadWith(party, creature("grazer", 10, "w"), catalog)[0]?.uid).toBe("b");
  });
});

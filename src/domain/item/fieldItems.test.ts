import { describe, expect, it } from "vitest";
import { createCreature, statsOf } from "../creature/creature";
import type { SaveData } from "../save/saveData";
import { makeCatalog, makeMove, makeSpecies } from "../testing/fixtures";
import { applyFieldItem } from "./fieldItems";
import type { Item } from "./item";

const species = makeSpecies({ id: "dino" });
const item = (id: string, effect: Item["effect"]): Item => ({
  id,
  price: 0,
  effect,
});
const catalog = makeCatalog({
  species: [species],
  moves: ["a", "b", "c", "d", "e"].map((id) => makeMove({ id })),
  items: [
    item("salve", { kind: "restoreHp", amount: 10 }),
    item("nut", { kind: "restoreStamina", amount: 4 }),
    item("lure", { kind: "lure", bonus: 1 }),
    item("tonic", { kind: "revive", hpShare: 0.5 }),
    item("frond", { kind: "material" }),
  ],
});
const member = createCreature({ uid: "a", species, level: 5, originalTrainerId: "me" });
const max = statsOf(member, species);

const save = (overrides: Partial<SaveData> = {}): SaveData => ({
  savedAt: 0,
  playtimeMs: 0,
  player: { name: "Ari", trainerId: "me", mapId: "town", x: 0, y: 0, facing: "down" },
  continents: ["land"],
  party: [member],
  storage: [],
  dex: { seen: ["dino"], caught: ["dino"], fossils: {} },
  inventory: { salve: 1, nut: 2, lure: 3 },
  money: 0,
  badges: [],
  flags: {},
  quests: {},
  professions: { herbalism: 0, mining: 0, digging: 0 },
  professionCaps: { herbalism: 10, mining: 10, digging: 10 },
  gathered: {},
  linkedRest: null,
  daily: { day: 0, taken: {} },
  ...overrides,
});

describe("applyFieldItem", () => {
  it("heals a party member and spends the item", () => {
    const result = applyFieldItem(
      save({ party: [{ ...member, hp: max.hp - 4 }] }),
      "salve",
      0,
      catalog,
    );
    expect(result.ok && result.value.amount).toBe(4);
    expect(result.ok && result.value.data.party[0]?.hp).toBe(max.hp);
    expect(result.ok && result.value.data.inventory).toEqual({ nut: 2, lure: 3 });
  });

  it("restores stamina", () => {
    const result = applyFieldItem(save({ party: [{ ...member, stamina: 0 }] }), "nut", 0, catalog);
    expect(result.ok && result.value.data.party[0]?.stamina).toBe(4);
  });

  it("revives a worn-out party member with a share of its HP", () => {
    const collapsed = save({ party: [{ ...member, hp: 0 }], inventory: { tonic: 1 } });
    const result = applyFieldItem(collapsed, "tonic", 0, catalog);
    const half = Math.floor(max.hp / 2);
    expect(result.ok && result.value.amount).toBe(half);
    expect(result.ok && result.value.data.party[0]?.hp).toBe(half);
    expect(result.ok && result.value.data.inventory).toEqual({});
  });

  it("wastes no revival on a creature still standing", () => {
    expect(applyFieldItem(save({ inventory: { tonic: 1 } }), "tonic", 0, catalog)).toEqual({
      ok: false,
      error: "noEffect",
    });
  });

  it("keeps materials for recipes", () => {
    expect(applyFieldItem(save({ inventory: { frond: 1 } }), "frond", 0, catalog)).toEqual({
      ok: false,
      error: "notUsableHere",
    });
  });

  it("explains why an item cannot be used", () => {
    expect(applyFieldItem(save(), "salve", 0, catalog)).toEqual({ ok: false, error: "noEffect" });
    expect(applyFieldItem(save(), "lure", 0, catalog)).toEqual({
      ok: false,
      error: "notUsableHere",
    });
    expect(applyFieldItem(save({ inventory: {} }), "salve", 0, catalog)).toEqual({
      ok: false,
      error: "notOwned",
    });
    expect(applyFieldItem(save(), "salve", 3, catalog)).toEqual({
      ok: false,
      error: "invalidTarget",
    });
    const collapsed = save({ party: [{ ...member, hp: 0 }] });
    expect(applyFieldItem(collapsed, "salve", 0, catalog)).toEqual({
      ok: false,
      error: "collapsed",
    });
  });
});

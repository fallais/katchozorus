import { describe, expect, it } from "vitest";
import { createCreature, statsOf } from "../creature/creature";
import type { SaveData } from "../save/saveData";
import { makeCatalog, makeMove, makeSpecies } from "../testing/fixtures";
import { applyFieldItem } from "./fieldItems";
import type { Item } from "./item";

const species = makeSpecies({ id: "dino" });
const item = (id: string, effect: Item["effect"]): Item => ({
  id,
  name: id,
  description: "",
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
  ],
});
const member = createCreature({ uid: "a", species, level: 5, originalTrainerId: "me" });
const max = statsOf(member, species);

const save = (overrides: Partial<SaveData> = {}): SaveData => ({
  savedAt: 0,
  playtimeMs: 0,
  player: { name: "Ari", trainerId: "me", mapId: "town", x: 0, y: 0, facing: "down" },
  party: [member],
  storage: [],
  dex: { seen: ["dino"], caught: ["dino"] },
  inventory: { salve: 1, nut: 2, lure: 3 },
  money: 0,
  badges: [],
  flags: {},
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

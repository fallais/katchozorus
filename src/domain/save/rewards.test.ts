import { describe, expect, it } from "vitest";
import { createCreature, type Creature } from "../creature/creature";
import { levelGapFactor, xpForLevel } from "../creature/experience";
import { MAX_ITEM_STACK } from "../item/item";
import { makeCatalog, makeMove, makeSpecies } from "../testing/fixtures";
import { grantReward } from "./rewards";
import { MAX_MONEY, type SaveData } from "./saveData";

const catalog = makeCatalog({
  species: [makeSpecies({ id: "dino" })],
  moves: ["a", "b", "c", "d", "e"].map((id) => makeMove({ id })),
});
const make = (uid: string, level = 5): Creature =>
  createCreature({ uid, species: catalog.species("dino"), level, originalTrainerId: "me" });

const save = (party: readonly Creature[], overrides: Partial<SaveData> = {}): SaveData => ({
  savedAt: 0,
  playtimeMs: 0,
  player: { name: "Ari", trainerId: "me", mapId: "route", x: 0, y: 0, facing: "up" },
  continents: ["land"],
  party,
  storage: [],
  dex: { seen: ["dino"], caught: ["dino"], fossils: {} },
  inventory: {},
  money: 100,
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

describe("grantReward", () => {
  it("gives the experience to every standing party member and reports their growth", () => {
    const fainted = { ...make("down"), hp: 0 };
    const reward = { xp: xpForLevel(6) - xpForLevel(5), money: 0, items: {} };
    const granted = grantReward(save([make("lead"), fainted, make("third")]), reward, 5, catalog);
    expect(granted.growth.map((growth) => growth.partyIndex)).toEqual([0, 2]);
    expect(granted.data.party.map((creature) => creature.level)).toEqual([6, 5, 6]);
    expect(granted.growth[0]?.events).toContainEqual({ kind: "levelUp", level: 6 });
    expect(granted.data.party[1]).toBe(fainted);
  });

  it("scales each creature's experience by how far it stands from the quest's level", () => {
    const reward = { xp: 1000, money: 0, items: {} };
    const granted = grantReward(save([make("even", 10), make("ahead", 12)]), reward, 10, catalog);
    const gains = granted.growth.map((growth) => growth.after.xp - growth.before.xp);
    expect(gains).toEqual([1000, Math.floor(1000 * levelGapFactor(10, 12))]);
  });

  it("adds money and items up to their limits and says what fitted", () => {
    const full = save([make("lead")], {
      money: MAX_MONEY - 10,
      inventory: { salve: MAX_ITEM_STACK - 1 },
    });
    const granted = grantReward(
      full,
      { xp: 0, money: 50, items: { salve: 5, lure: 2 } },
      5,
      catalog,
    );
    expect(granted.money).toBe(10);
    expect(granted.data.money).toBe(MAX_MONEY);
    expect(granted.items).toEqual({ salve: 1, lure: 2 });
    expect(granted.data.inventory).toEqual({ salve: MAX_ITEM_STACK, lure: 2 });
    expect(granted.growth).toEqual([]);
  });

  it("lifts a profession's cap when a master teaches it, and says so only when it changed", () => {
    const lesson = {
      xp: 0,
      money: 0,
      items: {},
      mastery: { profession: "herbalism", upTo: 20 },
    } as const;
    const taught = grantReward(save([make("lead")]), lesson, 5, catalog);
    expect(taught.data.professionCaps).toEqual({ herbalism: 20, mining: 10, digging: 10 });
    expect(taught.mastery).toEqual(lesson.mastery);
    const again = grantReward(taught.data, lesson, 5, catalog);
    expect(again.data.professionCaps).toBe(taught.data.professionCaps);
    expect(again.mastery).toBeNull();
    expect(
      grantReward(save([make("lead")]), { ...lesson, mastery: undefined }, 5, catalog).mastery,
    ).toBeNull();
  });
});

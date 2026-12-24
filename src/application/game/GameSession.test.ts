import { describe, expect, it } from "vitest";
import { WILD_TRAINER_ID } from "@/domain/battle/battle";
import { statsOf } from "@/domain/creature/creature";
import { DAY_MS } from "@/domain/quest/dailyTasks";
import type { SaveData } from "@/domain/save/saveData";
import type { GeologicUnit } from "@/domain/creature/geologicTime";
import { createContinent, createWorld } from "@/domain/world/continent";
import { err, ok } from "@/domain/shared/result";
import type { Rng } from "@/domain/shared/random";
import {
  constantRng,
  makeCatalog,
  makeGatherNode,
  makeMove,
  makeRecipe,
  makeSpecies,
} from "@/domain/testing/fixtures";
import type { GameSaves } from "../save/gameSaves";
import { GameSession, type GameRules, type GameSessionDependencies } from "./GameSession";

const starter = makeSpecies({ id: "starter" });
const wildling = makeSpecies({ id: "wildling" });
const catalog = makeCatalog({
  species: [starter, wildling],
  moves: ["a", "b", "c", "d", "e"].map((id) => makeMove({ id })),
  items: [
    {
      id: "salve",
      price: 0,
      effect: { kind: "restoreHp", amount: 10 },
    },
    { id: "frond", price: 0, effect: { kind: "material" } },
    { id: "lure", price: 100, effect: { kind: "lure", bonus: 1 } },
    { id: "pipe", price: 0, effect: { kind: "instrument", tuneId: "air" } },
  ],
  gatherNodes: [
    makeGatherNode({
      id: "ferns",
      regrowMs: 60_000,
      yield: { itemId: "frond", min: 2, max: 2 },
      bonus: null,
    }),
    makeGatherNode({
      id: "bones",
      profession: "digging",
      yield: { itemId: "frond", min: 1, max: 1 },
      bonus: null,
      finds: [{ speciesId: "wildling", weight: 1 }],
    }),
  ],
  shops: [{ keeperId: "trader", stock: [{ itemId: "lure", afterQuest: null }] }],
  recipes: [
    makeRecipe({ id: "salve", ingredients: { frond: 3 }, output: { itemId: "salve", count: 1 } }),
  ],
  encounterTables: {
    meadow: { rate: 0.5, slots: [{ speciesId: "wildling", minLevel: 3, maxLevel: 3, weight: 1 }] },
  },
  quests: [
    {
      id: "hunt",
      giverId: "elder",
      turnInId: "elder",
      requires: [],
      level: 3,
      objectives: [{ kind: "defeat", speciesId: "wildling", mapId: "town", count: 1 }],
      reward: { xp: 500, money: 40, items: { salve: 1 } },
    },
    {
      id: "befriend",
      giverId: "elder",
      turnInId: "warden",
      requires: ["hunt"],
      level: 4,
      objectives: [{ kind: "catch", speciesId: null, mapId: null, count: 1 }],
      reward: { xp: 0, money: 10, items: {} },
    },
    {
      id: "scout",
      giverId: "warden",
      turnInId: "warden",
      requires: [],
      level: 3,
      objectives: [{ kind: "visit", mapId: "town", area: "Lookout", count: 1 }],
      reward: { xp: 0, money: 10, items: {} },
    },
    {
      id: "showdown",
      giverId: "chief",
      turnInId: "chief",
      requires: [],
      level: 6,
      objectives: [{ kind: "setBattle", setBattleId: "beast", count: 1 }],
      reward: { xp: 0, money: 10, items: {} },
    },
    {
      id: "herbs",
      giverId: "healer",
      turnInId: "healer",
      requires: [],
      level: 2,
      objectives: [
        { kind: "gather", itemId: "frond", count: 3 },
        { kind: "craft", itemId: "salve", count: 1 },
      ],
      reward: { xp: 0, money: 0, items: {} },
    },
    {
      id: "unearth",
      giverId: "digger",
      turnInId: "digger",
      requires: [],
      level: 2,
      objectives: [{ kind: "dig", speciesId: "wildling", count: 1 }],
      reward: { xp: 0, money: 5, items: {} },
    },
    {
      id: "recital",
      giverId: "piper",
      turnInId: "piper",
      requires: [],
      level: 2,
      objectives: [{ kind: "perform", tuneId: "air", mapId: "town", area: "Lookout", count: 1 }],
      reward: { xp: 0, money: 5, items: {} },
    },
    {
      id: "gift",
      giverId: "weaver",
      turnInId: "weaver",
      requires: [],
      level: 2,
      objectives: [
        { kind: "deliver", itemId: "salve", count: 2 },
        { kind: "show", speciesId: "starter", count: 1 },
      ],
      reward: { xp: 0, money: 5, items: {} },
    },
  ],
  setBattles: [{ id: "beast", speciesId: "wildling", level: 7, questId: "showdown" }],
});
const rules: GameRules = {
  starterLevel: 5,
  startingInventory: { salve: 5 },
  startingMoney: 300,
  startLocation: { mapId: "town", x: 4, y: 5, facing: "down" },
  home: { mapId: "town", x: 4, y: 5, facing: "down" },
};

class MemorySaves implements GameSaves {
  stored: SaveData | null = null;
  failing = false;

  load: GameSaves["load"] = () => Promise.resolve(ok(this.stored));

  save(data: SaveData): ReturnType<GameSaves["save"]> {
    if (this.failing) return Promise.resolve(err({ kind: "unavailable" as const, detail: "full" }));
    this.stored = data;
    return Promise.resolve(ok({ cloud: "signedOut" as const }));
  }
}

const land = (id: string, period: GeologicUnit, mapIds: readonly string[]) =>
  createContinent({
    id,
    name: id,
    periods: [period],
    cellSize: 4,
    regions: mapIds.map((mapId, i) => ({
      mapId,
      name: mapId,
      x: i * 4,
      y: 0,
      width: 4,
      height: 4,
      theme: "jungle",
      interiors: [],
    })),
    wilds: [],
    crossings: [],
  });
const world = createWorld([
  land("land", "jurassic", ["town", "route", "fen"]),
  land("far", "triassic", ["isle"]),
]);

function dependencies(overrides: Partial<GameSessionDependencies> = {}): GameSessionDependencies {
  let next = 0;
  return {
    catalog,
    world,
    rng: constantRng(0.1),
    rules,
    ids: { next: () => `id-${(next += 1)}` },
    clock: { now: () => 1234 },
    saves: new MemorySaves(),
    ...overrides,
  };
}

const newGame = (deps: GameSessionDependencies = dependencies()) =>
  GameSession.startNew(deps, { playerName: "Ari", starterSpeciesId: "starter" });

const withRng = (rng: Rng) => newGame(dependencies({ rng }));

describe("GameSession", () => {
  it("starts a new game with the chosen starter and the starting kit", () => {
    const { data } = newGame();
    expect(data.player).toEqual({ name: "Ari", trainerId: "id-1", ...rules.startLocation });
    expect(data.party).toHaveLength(1);
    expect(data.party[0]).toMatchObject({
      uid: "id-2",
      speciesId: "starter",
      level: 5,
      originalTrainerId: "id-1",
    });
    expect(data.dex).toEqual({ seen: ["starter"], caught: ["starter"], fossils: {} });
    expect(data).toMatchObject({
      inventory: { salve: 5 },
      money: 300,
      savedAt: 1234,
      playtimeMs: 0,
    });
  });

  it("tracks where the player is", () => {
    const game = newGame();
    game.moveTo({ mapId: "route", x: 1, y: 2, facing: "left" });
    expect(game.data.player).toMatchObject({
      name: "Ari",
      mapId: "route",
      x: 1,
      y: 2,
      facing: "left",
    });
  });

  it("remembers every continent the player sets foot on", () => {
    const game = newGame();
    expect(game.data.continents).toEqual(["land"]);
    game.moveTo({ mapId: "route", x: 1, y: 2, facing: "left" });
    expect(game.data.continents).toEqual(["land"]);
    game.moveTo({ mapId: "isle", x: 0, y: 0, facing: "up" });
    game.moveTo({ mapId: "town", x: 4, y: 5, facing: "down" });
    expect(game.data.continents).toEqual(["land", "far"]);
  });

  it("starts a wild battle when the encounter roll succeeds and records the sighting", () => {
    const game = withRng(constantRng(0.1));
    const battle = game.encounter("meadow", null);
    expect(battle?.wild).toMatchObject({
      speciesId: "wildling",
      level: 3,
      originalTrainerId: WILD_TRAINER_ID,
    });
    expect(game.data.dex.seen).toContain("wildling");
  });

  it("returns no battle when the roll fails, or when no creature can fight", () => {
    expect(withRng(constantRng(0.9)).encounter("meadow", null)).toBeNull();
    const data = newGame().data;
    const exhausted = GameSession.resume(dependencies(), {
      ...data,
      party: data.party.map((c) => ({ ...c, hp: 0 })),
    });
    expect(exhausted.encounter("meadow", null)).toBeNull();
  });

  it("rejects unknown encounter tables", () => {
    expect(() => newGame().encounter("nowhere", null)).toThrow("Unknown encounter table");
  });

  it("applies the outcome of a finished battle", () => {
    const game = withRng(constantRng(0));
    const battle = game.encounter("meadow", null);
    if (battle === null) throw new Error("Expected an encounter");
    const turn = game.playTurn(battle, { kind: "run" });
    if (!turn.ok) throw new Error(turn.error);
    expect(game.finishBattle(turn.value.state).outcome).toBe("fled");
  });

  it("runs a quest from offer to reward, counting battles won and creatures tamed", () => {
    const game = withRng(constantRng(0));
    expect(game.questTalk("elder").offers.map((quest) => quest.id)).toEqual(["hunt"]);
    game.acceptQuest("hunt");
    expect(game.openQuests().map((quest) => quest.id)).toEqual(["hunt"]);
    const finish = (outcome: "won" | "caught" | "fled") => {
      const battle = game.encounter("meadow", null);
      if (battle === null) throw new Error("Expected an encounter");
      game.finishBattle({ ...battle, phase: "ended", outcome });
    };
    finish("fled");
    expect(game.questTalk("elder").pending.map((quest) => quest.id)).toEqual(["hunt"]);
    finish("won");
    expect(game.questTalk("elder").ready.map((quest) => quest.id)).toEqual(["hunt"]);

    const before = game.data;
    const granted = game.completeQuest("hunt");
    expect(game.data.quests.hunt).toEqual({ state: "completed" });
    expect(game.data.money).toBe(before.money + 40);
    expect(game.data.inventory.salve).toBe((before.inventory.salve ?? 0) + 1);
    expect(granted.growth[0]?.after.level).toBeGreaterThan(before.party[0]?.level ?? 0);

    game.acceptQuest("befriend");
    finish("caught");
    expect(game.questTalk("warden").ready.map((quest) => quest.id)).toEqual(["befriend"]);
  });

  it("takes the items a quest asks to bring when it is handed in, but keeps the team", () => {
    const game = newGame();
    game.acceptQuest("gift");
    expect(game.questTalk("weaver").ready.map((quest) => quest.id)).toEqual(["gift"]);
    game.completeQuest("gift");
    expect(game.data.inventory).toEqual({ salve: 3 });
    expect(game.data.party.map((creature) => creature.speciesId)).toEqual(["starter"]);
  });

  it("waits for the items a quest asks to bring", () => {
    const game = GameSession.resume(dependencies(), { ...newGame().data, inventory: { salve: 1 } });
    game.acceptQuest("gift");
    expect(game.questTalk("weaver").pending.map((quest) => quest.id)).toEqual(["gift"]);
    expect(() => game.completeQuest("gift")).toThrow(/active/);
  });

  describe("playing an instrument", () => {
    const withPipe = () =>
      newGame(dependencies({ rules: { ...rules, startingInventory: { salve: 1, pipe: 1 } } }));

    it("counts towards quests only in the place the tune is asked for", () => {
      const game = withPipe();
      game.acceptQuest("recital");
      expect(game.perform("pipe")).toEqual(ok(false));
      game.enterArea("Elsewhere");
      expect(game.perform("pipe")).toEqual(ok(false));
      game.standIn("Lookout");
      expect(game.standingIn).toBe("Lookout");
      expect(game.perform("pipe")).toEqual(ok(true));
      expect(game.questTalk("piper").ready.map((quest) => quest.id)).toEqual(["recital"]);
      expect(game.data.inventory.pipe).toBe(1);
    });

    it("forgets the place once the player walks out into the open", () => {
      const game = withPipe();
      game.acceptQuest("recital");
      game.enterArea("Lookout");
      game.standIn(null);
      expect(game.perform("pipe")).toEqual(ok(false));
    });

    it("refuses items that are not owned or play nothing", () => {
      expect(newGame().perform("pipe")).toEqual(err("notOwned"));
      expect(withPipe().perform("salve")).toEqual(err("notAnInstrument"));
    });
  });

  it("counts walking into a named place on the current map towards quests", () => {
    const game = newGame();
    expect(game.enterArea("Lookout")).toBe(false);
    game.acceptQuest("scout");
    expect(game.enterArea("Elsewhere")).toBe(false);
    expect(game.enterArea("Lookout")).toBe(true);
    expect(game.questTalk("warden").ready.map((quest) => quest.id)).toEqual(["scout"]);
    expect(game.enterArea("Lookout")).toBe(false);
  });

  describe("set battles", () => {
    const startBeast = (game: GameSession) => {
      const battle = game.startSetBattle("beast");
      if (!battle.ok) throw new Error(battle.error);
      return battle.value;
    };

    it("keep their creature away until the quest is under way", () => {
      const game = newGame();
      expect(game.waitingSetBattles()).toEqual(new Set());
      expect(game.startSetBattle("beast")).toEqual(err("notWaiting"));
      game.acceptQuest("showdown");
      expect(game.waitingSetBattles()).toEqual(new Set(["beast"]));
    });

    it("start a battle against the set creature, which cannot be fled", () => {
      const game = newGame();
      game.acceptQuest("showdown");
      const battle = startBeast(game);
      expect(battle.setBattleId).toBe("beast");
      expect(battle.wild).toMatchObject({ speciesId: "wildling", level: 7 });
      expect(game.data.dex.seen).toContain("wildling");
      expect(game.playTurn(battle, { kind: "run" })).toEqual(err("cannotFlee"));
    });

    it.each([
      ["won", "won"],
      ["caught", "caught"],
    ] as const)("send the creature away for good once %s", (outcome, recorded) => {
      const game = newGame();
      game.acceptQuest("showdown");
      game.finishBattle({ ...startBeast(game), phase: "ended", outcome });
      expect(game.waitingSetBattles()).toEqual(new Set());
      expect(game.questTalk("chief").ready.map((quest) => quest.id)).toEqual(["showdown"]);
      expect(game.questOutcome("showdown")).toBe(recorded);
    });

    it("keep the creature waiting after a lost battle", () => {
      const game = newGame();
      game.acceptQuest("showdown");
      game.finishBattle({ ...startBeast(game), phase: "ended", outcome: "lost" });
      expect(game.waitingSetBattles()).toEqual(new Set(["beast"]));
      expect(game.questOutcome("showdown")).toBeNull();
    });

    it("refuse to start when no team member can fight", () => {
      const data = newGame().data;
      const exhausted = GameSession.resume(dependencies(), {
        ...data,
        party: data.party.map((c) => ({ ...c, hp: 0 })),
      });
      exhausted.acceptQuest("showdown");
      expect(exhausted.startSetBattle("beast")).toEqual(err("teamWornOut"));
    });

    it("reject unknown set battles", () => {
      expect(() => newGame().startSetBattle("nobody")).toThrow("Unknown set battle");
    });
  });

  it("refuses to hand in a quest that is not finished", () => {
    const game = newGame();
    game.acceptQuest("hunt");
    expect(() => game.completeQuest("hunt")).toThrow(/not ready/);
  });

  it("teaches a move offered outside of battle", () => {
    const game = newGame();
    const known = game.data.party[0]?.moves ?? [];
    game.teachMove(0, 0, "e");
    expect(game.data.party[0]?.moves).toEqual(["e", ...known.slice(1)]);
    expect(() => game.teachMove(3, 0, "e")).toThrow(RangeError);
  });

  it("lets a party member take up a move it has forgotten", () => {
    const game = newGame();
    const [first = "", second = ""] = game.data.party[0]?.moves ?? [];
    expect(game.forgottenMoves(0)).not.toContain(first);
    game.teachMove(0, 0, "e");
    expect(game.forgottenMoves(0)).toContain(first);
    game.recallMove(0, first, 1);
    expect(game.data.party[0]?.moves.slice(0, 2)).toEqual(["e", first]);
    expect(game.forgottenMoves(0)).toContain(second);
    expect(() => game.recallMove(0, "never-met", 0)).toThrow();
    expect(() => game.forgottenMoves(3)).toThrow(RangeError);
  });

  it("runs a camp's daily task from its board to its pay, and wipes the board the next day", () => {
    let now = 5 * DAY_MS;
    const game = newGame(dependencies({ rng: constantRng(0), clock: { now: () => now } }));
    const board = () => game.dailyBoard("town", "meadow");
    const win = () => {
      const battle = game.encounter("meadow", null);
      if (battle === null) throw new Error("Expected an encounter");
      game.finishBattle({ ...battle, phase: "ended", outcome: "won" });
    };
    const [offered] = board();
    if (offered === undefined) throw new Error("Expected a task");
    expect(offered).toMatchObject({
      status: "open",
      progress: 0,
      task: { kind: "defeat", speciesId: "wildling", mapId: "town", level: 3 },
    });

    win();
    expect(board()[0]?.progress).toBe(0);
    game.takeDailyTask("town", "meadow", 0);
    expect(board()[0]?.status).toBe("active");
    for (let i = 0; i < offered.task.count; i += 1) win();
    expect(board()[0]).toMatchObject({ status: "ready", progress: offered.task.count });

    const purse = game.data.money;
    expect(game.claimDailyTask("town", 0)).toBe(offered.reward);
    expect(game.data.money).toBe(purse + offered.reward);
    expect(board()[0]?.status).toBe("claimed");
    expect(() => game.claimDailyTask("town", 0)).toThrow();

    now += DAY_MS;
    expect(board()[0]?.status).toBe("open");
    expect(() => game.dailyBoard("town", "nowhere")).toThrow("Unknown encounter table");
    expect(() => game.takeDailyTask("town", "meadow", 7)).toThrow(RangeError);
  });

  it("rests the party", () => {
    const data = newGame().data;
    const hurt = GameSession.resume(dependencies(), {
      ...data,
      party: data.party.map((c) => ({ ...c, hp: 1 })),
    });
    hurt.restParty();
    expect(hurt.data.party[0]?.hp).toBe(data.party[0]?.hp);
  });

  it("starts linked to no shelter, and links to the one the player rests at", () => {
    const game = newGame();
    const shelter = { mapId: "camp", x: 4, y: 7, facing: "down" } as const;
    expect(game.data.linkedRest).toBeNull();
    game.linkTo(shelter);
    expect(game.isLinkedTo(shelter)).toBe(true);
    expect(game.data.linkedRest).toEqual(shelter);
  });

  it("uses bag items on the party", () => {
    const data = newGame().data;
    const game = GameSession.resume(dependencies(), {
      ...data,
      party: data.party.map((c) => ({ ...c, hp: 1 })),
    });
    expect(game.useItem("salve", 0)).toEqual({ ok: true, value: 10 });
    expect(game.data.party[0]?.hp).toBe(11);
    expect(game.data.inventory).toEqual({ salve: 4 });
    const full = newGame();
    expect(full.useItem("salve", 0)).toEqual({ ok: false, error: "noEffect" });
    const member = full.data.party[0];
    expect(member?.hp).toBe(member ? statsOf(member, starter).hp : 0);
  });

  it("reorders the team", () => {
    const data = newGame().data;
    const [lead] = data.party;
    if (lead === undefined) throw new Error("Expected a starter");
    const second = { ...lead, uid: "second" };
    const game = GameSession.resume(dependencies(), { ...data, party: [...data.party, second] });
    game.swapPartyMembers(0, 1);
    expect(game.data.party.map((c) => c.uid)).toEqual(["second", "id-2"]);
  });

  it("moves creatures between the team and storage", () => {
    const data = newGame().data;
    const [lead] = data.party;
    if (lead === undefined) throw new Error("Expected a starter");
    const stored = { ...lead, uid: "stored" };
    const game = GameSession.resume(dependencies(), { ...data, storage: [stored] });
    expect(game.storeMember(0)).toEqual({ ok: false, error: "noneStanding" });
    expect(game.takeFromStorage(0)).toEqual({ ok: true, value: undefined });
    expect(game.data.party.map((c) => c.uid)).toEqual(["id-2", "stored"]);
    expect(game.storeMember(0).ok).toBe(true);
    expect(game.data.storage.map((c) => c.uid)).toEqual(["id-2"]);
    expect(game.swapWithStorage(0, 0).ok).toBe(true);
    expect(game.data.party.map((c) => c.uid)).toEqual(["id-2"]);
    expect(game.data.storage.map((c) => c.uid)).toEqual(["stored"]);
  });

  it("accumulates playtime and ignores invalid frame times", () => {
    const game = newGame();
    game.addPlaytime(16.5);
    game.addPlaytime(16.5);
    game.addPlaytime(-5);
    game.addPlaytime(Number.NaN);
    expect(game.playtimeMs).toBe(33);
  });

  it("saves a snapshot with the playtime and save time", async () => {
    const saves = new MemorySaves();
    let now = 1000;
    const game = newGame(dependencies({ saves, clock: { now: () => now } }));
    game.addPlaytime(5000);
    now = 9000;
    expect(await game.save()).toEqual(ok({ cloud: "signedOut" }));
    expect(saves.stored).toMatchObject({ playtimeMs: 5000, savedAt: 9000 });
    expect(game.data.savedAt).toBe(9000);
  });

  it("keeps the session unchanged when saving fails", async () => {
    const saves = new MemorySaves();
    saves.failing = true;
    const game = newGame(dependencies({ saves }));
    const before = game.data;
    expect(await game.save()).toEqual({
      ok: false,
      error: { kind: "unavailable", detail: "full" },
    });
    expect(game.data).toBe(before);
  });

  it("loads the stored game, or nothing before the first save", async () => {
    const saves = new MemorySaves();
    const deps = dependencies({ saves });
    expect(await GameSession.load(deps)).toEqual({ ok: true, value: null });
    const game = newGame(deps);
    await game.save();
    const loaded = await GameSession.load(deps);
    expect(loaded.ok && loaded.value?.data).toEqual(game.data);
  });

  it("passes on load failures", async () => {
    const saves = new MemorySaves();
    saves.load = () => Promise.resolve(err({ kind: "unreadable" as const, detail: "bad" }));
    expect(await GameSession.load(dependencies({ saves }))).toEqual({
      ok: false,
      error: { kind: "unreadable", detail: "bad" },
    });
  });

  it("gathers from a spot on the current map, which then needs time to regrow", () => {
    const game = newGame();
    const spot = { id: "patch-1", nodeId: "ferns" };
    expect(game.isSpotReady(spot)).toBe(true);
    const gathered = game.gather(spot);
    expect(gathered).toEqual({
      ok: true,
      value: {
        items: { frond: 2 },
        xp: 10,
        levelBefore: 1,
        levelAfter: 2,
        needsMaster: false,
        questAdvanced: false,
        fossil: null,
      },
    });
    expect(game.data.inventory).toMatchObject({ frond: 2 });
    expect(game.data.gathered).toEqual({ "town/patch-1": 0 });
    expect(game.isSpotReady(spot)).toBe(false);
    expect(game.gather(spot)).toEqual({ ok: false, error: "regrowing" });
    game.addPlaytime(60_000);
    expect(game.isSpotReady(spot)).toBe(true);
  });

  it("keeps what a dig turns up in stone until the stone-reader reads it", () => {
    const game = newGame();
    const dug = game.gather({ id: "dig-1", nodeId: "bones" });
    expect(dug.ok && dug.value.fossil).toEqual({ speciesId: "wildling", isNew: true });
    expect(game.readFossils()).toEqual(["wildling"]);
    expect(game.data.dex.fossils).toEqual({ wildling: "read" });
    expect(game.readFossils()).toEqual([]);
  });

  it("keeps spots apart by map", () => {
    const game = newGame();
    const spot = { id: "patch-1", nodeId: "ferns" };
    game.gather(spot);
    game.moveTo({ mapId: "fen", x: 0, y: 0, facing: "down" });
    expect(game.isSpotReady(spot)).toBe(true);
  });

  it("crafts from the bag and explains why a recipe cannot be made", () => {
    const game = newGame();
    expect(game.craftError("salve")).toBe("missingIngredients");
    expect(game.craft("salve")).toEqual({ ok: false, error: "missingIngredients" });
    game.gather({ id: "a", nodeId: "ferns" });
    game.gather({ id: "b", nodeId: "ferns" });
    expect(game.craftError("salve")).toBeNull();
    const crafted = game.craft("salve");
    expect(crafted.ok && crafted.value.items).toEqual({ salve: 1 });
    expect(game.data.inventory).toMatchObject({ frond: 1, salve: 6 });
  });

  it("counts gathering and crafting towards quests", () => {
    const game = newGame();
    game.acceptQuest("herbs");
    const first = game.gather({ id: "a", nodeId: "ferns" });
    expect(first.ok && first.value.questAdvanced).toBe(true);
    game.gather({ id: "b", nodeId: "ferns" });
    const crafted = game.craft("salve");
    expect(crafted.ok && crafted.value.questAdvanced).toBe(true);
    expect(game.data.quests.herbs).toEqual({ state: "active", progress: [3, 1] });
  });

  it("counts what a dig turns up in stone towards quests", () => {
    const game = newGame();
    game.acceptQuest("unearth");
    const dug = game.gather({ id: "dig-1", nodeId: "bones" });
    expect(dug.ok && dug.value.questAdvanced).toBe(true);
    expect(game.data.quests.unearth).toEqual({ state: "active", progress: [1] });
  });

  it("buys from a character's shop, as much as the purse allows", () => {
    const game = newGame();
    expect(game.shopOf("trader")?.wares).toEqual(["lure"]);
    expect(game.shopOf("nobody")).toBeUndefined();
    expect(game.mostAffordable("lure")).toBe(3);
    expect(game.buy("trader", "lure", 2)).toEqual({ ok: true, value: 200 });
    expect(game.data.money).toBe(100);
    expect(game.data.inventory).toMatchObject({ lure: 2 });
    expect(game.buy("trader", "lure", 2)).toEqual({ ok: false, error: "cannotAfford" });
    expect(game.buy("trader", "salve", 1)).toEqual({ ok: false, error: "notInStock" });
    expect(game.buy("nobody", "lure", 1)).toEqual({ ok: false, error: "notInStock" });
  });

  it("resumes a saved game with its playtime", () => {
    const data = { ...newGame().data, playtimeMs: 42_000 };
    expect(GameSession.resume(dependencies(), data).playtimeMs).toBe(42_000);
  });
});

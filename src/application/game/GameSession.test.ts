import { describe, expect, it } from "vitest";
import { WILD_TRAINER_ID } from "@/domain/battle/battle";
import { statsOf } from "@/domain/creature/creature";
import type { SaveData } from "@/domain/save/saveData";
import { err, ok } from "@/domain/shared/result";
import type { Rng } from "@/domain/shared/random";
import { constantRng, makeCatalog, makeMove, makeSpecies } from "@/domain/testing/fixtures";
import type { SaveRepository } from "../ports/SaveRepository";
import { GameSession, type GameRules, type GameSessionDependencies } from "./GameSession";

const starter = makeSpecies({ id: "starter" });
const wildling = makeSpecies({ id: "wildling" });
const catalog = makeCatalog({
  species: [starter, wildling],
  moves: ["a", "b", "c", "d", "e"].map((id) => makeMove({ id })),
  items: [
    {
      id: "salve",
      name: "Salve",
      description: "",
      price: 0,
      effect: { kind: "restoreHp", amount: 10 },
    },
  ],
  encounterTables: {
    meadow: { rate: 0.5, slots: [{ speciesId: "wildling", minLevel: 3, maxLevel: 3, weight: 1 }] },
  },
});
const rules: GameRules = {
  starterLevel: 5,
  startingInventory: { salve: 5 },
  startingMoney: 300,
  startLocation: { mapId: "town", x: 4, y: 5, facing: "down" },
  home: { mapId: "town", x: 4, y: 5, facing: "down" },
};

class MemorySaves implements SaveRepository {
  stored: SaveData | null = null;
  failing = false;

  load: SaveRepository["load"] = () => Promise.resolve(ok(this.stored));

  save(data: SaveData): ReturnType<SaveRepository["save"]> {
    if (this.failing) return Promise.resolve(err({ kind: "unavailable" as const, detail: "full" }));
    this.stored = data;
    return Promise.resolve(ok(undefined));
  }
}

function dependencies(overrides: Partial<GameSessionDependencies> = {}): GameSessionDependencies {
  let next = 0;
  return {
    catalog,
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
    expect(data.dex).toEqual({ seen: ["starter"], caught: ["starter"] });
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

  it("starts a wild battle when the encounter roll succeeds and records the sighting", () => {
    const game = withRng(constantRng(0.1));
    const battle = game.encounter("meadow");
    expect(battle?.wild).toMatchObject({
      speciesId: "wildling",
      level: 3,
      originalTrainerId: WILD_TRAINER_ID,
    });
    expect(game.data.dex.seen).toContain("wildling");
  });

  it("returns no battle when the roll fails, or when no creature can fight", () => {
    expect(withRng(constantRng(0.9)).encounter("meadow")).toBeNull();
    const data = newGame().data;
    const exhausted = GameSession.resume(dependencies(), {
      ...data,
      party: data.party.map((c) => ({ ...c, hp: 0 })),
    });
    expect(exhausted.encounter("meadow")).toBeNull();
  });

  it("rejects unknown encounter tables", () => {
    expect(() => newGame().encounter("nowhere")).toThrow("Unknown encounter table");
  });

  it("applies the outcome of a finished battle", () => {
    const game = withRng(constantRng(0));
    const battle = game.encounter("meadow");
    if (battle === null) throw new Error("Expected an encounter");
    const turn = game.playTurn(battle, { kind: "run" });
    if (!turn.ok) throw new Error(turn.error);
    expect(game.finishBattle(turn.value.state).outcome).toBe("fled");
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
    const result = await game.save();
    expect(result.ok).toBe(true);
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

  it("resumes a saved game with its playtime", () => {
    const data = { ...newGame().data, playtimeMs: 42_000 };
    expect(GameSession.resume(dependencies(), data).playtimeMs).toBe(42_000);
  });
});

import { describe, expect, it } from "vitest";
import { WILD_TRAINER_ID } from "@/domain/battle/battle";
import { constantRng, makeCatalog, makeMove, makeSpecies } from "@/domain/testing/fixtures";
import type { Rng } from "@/domain/shared/random";
import { GameSession, type GameRules } from "./GameSession";

const starter = makeSpecies({ id: "starter" });
const wildling = makeSpecies({ id: "wildling" });
const catalog = makeCatalog({
  species: [starter, wildling],
  moves: ["a", "b", "c", "d", "e"].map((id) => makeMove({ id })),
  encounterTables: {
    meadow: { rate: 0.5, slots: [{ speciesId: "wildling", minLevel: 3, maxLevel: 3, weight: 1 }] },
  },
});
const rules: GameRules = {
  starterLevel: 5,
  startingInventory: { lure: 5 },
  startingMoney: 300,
  startLocation: { mapId: "town", x: 4, y: 5, facing: "down" },
  home: { mapId: "town", x: 4, y: 5, facing: "down" },
};

function session(rng: Rng = constantRng(0.1)): GameSession {
  let next = 0;
  return GameSession.startNew(
    { catalog, rng, rules, ids: { next: () => `id-${(next += 1)}` }, clock: { now: () => 1234 } },
    { playerName: "Ari", starterSpeciesId: "starter" },
  );
}

describe("GameSession", () => {
  it("starts a new game with the chosen starter and the starting kit", () => {
    const { data } = session();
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
      inventory: { lure: 5 },
      money: 300,
      savedAt: 1234,
      playtimeMs: 0,
    });
  });

  it("tracks where the player is", () => {
    const game = session();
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
    const game = session(constantRng(0.1));
    const battle = game.encounter("meadow");
    expect(battle?.wild).toMatchObject({
      speciesId: "wildling",
      level: 3,
      originalTrainerId: WILD_TRAINER_ID,
    });
    expect(game.data.dex.seen).toContain("wildling");
  });

  it("returns no battle when the roll fails, or when no creature can fight", () => {
    expect(session(constantRng(0.9)).encounter("meadow")).toBeNull();
    const game = session(constantRng(0.1));
    const fainted = GameSession.resume(
      { catalog, rng: constantRng(0.1), rules, ids: { next: () => "x" }, clock: { now: () => 0 } },
      { ...game.data, party: game.data.party.map((c) => ({ ...c, hp: 0 })) },
    );
    expect(fainted.encounter("meadow")).toBeNull();
  });

  it("rejects unknown encounter tables", () => {
    expect(() => session().encounter("nowhere")).toThrow("Unknown encounter table");
  });

  it("applies the outcome of a finished battle", () => {
    const game = session(constantRng(0));
    const battle = game.encounter("meadow");
    if (battle === null) throw new Error("Expected an encounter");
    const turn = game.playTurn(battle, { kind: "run" });
    if (!turn.ok) throw new Error(turn.error);
    expect(game.finishBattle(turn.value.state).outcome).toBe("fled");
  });

  it("rests the party", () => {
    const game = session();
    const hurt = { ...game.data, party: game.data.party.map((c) => ({ ...c, hp: 1 })) };
    const resumed = GameSession.resume(
      { catalog, rng: constantRng(0), rules, ids: { next: () => "x" }, clock: { now: () => 0 } },
      hurt,
    );
    resumed.restParty();
    expect(resumed.data.party[0]?.hp).toBe(game.data.party[0]?.hp);
  });
});

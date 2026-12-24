import { describe, expect, it } from "vitest";
import {
  acceptQuest,
  completeQuest,
  objectiveProgress,
  openQuests,
  questStatus,
  questTalk,
  recordQuestEvent,
  type Quest,
  type QuestHoldings,
  type QuestLog,
  questDeliveries,
} from "./quest";

const nothing: QuestHoldings = { inventory: {}, teamSpecies: [] };

const quest = (overrides: Partial<Quest> = {}): Quest => ({
  id: "q",
  giverId: "elder",
  turnInId: "elder",
  requires: [],
  level: 3,
  objectives: [{ kind: "defeat", speciesId: "compy", mapId: "hollow", count: 2 }],
  reward: { xp: 10, money: 0, items: {} },
  ...overrides,
});

const defeat = (speciesId: string, mapId = "hollow") =>
  ({ kind: "defeat", speciesId, mapId }) as const;

describe("questStatus", () => {
  it("offers a quest once everything it requires is completed", () => {
    const second = quest({ id: "second", requires: ["first"] });
    expect(questStatus({}, second, nothing)).toBe("locked");
    expect(questStatus({ first: { state: "active", progress: [] } }, second, nothing)).toBe(
      "locked",
    );
    expect(questStatus({ first: { state: "completed" } }, second, nothing)).toBe("available");
  });

  it("is ready once every objective is met, at once for quests without objectives", () => {
    const errand = quest({ objectives: [] });
    expect(questStatus(acceptQuest({}, errand), errand, nothing)).toBe("ready");
    const hunt = quest();
    expect(questStatus({ q: { state: "active", progress: [1] } }, hunt, nothing)).toBe("active");
    expect(questStatus({ q: { state: "active", progress: [2] } }, hunt, nothing)).toBe("ready");
  });
});

describe("accepting and completing", () => {
  it("starts with no progress and ends completed", () => {
    const hunt = quest();
    const accepted = acceptQuest({}, hunt);
    expect(accepted).toEqual({ q: { state: "active", progress: [0] } });
    const ready: QuestLog = { q: { state: "active", progress: [2] } };
    expect(completeQuest(ready, hunt, nothing)).toEqual({ q: { state: "completed" } });
  });

  it("refuses quests that are not available or not ready", () => {
    expect(() => acceptQuest({}, quest({ requires: ["other"] }))).toThrow(/locked/);
    expect(() => acceptQuest({ q: { state: "completed" } }, quest())).toThrow(/completed/);
    expect(() => completeQuest(acceptQuest({}, quest()), quest(), nothing)).toThrow(/active/);
  });
});

describe("recordQuestEvent", () => {
  const hunt = quest();
  const anyCatch = quest({
    id: "catch",
    objectives: [{ kind: "catch", speciesId: null, mapId: null, count: 1 }],
  });

  it("counts matching events on active quests, up to what they ask for", () => {
    let log = acceptQuest(acceptQuest({}, hunt), anyCatch);
    for (let i = 0; i < 3; i += 1) log = recordQuestEvent(log, [hunt, anyCatch], defeat("compy"));
    expect(log.q).toEqual({ state: "active", progress: [2] });
    expect(log.catch).toEqual({ state: "active", progress: [0] });
    log = recordQuestEvent(log, [hunt, anyCatch], { ...defeat("raptor", "fen"), kind: "catch" });
    expect(log.catch).toEqual({ state: "active", progress: [1] });
  });

  it("ignores other species, other maps and quests not underway", () => {
    const log = acceptQuest({}, hunt);
    expect(recordQuestEvent(log, [hunt], defeat("raptor"))).toBe(log);
    expect(recordQuestEvent(log, [hunt], defeat("compy", "fen"))).toBe(log);
    const done: QuestLog = { q: { state: "completed" } };
    expect(recordQuestEvent(done, [hunt], defeat("compy"))).toBe(done);
  });
});

describe("recordQuestEvent for places", () => {
  const scout = quest({
    id: "scout",
    objectives: [
      { kind: "visit", mapId: "fen", area: "Far Lake", count: 1 },
      { kind: "defeat", speciesId: null, mapId: "fen", count: 1 },
    ],
  });

  it("counts walking into the named area of the right map, once", () => {
    let log = acceptQuest({}, scout);
    log = recordQuestEvent(log, [scout], { kind: "visit", mapId: "fen", area: "Far Lake" });
    expect(log.scout).toEqual({ state: "active", progress: [1, 0] });
    log = recordQuestEvent(log, [scout], { kind: "visit", mapId: "fen", area: "Far Lake" });
    expect(log.scout).toEqual({ state: "active", progress: [1, 0] });
  });

  it("ignores other areas, the same name on another map, and battles for visits", () => {
    const log = acceptQuest({}, scout);
    expect(recordQuestEvent(log, [scout], { kind: "visit", mapId: "fen", area: "Mossbank" })).toBe(
      log,
    );
    expect(
      recordQuestEvent(log, [scout], { kind: "visit", mapId: "hollow", area: "Far Lake" }),
    ).toBe(log);
    const beaten = recordQuestEvent(log, [scout], defeat("compy", "fen"));
    expect(beaten.scout).toEqual({ state: "active", progress: [0, 1] });
  });
});

describe("recordQuestEvent for set battles", () => {
  const showdown = quest({
    id: "showdown",
    objectives: [{ kind: "setBattle", setBattleId: "beast", count: 1 }],
  });

  it("counts overcoming the named set battle", () => {
    const log = recordQuestEvent(acceptQuest({}, showdown), [showdown], {
      kind: "setBattle",
      setBattleId: "beast",
    });
    expect(questStatus(log, showdown, nothing)).toBe("ready");
  });

  it("ignores other set battles and ordinary battles", () => {
    const log = acceptQuest({}, showdown);
    expect(recordQuestEvent(log, [showdown], { kind: "setBattle", setBattleId: "other" })).toBe(
      log,
    );
    expect(recordQuestEvent(log, [showdown], defeat("compy"))).toBe(log);
  });
});

describe("recordQuestEvent for gathering and crafting", () => {
  const errand = quest({
    objectives: [
      { kind: "gather", itemId: "frond", count: 5 },
      { kind: "craft", itemId: "salve", count: 2 },
    ],
  });

  it("counts every item gathered or made, up to what the quest asks for", () => {
    let log = acceptQuest({}, errand);
    log = recordQuestEvent(log, [errand], { kind: "gather", itemId: "frond", amount: 3 });
    log = recordQuestEvent(log, [errand], { kind: "gather", itemId: "frond", amount: 3 });
    log = recordQuestEvent(log, [errand], { kind: "craft", itemId: "salve", amount: 1 });
    expect(log.q).toEqual({ state: "active", progress: [5, 1] });
  });

  it("tells gathering from crafting and ignores other items", () => {
    const log = acceptQuest({}, errand);
    expect(recordQuestEvent(log, [errand], { kind: "craft", itemId: "frond", amount: 1 })).toBe(
      log,
    );
    expect(recordQuestEvent(log, [errand], { kind: "gather", itemId: "resin", amount: 1 })).toBe(
      log,
    );
  });
});

describe("recordQuestEvent for digs", () => {
  const dig = quest({
    objectives: [
      { kind: "dig", speciesId: "spiral", count: 2 },
      { kind: "dig", speciesId: null, count: 3 },
    ],
  });

  it("counts every find of the species, again or new, and any find for an open objective", () => {
    let log = acceptQuest({}, dig);
    log = recordQuestEvent(log, [dig], { kind: "dig", speciesId: "spiral" });
    log = recordQuestEvent(log, [dig], { kind: "dig", speciesId: "claw" });
    log = recordQuestEvent(log, [dig], { kind: "dig", speciesId: "spiral" });
    log = recordQuestEvent(log, [dig], { kind: "dig", speciesId: "spiral" });
    expect(log.q).toEqual({ state: "active", progress: [2, 3] });
  });

  it("ignores gathering, battles and other quests' finds", () => {
    const log = acceptQuest(
      {},
      quest({ objectives: [{ kind: "dig", speciesId: "spiral", count: 1 }] }),
    );
    const only = quest({ objectives: [{ kind: "dig", speciesId: "spiral", count: 1 }] });
    expect(recordQuestEvent(log, [only], { kind: "gather", itemId: "spiral", amount: 1 })).toBe(
      log,
    );
    expect(recordQuestEvent(log, [only], defeat("spiral"))).toBe(log);
    expect(recordQuestEvent(log, [only], { kind: "dig", speciesId: "claw" })).toBe(log);
  });
});

describe("recordQuestEvent for tunes", () => {
  const recital = quest({
    objectives: [{ kind: "perform", tuneId: "air", mapId: "flats", area: "Water Holes", count: 1 }],
  });
  const played = (mapId: string, area: string | null, tuneId = "air") =>
    ({ kind: "perform", tuneId, mapId, area }) as const;

  it("counts the tune played in its place", () => {
    const log = recordQuestEvent(
      acceptQuest({}, recital),
      [recital],
      played("flats", "Water Holes"),
    );
    expect(questStatus(log, recital, nothing)).toBe("ready");
  });

  it("ignores the tune played elsewhere, and other tunes", () => {
    const log = acceptQuest({}, recital);
    expect(recordQuestEvent(log, [recital], played("flats", null))).toBe(log);
    expect(recordQuestEvent(log, [recital], played("flats", "Redfold"))).toBe(log);
    expect(recordQuestEvent(log, [recital], played("fens", "Water Holes"))).toBe(log);
    expect(recordQuestEvent(log, [recital], played("flats", "Water Holes", "jig"))).toBe(log);
  });
});

describe("hand-in objectives", () => {
  const gift = quest({
    turnInId: "weaver",
    objectives: [
      { kind: "deliver", itemId: "fern-frond", count: 3 },
      { kind: "show", speciesId: "dryosaurus", count: 1 },
    ],
  });
  const accepted = acceptQuest({}, gift);
  const holding = (fronds: number, team: readonly string[]): QuestHoldings => ({
    inventory: { "fern-frond": fronds },
    teamSpecies: team,
  });

  it("is ready only while the bag and the team hold what it asks for", () => {
    expect(questStatus(accepted, gift, holding(2, ["dryosaurus"]))).toBe("active");
    expect(questStatus(accepted, gift, holding(3, ["compy"]))).toBe("active");
    expect(questStatus(accepted, gift, holding(5, ["compy", "dryosaurus"]))).toBe("ready");
  });

  it("goes back to underway when the items leave the bag before handing in", () => {
    expect(questStatus(accepted, gift, holding(3, ["dryosaurus"]))).toBe("ready");
    expect(questStatus(accepted, gift, holding(1, ["dryosaurus"]))).toBe("active");
  });

  it("shows how much the player holds, never more than asked", () => {
    expect(objectiveProgress(accepted, gift, holding(7, [])).map(({ done }) => done)).toEqual([
      3, 0,
    ]);
  });

  it("is not advanced by events", () => {
    const event = { kind: "gather", itemId: "fern-frond", amount: 3 } as const;
    expect(recordQuestEvent(accepted, [gift], event)).toBe(accepted);
  });

  it("names the items the turn-in character takes, but not the creatures shown", () => {
    expect(questDeliveries(gift)).toEqual([{ kind: "deliver", itemId: "fern-frond", count: 3 }]);
  });
});

describe("team objectives", () => {
  const company = quest({ objectives: [{ kind: "team", count: 2 }] });
  const team = (...species: string[]): QuestHoldings => ({ inventory: {}, teamSpecies: species });

  it("counts creatures that joined before the quest was accepted", () => {
    expect(questStatus(acceptQuest({}, company), company, team("compy", "dryosaurus"))).toBe(
      "ready",
    );
  });

  it("waits while the team is smaller than asked, and shows how far it is", () => {
    const accepted = acceptQuest({}, company);
    expect(questStatus(accepted, company, team("compy"))).toBe("active");
    expect(objectiveProgress(accepted, company, team("compy")).map(({ done }) => done)).toEqual([
      1,
    ]);
    expect(
      objectiveProgress(accepted, company, team("a", "b", "c")).map(({ done }) => done),
    ).toEqual([2]);
  });

  it("is not advanced by catching, and takes nobody when handed in", () => {
    const accepted = acceptQuest({}, company);
    const caught = { kind: "catch", speciesId: "compy", mapId: "hollow" } as const;
    expect(recordQuestEvent(accepted, [company], caught)).toBe(accepted);
    expect(questDeliveries(company)).toEqual([]);
  });
});

describe("objectiveProgress", () => {
  it("pairs each objective with what is done, nothing before accepting and all once completed", () => {
    const hunt = quest();
    const [objective] = hunt.objectives;
    expect(objectiveProgress({}, hunt, nothing)).toEqual([{ objective, done: 0 }]);
    const active: QuestLog = { q: { state: "active", progress: [1] } };
    expect(objectiveProgress(active, hunt, nothing)).toEqual([{ objective, done: 1 }]);
    expect(objectiveProgress({ q: { state: "completed" } }, hunt, nothing)).toEqual([
      { objective, done: 2 },
    ]);
  });
});

describe("questTalk", () => {
  const errand = quest({ id: "errand", objectives: [], turnInId: "warden" });
  const hunt = quest({ id: "hunt", requires: ["errand"] });

  it("sorts a character's quests into hand-ins, offers and quests still underway", () => {
    expect(questTalk({}, [errand, hunt], "elder", nothing).offers).toEqual([errand]);
    const accepted = acceptQuest({}, errand);
    expect(questTalk(accepted, [errand, hunt], "elder", nothing)).toEqual({
      ready: [],
      offers: [],
      pending: [errand],
    });
    expect(questTalk(accepted, [errand, hunt], "warden", nothing).ready).toEqual([errand]);
    const next = acceptQuest(completeQuest(accepted, errand, nothing), hunt);
    expect(questTalk(next, [errand, hunt], "elder", nothing).pending).toEqual([hunt]);
    expect(openQuests(next, [errand, hunt])).toEqual([hunt]);
  });
});

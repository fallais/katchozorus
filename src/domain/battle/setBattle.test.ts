import { describe, expect, it } from "vitest";
import type { Quest, QuestLog } from "../quest/quest";
import {
  isSetBattleWaiting,
  questSetBattleOutcome,
  recordSetBattleOutcome,
  setBattleOutcome,
  type SetBattle,
} from "./setBattle";

const beast: SetBattle = { id: "beast", speciesId: "allosaurus", level: 26, questId: "showdown" };

const showdown: Quest = {
  id: "showdown",
  giverId: "chief",
  turnInId: "chief",
  requires: [],
  level: 25,
  objectives: [
    { kind: "visit", mapId: "rift", area: "Edge", count: 1 },
    { kind: "setBattle", setBattleId: "beast", count: 1 },
  ],
  reward: { xp: 10, money: 0, items: {} },
};

const active: QuestLog = { showdown: { state: "active", progress: [0, 0] } };

describe("isSetBattleWaiting", () => {
  it("waits only while its quest is under way", () => {
    expect(isSetBattleWaiting(beast, {}, {})).toBe(false);
    expect(isSetBattleWaiting(beast, active, {})).toBe(true);
    expect(isSetBattleWaiting(beast, { showdown: { state: "completed" } }, {})).toBe(false);
  });

  it("leaves for good once overcome", () => {
    const flags = recordSetBattleOutcome({}, "beast", "won");
    expect(isSetBattleWaiting(beast, active, flags)).toBe(false);
  });
});

describe("set battle outcomes", () => {
  it("are unknown until recorded", () => {
    expect(setBattleOutcome({}, "beast")).toBeNull();
  });

  it.each(["won", "caught"] as const)("remember a battle %s", (outcome) => {
    const flags = recordSetBattleOutcome({ other: true }, "beast", outcome);
    expect(setBattleOutcome(flags, "beast")).toBe(outcome);
    expect(setBattleOutcome(flags, "other-beast")).toBeNull();
    expect(flags.other).toBe(true);
  });

  it("belong to the quest that asked for the set battle", () => {
    expect(questSetBattleOutcome(showdown, {})).toBeNull();
    const flags = recordSetBattleOutcome({}, "beast", "caught");
    expect(questSetBattleOutcome(showdown, flags)).toBe("caught");
    expect(questSetBattleOutcome({ ...showdown, objectives: [] }, flags)).toBeNull();
  });
});

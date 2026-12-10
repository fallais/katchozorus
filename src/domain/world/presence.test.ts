import { describe, expect, it } from "vitest";
import type { QuestLog } from "../quest/quest";
import { charactersPresent, isCharacterPresent } from "./presence";
import type { MapCharacter } from "./worldMap";

const placement = (overrides: Partial<MapCharacter> = {}): MapCharacter => ({
  id: "elder",
  x: 0,
  y: 0,
  facing: "down",
  appearsAfter: null,
  leavesAfter: null,
  ...overrides,
});

const done = (...ids: string[]): QuestLog =>
  Object.fromEntries(ids.map((id) => [id, { state: "completed" as const }]));

describe("character presence", () => {
  it("keeps a character with no bounds there for good", () => {
    expect(isCharacterPresent(placement(), {})).toBe(true);
    expect(isCharacterPresent(placement(), done("anything"))).toBe(true);
  });

  it("brings a character once a quest is completed, not while it is under way", () => {
    const later = placement({ appearsAfter: "news" });
    expect(isCharacterPresent(later, {})).toBe(false);
    expect(isCharacterPresent(later, { news: { state: "active", progress: [] } })).toBe(false);
    expect(isCharacterPresent(later, done("news"))).toBe(true);
  });

  it("moves a character from one placement to the next on the same quest", () => {
    const ford = placement({ x: 1, leavesAfter: "news" });
    const camp = placement({ x: 2, appearsAfter: "news" });
    expect(charactersPresent([ford, camp], {})).toEqual([ford]);
    expect(charactersPresent([ford, camp], done("news"))).toEqual([camp]);
  });
});

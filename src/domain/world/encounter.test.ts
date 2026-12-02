import { describe, expect, it } from "vitest";
import { sequenceRng } from "../testing/fixtures";
import { rollEncounter, type EncounterTable } from "./encounter";

const table: EncounterTable = {
  rate: 0.1,
  slots: [
    { speciesId: "common", minLevel: 2, maxLevel: 4, weight: 9 },
    { speciesId: "rare", minLevel: 5, maxLevel: 5, weight: 1 },
  ],
};

describe("rollEncounter", () => {
  it("returns nothing when the encounter roll fails", () => {
    expect(rollEncounter(table, sequenceRng(0.1))).toBeNull();
  });

  it("picks a weighted slot and a level within its range", () => {
    expect(rollEncounter(table, sequenceRng(0.05, 0.5, 0.999))).toEqual({
      speciesId: "common",
      level: 4,
    });
    expect(rollEncounter(table, sequenceRng(0.05, 0.95, 0))).toEqual({
      speciesId: "rare",
      level: 5,
    });
  });

  it("returns nothing for empty tables", () => {
    expect(rollEncounter({ rate: 1, slots: [] }, sequenceRng())).toBeNull();
  });
});

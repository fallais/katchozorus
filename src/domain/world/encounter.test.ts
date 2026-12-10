import { describe, expect, it } from "vitest";
import { sequenceRng } from "../testing/fixtures";
import { levelRange, rollEncounter, type EncounterTable } from "./encounter";

const table: EncounterTable = {
  rate: 0.1,
  slots: [
    { speciesId: "common", minLevel: 2, maxLevel: 4, weight: 9 },
    { speciesId: "rare", minLevel: 5, maxLevel: 5, weight: 1 },
  ],
};

describe("rollEncounter", () => {
  it("returns nothing when the encounter roll fails", () => {
    expect(rollEncounter(table, null, sequenceRng(0.1))).toBeNull();
  });

  it("picks a weighted slot and a level within its range", () => {
    expect(rollEncounter(table, null, sequenceRng(0.05, 0.5, 0.999))).toEqual({
      speciesId: "common",
      level: 4,
    });
    expect(rollEncounter(table, null, sequenceRng(0.05, 0.95, 0))).toEqual({
      speciesId: "rare",
      level: 5,
    });
  });

  it("returns nothing for empty tables", () => {
    expect(rollEncounter({ rate: 1, slots: [] }, null, sequenceRng())).toBeNull();
  });
});

describe("habitats", () => {
  const lake: EncounterTable = {
    ...table,
    habitats: { Shore: [{ speciesId: "wader", minLevel: 6, maxLevel: 7, weight: 1 }] },
  };

  it("turns up a habitat's own creatures in its grass, and the map's elsewhere", () => {
    expect(rollEncounter(lake, "Shore", sequenceRng(0.05, 0.5, 0))).toEqual({
      speciesId: "wader",
      level: 6,
    });
    expect(rollEncounter(lake, "Village", sequenceRng(0.05, 0.5, 0))?.speciesId).toBe("common");
    expect(rollEncounter(lake, null, sequenceRng(0.05, 0.5, 0))?.speciesId).toBe("common");
  });

  it("counts every habitat in the map's level range", () => {
    expect(levelRange(lake)).toEqual({ min: 2, max: 7 });
  });
});

describe("levelRange", () => {
  it("spans the lowest and highest levels of all slots", () => {
    expect(
      levelRange({
        rate: 0.1,
        slots: [
          { speciesId: "a", minLevel: 4, maxLevel: 6, weight: 1 },
          { speciesId: "b", minLevel: 2, maxLevel: 5, weight: 1 },
        ],
      }),
    ).toEqual({ min: 2, max: 6 });
  });

  it("is null when nothing lives here", () => {
    expect(levelRange({ rate: 0.1, slots: [] })).toBeNull();
  });
});

import { describe, expect, it } from "vitest";
import type { GatherNode } from "@/domain/profession/gathering";
import type { EncounterTable } from "@/domain/world/encounter";
import { residentsOf, whereaboutsOf, type WhereaboutsSources } from "./whereabouts";

const fen: EncounterTable = {
  rate: 0.1,
  slots: [
    { speciesId: "camptosaurus", minLevel: 5, maxLevel: 7, weight: 60 },
    { speciesId: "limusaurus", minLevel: 5, maxLevel: 6, weight: 40 },
  ],
  habitats: {
    "Far Lake": [
      { speciesId: "camptosaurus", minLevel: 6, maxLevel: 8, weight: 30 },
      { speciesId: "ceratodus", minLevel: 6, maxLevel: 8, weight: 10 },
      { speciesId: "ceratodus", minLevel: 9, maxLevel: 9, weight: 10 },
    ],
  },
};

const dig = (id: string, finds: GatherNode["finds"]): GatherNode => ({
  id,
  profession: "digging",
  level: 1,
  xp: 10,
  regrowMs: 1000,
  yield: { itemId: "flint", min: 1, max: 1 },
  bonus: null,
  finds,
});

const sources: WhereaboutsSources = {
  tables: { mirefen: fen, empty: { rate: 0.1, slots: [] } },
  setBattles: [
    { id: "lake-ceratodus", speciesId: "ceratodus", level: 12, questId: "the-lake" },
    { id: "other", speciesId: "allosaurus", level: 26, questId: "x" },
  ],
  gatherNodes: [
    dig("old-bed", [
      { speciesId: "ceratodus", weight: 1 },
      { speciesId: "allosaurus", weight: 3 },
    ]),
    dig("herbs", []),
  ],
};

describe("where a species can be met", () => {
  it("lists each area it lives in, with its levels and its share of the creatures there", () => {
    expect(whereaboutsOf(sources, "camptosaurus").wild).toEqual([
      { mapId: "mirefen", area: null, minLevel: 5, maxLevel: 7, share: 0.6 },
      { mapId: "mirefen", area: "Far Lake", minLevel: 6, maxLevel: 8, share: 0.6 },
    ]);
  });

  it("merges the slots a species has in one area", () => {
    expect(whereaboutsOf(sources, "ceratodus").wild).toEqual([
      { mapId: "mirefen", area: "Far Lake", minLevel: 6, maxLevel: 9, share: 0.4 },
    ]);
  });

  it("adds its set battles and the dig sites whose rock holds it", () => {
    const found = whereaboutsOf(sources, "ceratodus");
    expect(found.setBattles.map((battle) => battle.id)).toEqual(["lake-ceratodus"]);
    expect(found.digs).toEqual([{ nodeId: "old-bed", share: 0.25 }]);
  });

  it("finds nothing for a species that lives nowhere", () => {
    expect(whereaboutsOf(sources, "pikaia")).toEqual({ wild: [], setBattles: [], digs: [] });
  });
});

describe("who lives on a map", () => {
  it("gives each species once, over every area it lives in", () => {
    expect(residentsOf(fen)).toEqual([
      { speciesId: "camptosaurus", minLevel: 5, maxLevel: 8, areas: [null, "Far Lake"] },
      { speciesId: "limusaurus", minLevel: 5, maxLevel: 6, areas: [null] },
      { speciesId: "ceratodus", minLevel: 6, maxLevel: 9, areas: ["Far Lake"] },
    ]);
  });
});

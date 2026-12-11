import { describe, expect, it } from "vitest";
import { makeSpecies } from "../testing/fixtures";
import { dexListings, dexStatus, dexTotals } from "./dex";

const dex = { seen: ["b", "c"], caught: ["c"], fossils: {} };

describe("dex", () => {
  it("tells whether a species is unknown, seen or caught", () => {
    expect(dexStatus(dex, "a")).toBe("unknown");
    expect(dexStatus(dex, "b")).toBe("seen");
    expect(dexStatus(dex, "c")).toBe("caught");
  });

  it("lists every species in dex order", () => {
    const species = [
      makeSpecies({ id: "c", dexNumber: 3 }),
      makeSpecies({ id: "a", dexNumber: 1 }),
      makeSpecies({ id: "b", dexNumber: 2 }),
    ];
    expect(dexListings(species, dex).map((l) => [l.species.id, l.status])).toEqual([
      ["a", "unknown"],
      ["b", "seen"],
      ["c", "caught"],
    ]);
  });

  it("counts seen and caught species", () => {
    expect(dexTotals(dex)).toEqual({ seen: 2, caught: 1 });
  });
});

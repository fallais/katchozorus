import { describe, expect, it } from "vitest";
import { makeSpecies } from "../testing/fixtures";
import { fossilListings, markFossilsRead, recordFossil, unreadFossils } from "./fossils";
import type { DexRecord } from "./saveData";

const empty: DexRecord = { seen: [], caught: [], fossils: {} };

describe("fossils", () => {
  it("records a new find once, and keeps the record when the same creature turns up again", () => {
    const once = recordFossil(empty, "trilobite");
    expect(once.fossils).toEqual({ trilobite: "found" });
    expect(recordFossil(once, "trilobite")).toBe(once);
  });

  it("keeps finds unread until the stone-reader reads them all", () => {
    const dex = recordFossil(recordFossil(empty, "trilobite"), "lungfish");
    expect(unreadFossils(dex)).toEqual(["trilobite", "lungfish"]);
    const read = markFossilsRead(dex);
    expect(unreadFossils(read)).toEqual([]);
    expect(unreadFossils(recordFossil(read, "sail-back"))).toEqual(["sail-back"]);
    expect(markFossilsRead(read)).toBe(read);
  });

  it("lists finds oldest first, as the rock stacks them", () => {
    const old = makeSpecies({ id: "old", dexNumber: 2 });
    const older = makeSpecies({ id: "older", dexNumber: 3 });
    const species = [
      { ...old, dex: { ...old.dex, period: { ...old.dex.period, fromMa: 300 } } },
      { ...older, dex: { ...older.dex, period: { ...older.dex.period, fromMa: 500 } } },
      makeSpecies({ id: "never-found", dexNumber: 1 }),
    ];
    const dex = recordFossil(recordFossil(empty, "old"), "older");
    expect(fossilListings(species, dex).map((s) => s.id)).toEqual(["older", "old"]);
  });
});

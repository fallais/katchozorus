import { describe, expect, it } from "vitest";
import { createCreature, type Creature } from "../creature/creature";
import type { Result } from "../shared/result";
import { makeCatalog, makeSave, makeSpecies } from "../testing/fixtures";
import { MAX_PARTY_SIZE, MAX_STORAGE_SIZE, type SaveData } from "./saveData";
import { storeMember, swapWithStorage, takeFromStorage, type StorageError } from "./storage";

const catalog = makeCatalog({ species: [makeSpecies({ id: "dino" })] });
const make = (uid: string): Creature =>
  createCreature({ uid, species: catalog.species("dino"), level: 5, originalTrainerId: "me" });
const fainted = (uid: string): Creature => ({ ...make(uid), hp: 0 });
const uids = (creatures: readonly Creature[]): readonly string[] => creatures.map((c) => c.uid);
const many = (prefix: string, count: number): readonly Creature[] =>
  Array.from({ length: count }, (_, i) => make(`${prefix}${i}`));

const value = (result: Result<SaveData, StorageError>): SaveData => {
  if (!result.ok) throw new Error(`Expected success, got ${result.error}`);
  return result.value;
};

describe("storeMember", () => {
  it("moves a team member to the end of storage", () => {
    const data = makeSave({ party: [make("a"), make("b")], storage: [make("s")] });
    const next = value(storeMember(data, 0));
    expect(uids(next.party)).toEqual(["b"]);
    expect(uids(next.storage)).toEqual(["s", "a"]);
  });

  it("keeps a team member who can still battle", () => {
    expect(storeMember(makeSave({ party: [make("a")] }), 0)).toEqual({
      ok: false,
      error: "noneStanding",
    });
    expect(storeMember(makeSave({ party: [make("a"), fainted("b")] }), 0)).toEqual({
      ok: false,
      error: "noneStanding",
    });
    expect(storeMember(makeSave({ party: [make("a"), fainted("b")] }), 1).ok).toBe(true);
  });

  it("refuses when storage is full", () => {
    const data = makeSave({ party: [make("a"), make("b")], storage: many("s", MAX_STORAGE_SIZE) });
    expect(storeMember(data, 0)).toEqual({ ok: false, error: "storageFull" });
  });

  it("rejects an empty slot", () => {
    expect(() => storeMember(makeSave({ party: [make("a")] }), 3)).toThrow(RangeError);
  });
});

describe("takeFromStorage", () => {
  it("moves a stored creature to the last team slot", () => {
    const data = makeSave({ party: [make("a")], storage: [make("s"), make("t")] });
    const next = value(takeFromStorage(data, 1));
    expect(uids(next.party)).toEqual(["a", "t"]);
    expect(uids(next.storage)).toEqual(["s"]);
  });

  it("brings back a fainted creature as it is", () => {
    const data = makeSave({ party: [make("a")], storage: [fainted("s")] });
    expect(value(takeFromStorage(data, 0)).party[1]?.hp).toBe(0);
  });

  it("refuses when the team is full", () => {
    const data = makeSave({ party: many("p", MAX_PARTY_SIZE), storage: [make("s")] });
    expect(takeFromStorage(data, 0)).toEqual({ ok: false, error: "teamFull" });
  });

  it("rejects an empty slot", () => {
    expect(() => takeFromStorage(makeSave({ party: [make("a")] }), 0)).toThrow(RangeError);
  });
});

describe("swapWithStorage", () => {
  it("puts each creature in the other's place", () => {
    const data = makeSave({
      party: many("p", MAX_PARTY_SIZE),
      storage: [make("s"), make("t"), make("u")],
    });
    const next = value(swapWithStorage(data, 2, 1));
    expect(uids(next.party)).toEqual(["p0", "p1", "t", "p3", "p4", "p5"]);
    expect(uids(next.storage)).toEqual(["s", "p2", "u"]);
  });

  it("keeps a team member who can still battle", () => {
    const data = makeSave({ party: [make("a"), fainted("b")], storage: [fainted("s")] });
    expect(swapWithStorage(data, 0, 0)).toEqual({ ok: false, error: "noneStanding" });
    expect(swapWithStorage(data, 1, 0).ok).toBe(true);
  });

  it("works with full storage, since nothing is added", () => {
    const data = makeSave({ party: [make("a")], storage: many("s", MAX_STORAGE_SIZE) });
    expect(swapWithStorage(data, 0, 0).ok).toBe(true);
  });

  it("rejects empty slots", () => {
    const data = makeSave({ party: [make("a")], storage: [make("s")] });
    expect(() => swapWithStorage(data, 1, 0)).toThrow(RangeError);
    expect(() => swapWithStorage(data, 0, 1)).toThrow(RangeError);
  });
});

import { describe, expect, it } from "vitest";
import { withRenamedKeys } from "./renamedKeys";

class MemoryStorage {
  readonly items = new Map<string, string>();
  getItem(key: string): string | null {
    return this.items.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.items.set(key, value);
  }
  removeItem(key: string): void {
    this.items.delete(key);
  }
}

const RENAMES = { "new.save": "old.save" };

describe("withRenamedKeys", () => {
  it("reads the former key while the new one has never been written", () => {
    const memory = new MemoryStorage();
    memory.setItem("old.save", "progress");
    expect(withRenamedKeys(() => memory, RENAMES)().getItem("new.save")).toBe("progress");
  });

  it("prefers the new key once it holds a value", () => {
    const memory = new MemoryStorage();
    memory.setItem("old.save", "stale");
    memory.setItem("new.save", "fresh");
    expect(withRenamedKeys(() => memory, RENAMES)().getItem("new.save")).toBe("fresh");
  });

  it("drops the former key on the first write under the new one", () => {
    const memory = new MemoryStorage();
    memory.setItem("old.save", "progress");
    withRenamedKeys(() => memory, RENAMES)().setItem("new.save", "progress");
    expect([...memory.items]).toEqual([["new.save", "progress"]]);
  });

  it("leaves keys that were never renamed alone", () => {
    const memory = new MemoryStorage();
    memory.setItem("old.save", "progress");
    const storage = withRenamedKeys(() => memory, RENAMES)();
    expect(storage.getItem("other")).toBeNull();
    storage.setItem("other", "value");
    expect(memory.getItem("old.save")).toBe("progress");
  });

  it("asks for the storage on every use, as reaching it can throw", () => {
    const storage = withRenamedKeys(() => {
      throw new Error("storage blocked");
    }, RENAMES);
    expect(() => storage().getItem("new.save")).toThrow("storage blocked");
  });
});

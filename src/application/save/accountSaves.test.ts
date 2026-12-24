import { describe, expect, it } from "vitest";
import type { SaveData } from "@/domain/save/saveData";
import { ok } from "@/domain/shared/result";
import type { AccountSaveStore, StoreOutcome } from "../ports/AccountSaveStore";
import { createAccountSaves } from "./accountSaves";

class MemoryStore implements AccountSaveStore {
  readonly saves = new Map<string, SaveData>();

  find(accountId: string) {
    return Promise.resolve(ok(this.saves.get(accountId) ?? null));
  }

  storeIfNotOlder(accountId: string, data: SaveData): Promise<StoreOutcome> {
    const current = this.saves.get(accountId);
    if (current && current.savedAt > data.savedAt) {
      return Promise.resolve({ stored: false, currentSavedAt: current.savedAt });
    }
    this.saves.set(accountId, data);
    return Promise.resolve({ stored: true });
  }
}

const save = (savedAt: number): SaveData => ({
  savedAt,
  playtimeMs: 0,
  player: { name: "Ari", trainerId: "t-1", mapId: "town", x: 1, y: 1, facing: "down" },
  continents: ["laurasia"],
  party: [],
  storage: [],
  dex: { seen: [], caught: [], fossils: {} },
  inventory: {},
  money: 0,
  badges: [],
  flags: {},
  quests: {},
  professions: { herbalism: 0, mining: 0, digging: 0 },
  professionCaps: { herbalism: 10, mining: 10, digging: 10 },
  gathered: {},
  linkedRest: null,
  daily: { day: 0, taken: {} },
});

describe("account saves", () => {
  it("returns nothing for an account that never saved", async () => {
    expect(await createAccountSaves(new MemoryStore()).download("a")).toEqual(ok(null));
  });

  it("stores uploads per account", async () => {
    const saves = createAccountSaves(new MemoryStore());
    expect(await saves.upload("a", save(10))).toEqual(ok(undefined));
    expect(await saves.download("a")).toEqual(ok(save(10)));
    expect(await saves.download("b")).toEqual(ok(null));
  });

  it("refuses to replace a newer save with an older one", async () => {
    const saves = createAccountSaves(new MemoryStore());
    await saves.upload("a", save(20));
    expect(await saves.upload("a", save(10))).toEqual({
      ok: false,
      error: { kind: "newerExists", savedAt: 20 },
    });
    expect(await saves.download("a")).toEqual(ok(save(20)));
    expect(await saves.upload("a", save(20))).toEqual(ok(undefined));
  });
});

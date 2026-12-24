import { describe, expect, it } from "vitest";
import { getSpecies } from "@/content/catalog";
import { createCreature } from "@/domain/creature/creature";
import type { SaveData } from "@/domain/save/saveData";
import {
  createLocalSaveRepository,
  LOCAL_SAVE_KEY,
  type KeyValueStorage,
} from "./localSaveRepository";
import { CURRENT_SAVE_VERSION } from "./saveSchema";

const save: SaveData = {
  savedAt: 1_764_000_000_000,
  playtimeMs: 60_000,
  player: { name: "Ari", trainerId: "t-1", mapId: "verdant-hollow", x: 28, y: 31, facing: "down" },
  continents: ["laurasia"],
  party: [
    createCreature({
      uid: "c-1",
      species: getSpecies("baryonyx"),
      level: 5,
      originalTrainerId: "t-1",
    }),
  ],
  storage: [],
  dex: { seen: ["baryonyx"], caught: ["baryonyx"], fossils: {} },
  inventory: { "amber-lure": 5 },
  money: 500,
  badges: [],
  flags: {},
  quests: {},
  professions: { herbalism: 0, mining: 0, digging: 0 },
  professionCaps: { herbalism: 10, mining: 10, digging: 10 },
  gathered: {},
  linkedRest: null,
  daily: { day: 0, taken: {} },
};

class MemoryStorage implements KeyValueStorage {
  readonly items = new Map<string, string>();
  getItem(key: string): string | null {
    return this.items.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.items.set(key, value);
  }
}

const blocked = (): KeyValueStorage => {
  throw new Error("The operation is insecure.");
};

describe("local save repository", () => {
  it("has nothing to load before the first save", async () => {
    const saves = createLocalSaveRepository(() => new MemoryStorage());
    expect(await saves.load()).toEqual({ ok: true, value: null });
  });

  it("stores a versioned save and loads it back", async () => {
    const storage = new MemoryStorage();
    const saves = createLocalSaveRepository(() => storage);
    expect(await saves.save(save)).toEqual({ ok: true, value: undefined });
    expect(JSON.parse(storage.items.get(LOCAL_SAVE_KEY) ?? "")).toMatchObject({
      version: CURRENT_SAVE_VERSION,
    });
    expect(await saves.load()).toEqual({ ok: true, value: save });
  });

  it("reports damaged or tampered saves as unreadable", async () => {
    const storage = new MemoryStorage();
    const saves = createLocalSaveRepository(() => storage);
    for (const raw of [
      "{not json",
      "[]",
      JSON.stringify({ ...save, version: CURRENT_SAVE_VERSION, money: -1 }),
    ]) {
      storage.setItem(LOCAL_SAVE_KEY, raw);
      const loaded = await saves.load();
      expect(loaded.ok === false && loaded.error.kind).toBe("unreadable");
    }
  });

  it("reports blocked or full storage as unavailable", async () => {
    const saves = createLocalSaveRepository(blocked);
    const loaded = await saves.load();
    expect(loaded.ok === false && loaded.error.kind).toBe("unavailable");

    const full = new MemoryStorage();
    full.setItem = () => {
      throw new Error("QuotaExceededError");
    };
    const written = await createLocalSaveRepository(() => full).save(save);
    expect(written).toEqual({
      ok: false,
      error: { kind: "unavailable", detail: "QuotaExceededError" },
    });
  });
});

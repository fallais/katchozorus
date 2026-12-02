import { describe, expect, it } from "vitest";
import type { KeyValueStorage } from "../save/localSaveRepository";
import { createLocalSettingsRepository, LOCAL_SETTINGS_KEY } from "./localSettingsRepository";

const memory = (): KeyValueStorage & { items: Map<string, string> } => {
  const items = new Map<string, string>();
  return {
    items,
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => void items.set(key, value),
  };
};

describe("local settings repository", () => {
  it("stores and loads settings", async () => {
    const storage = memory();
    const settings = createLocalSettingsRepository(() => storage);
    expect(await settings.load()).toEqual({ ok: true, value: null });
    await settings.save({ language: "fr" });
    expect(await settings.load()).toEqual({ ok: true, value: { language: "fr" } });
  });

  it("rejects unknown languages and damaged data", async () => {
    const storage = memory();
    const settings = createLocalSettingsRepository(() => storage);
    for (const raw of ['{"language":"xx"}', "{oops"]) {
      storage.setItem(LOCAL_SETTINGS_KEY, raw);
      const loaded = await settings.load();
      expect(loaded.ok === false && loaded.error.kind).toBe("unreadable");
    }
  });

  it("reports blocked storage", async () => {
    const settings = createLocalSettingsRepository(() => {
      throw new Error("denied");
    });
    const loaded = await settings.load();
    expect(loaded.ok === false && loaded.error.kind).toBe("unavailable");
  });
});

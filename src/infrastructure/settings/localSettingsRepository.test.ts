import { describe, expect, it } from "vitest";
import { DEFAULT_EFFECTS_VOLUME, DEFAULT_MUSIC_VOLUME } from "@/application/settings/volume";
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
    await settings.save({ language: "fr", musicVolume: 2, effectsVolume: 3 });
    expect(await settings.load()).toEqual({
      ok: true,
      value: { language: "fr", musicVolume: 2, effectsVolume: 3 },
    });
  });

  it("gives settings stored before music or sounds existed the default volumes", async () => {
    const storage = memory();
    storage.setItem(LOCAL_SETTINGS_KEY, '{"language":"fr"}');
    const settings = createLocalSettingsRepository(() => storage);
    expect(await settings.load()).toEqual({
      ok: true,
      value: {
        language: "fr",
        musicVolume: DEFAULT_MUSIC_VOLUME,
        effectsVolume: DEFAULT_EFFECTS_VOLUME,
      },
    });
  });

  it("rejects unknown languages, volumes out of range and damaged data", async () => {
    const storage = memory();
    const settings = createLocalSettingsRepository(() => storage);
    for (const raw of ['{"language":"xx"}', '{"language":"fr","musicVolume":9}', "{oops"]) {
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

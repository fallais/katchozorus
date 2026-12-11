import { describe, expect, it } from "vitest";
import { err, ok } from "@/domain/shared/result";
import type { SettingsRepository } from "../ports/SettingsRepository";
import { loadSettings } from "./loadSettings";

const repository = (load: SettingsRepository["load"]): SettingsRepository => ({
  load,
  save: () => Promise.resolve(ok(undefined)),
});

describe("loadSettings", () => {
  it("returns stored settings", async () => {
    const stored = repository(() =>
      Promise.resolve(ok({ language: "fr" as const, musicVolume: 2, effectsVolume: 1 })),
    );
    expect(
      await loadSettings(stored, { language: "en", musicVolume: 4, effectsVolume: 3 }),
    ).toEqual({ language: "fr", musicVolume: 2, effectsVolume: 1 });
  });

  it("falls back to the defaults when nothing is stored or storage fails", async () => {
    const empty = repository(() => Promise.resolve(ok(null)));
    const broken = repository(() =>
      Promise.resolve(err({ kind: "unavailable" as const, detail: "blocked" })),
    );
    const defaults = { language: "fr" as const, musicVolume: 4, effectsVolume: 3 };
    expect(await loadSettings(empty, defaults)).toEqual(defaults);
    expect(await loadSettings(broken, defaults)).toEqual(defaults);
  });
});

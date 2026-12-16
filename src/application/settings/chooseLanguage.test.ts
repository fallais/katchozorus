import { describe, expect, it } from "vitest";
import { err, ok, type Result } from "@/domain/shared/result";
import type { SettingsError, SettingsRepository } from "../ports/SettingsRepository";
import { chooseLanguage } from "./chooseLanguage";
import type { Settings } from "./Settings";

const DEFAULTS: Settings = { language: "en", musicVolume: 6, effectsVolume: 6 };

function repository(stored: Settings | null, failSave = false) {
  const saved: Settings[] = [];
  const repo: SettingsRepository = {
    load: async () => ok(stored),
    save: async (settings): Promise<Result<void, SettingsError>> => {
      if (failSave) return err({ kind: "unavailable", detail: "quota" });
      saved.push(settings);
      return ok(undefined);
    },
  };
  return { repo, saved };
}

describe("choosing a language", () => {
  it("keeps the player's other settings", async () => {
    const { repo, saved } = repository({ language: "en", musicVolume: 2, effectsVolume: 9 });
    const chosen = { language: "fr", musicVolume: 2, effectsVolume: 9 } as const;
    expect(await chooseLanguage(repo, "fr", DEFAULTS)).toEqual(ok(chosen));
    expect(saved).toEqual([chosen]);
  });

  it("starts from the defaults when nothing is stored yet", async () => {
    const { repo, saved } = repository(null);
    expect(await chooseLanguage(repo, "fr", DEFAULTS)).toEqual(ok({ ...DEFAULTS, language: "fr" }));
    expect(saved).toHaveLength(1);
  });

  it("reports a choice that could not be remembered", async () => {
    const { repo } = repository(null, true);
    expect(await chooseLanguage(repo, "fr", DEFAULTS)).toEqual(
      err({ kind: "unavailable", detail: "quota" }),
    );
  });
});

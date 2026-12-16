import type { Language } from "@/domain/shared/language";
import { err, ok, type Result } from "@/domain/shared/result";
import type { SettingsError, SettingsRepository } from "../ports/SettingsRepository";
import { loadSettings } from "./loadSettings";
import type { Settings } from "./Settings";

/** Remembers the language the player picked, keeping the rest of their settings as they were. */
export async function chooseLanguage(
  repository: SettingsRepository,
  language: Language,
  defaults: Settings,
): Promise<Result<Settings, SettingsError>> {
  const chosen = { ...(await loadSettings(repository, defaults)), language };
  const saved = await repository.save(chosen);
  return saved.ok ? ok(chosen) : err(saved.error);
}

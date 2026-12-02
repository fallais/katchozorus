import type { SettingsRepository } from "../ports/SettingsRepository";
import type { Settings } from "./Settings";

/**
 * Settings are a convenience: when they are missing or cannot be read, the game still starts
 * with the defaults instead of failing.
 */
export async function loadSettings(
  repository: SettingsRepository,
  defaults: Settings,
): Promise<Settings> {
  const loaded = await repository.load();
  return loaded.ok && loaded.value !== null ? loaded.value : defaults;
}

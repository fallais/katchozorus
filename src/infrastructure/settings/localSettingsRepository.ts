import { z } from "zod";
import type { SettingsRepository } from "@/application/ports/SettingsRepository";
import {
  DEFAULT_EFFECTS_VOLUME,
  DEFAULT_MUSIC_VOLUME,
  VOLUME_STEPS,
} from "@/application/settings/volume";
import { LANGUAGES } from "@/domain/shared/language";
import { err, ok } from "@/domain/shared/result";
import type { StorageProvider } from "../save/localSaveRepository";

export const LOCAL_SETTINGS_KEY = "katchozorus.settings";

const volume = (fallback: number) => z.number().int().min(0).max(VOLUME_STEPS).default(fallback);

/** Settings stored before music or sound effects existed get the default volume for them. */
const settingsSchema = z.object({
  language: z.enum(LANGUAGES),
  musicVolume: volume(DEFAULT_MUSIC_VOLUME),
  effectsVolume: volume(DEFAULT_EFFECTS_VOLUME),
});

const describe = (error: unknown): string =>
  error instanceof Error ? error.message : String(error);

export function createLocalSettingsRepository(
  storage: StorageProvider,
  key: string = LOCAL_SETTINGS_KEY,
): SettingsRepository {
  return {
    load() {
      let raw: string | null;
      try {
        raw = storage().getItem(key);
      } catch (error) {
        return Promise.resolve(err({ kind: "unavailable", detail: describe(error) }));
      }
      if (raw === null) return Promise.resolve(ok(null));
      let parsed: unknown;
      try {
        parsed = JSON.parse(raw);
      } catch (error) {
        return Promise.resolve(err({ kind: "unreadable", detail: describe(error) }));
      }
      const settings = settingsSchema.safeParse(parsed);
      return Promise.resolve(
        settings.success
          ? ok(settings.data)
          : err({ kind: "unreadable", detail: settings.error.message }),
      );
    },

    save(settings) {
      try {
        storage().setItem(key, JSON.stringify(settings));
        return Promise.resolve(ok(undefined));
      } catch (error) {
        return Promise.resolve(err({ kind: "unavailable", detail: describe(error) }));
      }
    },
  };
}

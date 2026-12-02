import type { Result } from "@/domain/shared/result";
import type { Settings } from "../settings/Settings";

export type SettingsError = {
  readonly kind: "unreadable" | "unavailable";
  readonly detail: string;
};

export interface SettingsRepository {
  /** `null` when nothing has been stored yet. */
  load(): Promise<Result<Settings | null, SettingsError>>;
  save(settings: Settings): Promise<Result<void, SettingsError>>;
}

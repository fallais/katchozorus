import type { SaveData } from "@/domain/save/saveData";
import type { Result } from "@/domain/shared/result";

export type SaveLoadError =
  /** Something is stored but cannot be read back: damaged, tampered with, or from a newer build. */
  | { readonly kind: "unreadable"; readonly detail: string }
  /** The storage itself cannot be reached, e.g. disabled by browser privacy settings. */
  | { readonly kind: "unavailable"; readonly detail: string };

export type SaveWriteError = { readonly kind: "unavailable"; readonly detail: string };

export interface SaveRepository {
  /** `null` when there is no saved game yet. */
  load(): Promise<Result<SaveData | null, SaveLoadError>>;
  save(data: SaveData): Promise<Result<void, SaveWriteError>>;
}

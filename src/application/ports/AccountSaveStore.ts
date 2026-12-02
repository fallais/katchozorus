import type { SaveData } from "@/domain/save/saveData";
import type { Result } from "@/domain/shared/result";
import type { SaveLoadError } from "./SaveRepository";

export type StoreOutcome =
  { readonly stored: true } | { readonly stored: false; readonly currentSavedAt: number };

/** Server-side storage of one save per account. */
export interface AccountSaveStore {
  find(accountId: string): Promise<Result<SaveData | null, SaveLoadError>>;
  /**
   * Stores `data` unless the account already holds a save with a later `savedAt`. The check and
   * the write must be atomic, so two devices saving at once cannot overwrite the newer save.
   */
  storeIfNotOlder(accountId: string, data: SaveData): Promise<StoreOutcome>;
}

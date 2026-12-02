import type { SaveData } from "@/domain/save/saveData";
import { err, ok, type Result } from "@/domain/shared/result";
import type { AccountSaveStore } from "../ports/AccountSaveStore";
import type { SaveLoadError } from "../ports/SaveRepository";

export type UploadError = { readonly kind: "newerExists"; readonly savedAt: number };

export interface AccountSaves {
  download(accountId: string): Promise<Result<SaveData | null, SaveLoadError>>;
  /** Keeps whichever save is newest, so an outdated device cannot erase later progress. */
  upload(accountId: string, data: SaveData): Promise<Result<void, UploadError>>;
}

export function createAccountSaves(store: AccountSaveStore): AccountSaves {
  return {
    download: (accountId) => store.find(accountId),
    async upload(accountId, data) {
      const outcome = await store.storeIfNotOlder(accountId, data);
      return outcome.stored
        ? ok(undefined)
        : err({ kind: "newerExists", savedAt: outcome.currentSavedAt });
    },
  };
}

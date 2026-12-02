import type { SaveData } from "@/domain/save/saveData";
import type { Result } from "@/domain/shared/result";

export type CloudSaveError =
  | { readonly kind: "signedOut" }
  /** Network failure or server error; trying again later may work. */
  | { readonly kind: "unreachable"; readonly detail: string }
  /** The server refused the save or sent something unreadable; retrying will not help. */
  | { readonly kind: "rejected"; readonly detail: string };

export type CloudUploadError =
  | CloudSaveError
  /** The account already holds a save made later, e.g. on another device. */
  | { readonly kind: "newerExists"; readonly savedAt: number };

/** The signed-in player's save, kept on the server. */
export interface CloudSaveRepository {
  load(): Promise<Result<SaveData | null, CloudSaveError>>;
  save(data: SaveData): Promise<Result<void, CloudUploadError>>;
}

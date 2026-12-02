import type {
  SaveLoadError,
  SaveRepository,
  SaveWriteError,
} from "@/application/ports/SaveRepository";
import type { SaveData } from "@/domain/save/saveData";
import { err, ok, type Result } from "@/domain/shared/result";
import { decodeSave, encodeSave, type SaveDecodeError } from "./saveCodec";

export const LOCAL_SAVE_KEY = "saurix.save";

export type KeyValueStorage = Pick<Storage, "getItem" | "setItem">;

/** Reading `window.localStorage` itself throws when the browser blocks storage, hence a getter. */
export type StorageProvider = () => KeyValueStorage;

const describe = (error: unknown): string =>
  error instanceof Error ? error.message : String(error);

function describeDecodeError(error: SaveDecodeError): string {
  switch (error.kind) {
    case "malformed":
      return "The save is not a valid save file";
    case "unsupportedVersion":
      return `Save version ${error.version} is not supported by this build`;
    case "invalid":
      return error.issues.join("; ");
  }
}

export function createLocalSaveRepository(
  storage: StorageProvider,
  key: string = LOCAL_SAVE_KEY,
): SaveRepository {
  return {
    load(): Promise<Result<SaveData | null, SaveLoadError>> {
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
      const decoded = decodeSave(parsed);
      return Promise.resolve(
        decoded.ok
          ? ok(decoded.value)
          : err({ kind: "unreadable", detail: describeDecodeError(decoded.error) }),
      );
    },

    save(data: SaveData): Promise<Result<void, SaveWriteError>> {
      try {
        storage().setItem(key, JSON.stringify(encodeSave(data)));
        return Promise.resolve(ok(undefined));
      } catch (error) {
        return Promise.resolve(err({ kind: "unavailable", detail: describe(error) }));
      }
    },
  };
}

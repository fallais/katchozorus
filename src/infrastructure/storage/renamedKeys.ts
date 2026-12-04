import {
  LOCAL_SAVE_KEY,
  type KeyValueStorage,
  type StorageProvider,
} from "../save/localSaveRepository";
import { LOCAL_SETTINGS_KEY } from "../settings/localSettingsRepository";

type RenamableStorage = KeyValueStorage & Pick<Storage, "removeItem">;

/** Keys the game stored under its working title, by the key that replaced them. */
export const FORMER_KEYS: Readonly<Record<string, string>> = {
  [LOCAL_SAVE_KEY]: "saurix.save",
  [LOCAL_SETTINGS_KEY]: "saurix.settings",
};

/**
 * Lets renamed keys keep their data: a key never written yet reads its former key's value, and the
 * first write under the new key drops the former one, so the move happens once and nothing is lost.
 */
export function withRenamedKeys(
  storage: () => RenamableStorage,
  formerKeys: Readonly<Record<string, string>>,
): StorageProvider {
  return () => {
    const inner = storage();
    return {
      getItem(key) {
        const value = inner.getItem(key);
        const former = formerKeys[key];
        return value !== null || former === undefined ? value : inner.getItem(former);
      },
      setItem(key, value) {
        inner.setItem(key, value);
        const former = formerKeys[key];
        if (former !== undefined) inner.removeItem(former);
      },
    };
  };
}

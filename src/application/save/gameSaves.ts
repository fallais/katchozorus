import type { SaveData } from "@/domain/save/saveData";
import { err, ok, type Result } from "@/domain/shared/result";
import type { CloudSaveRepository, CloudUploadError } from "../ports/CloudSaveRepository";
import type { SaveLoadError, SaveRepository, SaveWriteError } from "../ports/SaveRepository";

/**
 * What happened to the account copy when the game was saved. `signedOut` also covers builds that
 * have no online accounts at all.
 */
export type CloudBackup = "synced" | "signedOut" | "unreachable" | "newerElsewhere" | "rejected";

export interface SaveReceipt {
  readonly cloud: CloudBackup;
}

/**
 * The game's saves: always on this device, and also on the player's account when signed in.
 * Without a cloud repository, as in the static demo, they stay on the device.
 */
export interface GameSaves {
  /** The newest of the device and account copies; `null` when neither exists. */
  load(): Promise<Result<SaveData | null, SaveLoadError>>;
  save(data: SaveData): Promise<Result<SaveReceipt, SaveWriteError>>;
}

const BACKUP_BY_ERROR: Readonly<Record<CloudUploadError["kind"], CloudBackup>> = {
  signedOut: "signedOut",
  unreachable: "unreachable",
  rejected: "rejected",
  newerExists: "newerElsewhere",
};

export function createGameSaves(
  device: SaveRepository,
  cloud: CloudSaveRepository | null,
): GameSaves {
  if (cloud === null) return deviceOnly(device);
  return {
    async load() {
      const [local, remote] = await Promise.all([device.load(), cloud.load()]);
      if (!remote.ok || remote.value === null) return local;
      const localSave = local.ok ? local.value : null;
      if (localSave !== null && localSave.savedAt >= remote.value.savedAt) return local;
      // The device copy only makes later loads work offline; the account copy stays the source,
      // so failing to refresh it loses nothing.
      await device.save(remote.value);
      return ok(remote.value);
    },

    async save(data) {
      const [local, remote] = await Promise.all([device.save(data), cloud.save(data)]);
      const backup: CloudBackup = remote.ok ? "synced" : BACKUP_BY_ERROR[remote.error.kind];
      if (!local.ok && backup !== "synced") return err(local.error);
      return ok({ cloud: backup });
    },
  };
}

function deviceOnly(device: SaveRepository): GameSaves {
  return {
    load: () => device.load(),
    async save(data) {
      const local = await device.save(data);
      return local.ok ? ok({ cloud: "signedOut" }) : err(local.error);
    },
  };
}

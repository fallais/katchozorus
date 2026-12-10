import { err, ok, type Result } from "@/domain/shared/result";

export type SavePayload = Readonly<Record<string, unknown>>;
export type SaveMigration = (payload: SavePayload) => SavePayload;

export type MigrationError =
  | { readonly kind: "malformed" }
  | { readonly kind: "unsupportedVersion"; readonly version: number };

const isRecord = (value: unknown): value is SavePayload =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** Version 2 redrew the world as large zones, so version-1 maps and positions no longer exist. */
const WORLD_2_HOME = { mapId: "verdant-hollow", x: 28, y: 31, facing: "down" } as const;

/** Entry N upgrades a version-N payload to version N+1. Never edit a released entry; append a new one. */
export const SAVE_MIGRATIONS: Readonly<Record<number, SaveMigration>> = {
  1: (payload) => ({
    ...payload,
    player: { ...(isRecord(payload.player) ? payload.player : {}), ...WORLD_2_HOME },
  }),
  2: (payload) => ({ ...payload, quests: {} }),
  3: (payload) => ({ ...payload, professions: { herbalism: 0, mining: 0 }, gathered: {} }),
};

export function migrateSave(
  raw: unknown,
  targetVersion: number,
  migrations: Readonly<Record<number, SaveMigration>>,
): Result<SavePayload, MigrationError> {
  if (!isRecord(raw)) return err({ kind: "malformed" });
  const { version } = raw;
  if (typeof version !== "number" || !Number.isInteger(version) || version < 1) {
    return err({ kind: "malformed" });
  }
  if (version > targetVersion) return err({ kind: "unsupportedVersion", version });

  let payload = raw;
  for (let current = version; current < targetVersion; current += 1) {
    const migration = migrations[current];
    if (!migration) return err({ kind: "unsupportedVersion", version: current });
    const next = migration(payload);
    if (!isRecord(next)) return err({ kind: "malformed" });
    payload = { ...next, version: current + 1 };
  }
  return ok(payload);
}

import {
  MAX_PROFESSION_LEVEL,
  PROFESSIONS,
  professionLevel,
  SELF_TAUGHT_LEVEL,
} from "@/domain/profession/profession";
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

/** Version 5 laid every region out on the continent's grid, so their old positions moved. */
const WORLD_5_HOME = { mapId: "fernhollow-cave", x: 3, y: 5, facing: "up" } as const;

/** Version 7 remembers the continents visited; until then, there was only one to visit. */
const WORLD_7_CONTINENTS = ["laurasia"] as const;

/**
 * Version 5 caps professions until a master teaches more; a profession already past the first cap
 * keeps every level it earned, up to the cap of its rank.
 */
function capsFor(professions: unknown): Record<string, number> {
  const record = isRecord(professions) ? professions : {};
  return Object.fromEntries(
    PROFESSIONS.map((profession) => {
      const xp = record[profession];
      const level = typeof xp === "number" && Number.isFinite(xp) ? professionLevel(xp) : 1;
      const rank = Math.ceil(level / SELF_TAUGHT_LEVEL) * SELF_TAUGHT_LEVEL;
      return [profession, Math.min(MAX_PROFESSION_LEVEL, Math.max(SELF_TAUGHT_LEVEL, rank))];
    }),
  );
}

/** Entry N upgrades a version-N payload to version N+1. Never edit a released entry; append a new one. */
export const SAVE_MIGRATIONS: Readonly<Record<number, SaveMigration>> = {
  1: (payload) => ({
    ...payload,
    player: { ...(isRecord(payload.player) ? payload.player : {}), ...WORLD_2_HOME },
  }),
  2: (payload) => ({ ...payload, quests: {} }),
  3: (payload) => ({ ...payload, professions: { herbalism: 0, mining: 0 }, gathered: {} }),
  4: (payload) => ({
    ...payload,
    player: { ...(isRecord(payload.player) ? payload.player : {}), ...WORLD_5_HOME },
    professionCaps: capsFor(payload.professions),
    gathered: {},
  }),
  5: (payload) => ({
    ...payload,
    dex: { ...(isRecord(payload.dex) ? payload.dex : {}), fossils: {} },
    professions: { ...(isRecord(payload.professions) ? payload.professions : {}), digging: 0 },
    professionCaps: {
      ...(isRecord(payload.professionCaps) ? payload.professionCaps : {}),
      digging: SELF_TAUGHT_LEVEL,
    },
  }),
  6: (payload) => ({ ...payload, continents: WORLD_7_CONTINENTS }),
  7: (payload) => ({ ...payload, linkedRest: null }),
  8: (payload) => ({ ...payload, daily: { day: 0, taken: {} } }),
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

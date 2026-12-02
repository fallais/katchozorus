import type { SaveData } from "@/domain/save/saveData";
import { err, ok, type Result } from "@/domain/shared/result";
import {
  migrateSave,
  SAVE_MIGRATIONS,
  type MigrationError,
  type SaveMigration,
} from "./migrations";
import { CURRENT_SAVE_VERSION, saveFileSchema, type SaveFile } from "./saveSchema";

export type SaveDecodeError =
  MigrationError | { readonly kind: "invalid"; readonly issues: readonly string[] };

export function encodeSave(data: SaveData): SaveFile {
  return { ...data, version: CURRENT_SAVE_VERSION };
}

export function decodeSave(
  raw: unknown,
  migrations: Readonly<Record<number, SaveMigration>> = SAVE_MIGRATIONS,
): Result<SaveData, SaveDecodeError> {
  const migrated = migrateSave(raw, CURRENT_SAVE_VERSION, migrations);
  if (!migrated.ok) return migrated;

  const parsed = saveFileSchema.safeParse(migrated.value);
  if (!parsed.success) {
    return err({
      kind: "invalid",
      issues: parsed.error.issues.map(
        (issue) => `${issue.path.join(".") || "(root)"}: ${issue.message}`,
      ),
    });
  }
  const { version: _version, ...data } = parsed.data;
  return ok(data);
}

export function describeDecodeError(error: SaveDecodeError): string {
  switch (error.kind) {
    case "malformed":
      return "The save is not a valid save file";
    case "unsupportedVersion":
      return `Save version ${error.version} is not supported by this build`;
    case "invalid":
      return error.issues.join("; ");
  }
}

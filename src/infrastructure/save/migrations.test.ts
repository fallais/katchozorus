import { describe, expect, it } from "vitest";
import { migrateSave, type SaveMigration } from "./migrations";

const migrations: Record<number, SaveMigration> = {
  1: (payload) => ({ ...payload, money: 0 }),
  2: ({ name, ...rest }) => ({ ...rest, player: { name } }),
};

describe("migrateSave", () => {
  it("applies every step in order and stamps the new version", () => {
    const result = migrateSave({ version: 1, name: "Ada" }, 3, migrations);
    expect(result).toEqual({ ok: true, value: { version: 3, money: 0, player: { name: "Ada" } } });
  });

  it("returns current-version payloads untouched", () => {
    const payload = { version: 3, money: 5 };
    expect(migrateSave(payload, 3, migrations)).toEqual({ ok: true, value: payload });
  });

  it("refuses saves from a newer build", () => {
    expect(migrateSave({ version: 4 }, 3, migrations)).toEqual({
      ok: false,
      error: { kind: "unsupportedVersion", version: 4 },
    });
  });

  it("reports a gap in the migration chain", () => {
    expect(migrateSave({ version: 1 }, 3, { 1: migrations[1] as SaveMigration })).toEqual({
      ok: false,
      error: { kind: "unsupportedVersion", version: 2 },
    });
  });

  it.each([null, "save", [], {}, { version: "1" }, { version: 0 }, { version: 1.5 }])(
    "rejects malformed payload %j",
    (raw) => {
      expect(migrateSave(raw, 3, migrations)).toEqual({ ok: false, error: { kind: "malformed" } });
    },
  );
});

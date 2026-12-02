import { PGlite } from "@electric-sql/pglite";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { ok } from "@/domain/shared/result";
import { sampleSave } from "../save/testing/sampleSave";
import type { SaurixDatabase } from "./database";
import { createDrizzleAccountSaveStore } from "./drizzleAccountSaveStore";
import { save, schema, user } from "./schema";

const MIGRATIONS = new URL("../../../drizzle", import.meta.url).pathname;

const pg = drizzle(new PGlite(), { schema });
const db: SaurixDatabase = pg;

beforeAll(() => migrate(pg, { migrationsFolder: MIGRATIONS }));

beforeEach(async () => {
  await db.delete(user);
  await db.insert(user).values([
    { id: "ada", name: "Ada", email: "ada@example.test" },
    { id: "bo", name: "Bo", email: "bo@example.test" },
  ]);
});

describe("drizzle account save store", () => {
  it("finds nothing before the first upload", async () => {
    expect(await createDrizzleAccountSaveStore(db).find("ada")).toEqual(ok(null));
  });

  it("stores and reads back a save per account", async () => {
    const store = createDrizzleAccountSaveStore(db);
    expect(await store.storeIfNotOlder("ada", sampleSave())).toEqual({ stored: true });
    expect(await store.find("ada")).toEqual(ok(sampleSave()));
    expect(await store.find("bo")).toEqual(ok(null));
  });

  it("replaces a save with a newer or equally recent one", async () => {
    const store = createDrizzleAccountSaveStore(db);
    await store.storeIfNotOlder("ada", sampleSave({ savedAt: 10 }));
    const newer = sampleSave({ savedAt: 20, money: 900 });
    expect(await store.storeIfNotOlder("ada", newer)).toEqual({ stored: true });
    expect(await store.storeIfNotOlder("ada", newer)).toEqual({ stored: true });
    expect(await store.find("ada")).toEqual(ok(newer));
  });

  it("keeps the newer save when an older one arrives", async () => {
    const store = createDrizzleAccountSaveStore(db);
    await store.storeIfNotOlder("ada", sampleSave({ savedAt: 20 }));
    expect(await store.storeIfNotOlder("ada", sampleSave({ savedAt: 10 }))).toEqual({
      stored: false,
      currentSavedAt: 20,
    });
    expect(await store.find("ada")).toEqual(ok(sampleSave({ savedAt: 20 })));
  });

  it("reports a stored save this build cannot read", async () => {
    const store = createDrizzleAccountSaveStore(db);
    await store.storeIfNotOlder("ada", sampleSave());
    await db
      .update(save)
      .set({ data: { version: 999 } })
      .where(eq(save.userId, "ada"));
    const found = await store.find("ada");
    expect(found.ok).toBe(false);
    if (!found.ok) expect(found.error.kind).toBe("unreadable");
  });

  it("deletes the save with its account", async () => {
    const store = createDrizzleAccountSaveStore(db);
    await store.storeIfNotOlder("ada", sampleSave());
    await db.delete(user).where(eq(user.id, "ada"));
    expect(await store.find("ada")).toEqual(ok(null));
  });
});

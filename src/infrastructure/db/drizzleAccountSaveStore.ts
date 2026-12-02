import { eq, lte, sql } from "drizzle-orm";
import type { AccountSaveStore } from "@/application/ports/AccountSaveStore";
import { err, ok } from "@/domain/shared/result";
import { decodeSave, describeDecodeError, encodeSave } from "../save/saveCodec";
import type { SaurixDatabase } from "./database";
import { save } from "./schema";

export function createDrizzleAccountSaveStore(db: SaurixDatabase): AccountSaveStore {
  const savedAtOf = async (accountId: string): Promise<number | undefined> => {
    const [row] = await db
      .select({ savedAt: save.savedAt })
      .from(save)
      .where(eq(save.userId, accountId));
    return row?.savedAt;
  };

  return {
    async find(accountId) {
      const [row] = await db
        .select({ data: save.data })
        .from(save)
        .where(eq(save.userId, accountId));
      if (row === undefined) return ok(null);
      const decoded = decodeSave(row.data);
      return decoded.ok
        ? ok(decoded.value)
        : err({ kind: "unreadable", detail: describeDecodeError(decoded.error) });
    },

    async storeIfNotOlder(accountId, data) {
      const file = encodeSave(data);
      const written = await db
        .insert(save)
        .values({ userId: accountId, version: file.version, savedAt: data.savedAt, data: file })
        .onConflictDoUpdate({
          target: save.userId,
          set: {
            version: sql`excluded.version`,
            savedAt: sql`excluded.saved_at`,
            data: sql`excluded.data`,
            updatedAt: sql`now()`,
          },
          setWhere: lte(save.savedAt, sql`excluded.saved_at`),
        })
        .returning({ userId: save.userId });
      if (written.length > 0) return { stored: true };

      const currentSavedAt = await savedAtOf(accountId);
      if (currentSavedAt === undefined) {
        throw new Error(`The save of account ${accountId} vanished while being replaced`);
      }
      return { stored: false, currentSavedAt };
    },
  };
}

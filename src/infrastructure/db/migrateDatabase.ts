import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";

/** Any constant works; it only has to be the same for every copy of the app. */
const MIGRATION_LOCK = 4_242_001;

export interface RetryPolicy {
  readonly attempts: number;
  readonly delayMs: number;
  readonly sleep: (ms: number) => Promise<void>;
  readonly onRetry: (attempt: number, error: unknown) => void;
}

/** Runs `task` until it succeeds or the attempts run out, then fails with the last error. */
export async function retrying<T>(task: () => Promise<T>, policy: RetryPolicy): Promise<T> {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await task();
    } catch (error) {
      if (attempt >= policy.attempts) throw error;
      policy.onRetry(attempt, error);
      await policy.sleep(policy.delayMs);
    }
  }
}

/**
 * Applies the pending migrations. Every new pod migrates before it starts, so several can try at
 * once during a rollout; a session advisory lock on the one connection makes them take turns, and
 * the ones that come after find nothing left to do.
 */
export async function migrateDatabase(url: string, migrationsFolder: string): Promise<void> {
  const sql = postgres(url, { max: 1, onnotice: () => undefined });
  try {
    await sql`select pg_advisory_lock(${MIGRATION_LOCK})`;
    await migrate(drizzle(sql), { migrationsFolder });
  } finally {
    await sql.end();
  }
}

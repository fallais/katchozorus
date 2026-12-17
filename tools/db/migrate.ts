import { existsSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";
import { z } from "zod";
import { migrateDatabase, retrying } from "@/infrastructure/db/migrateDatabase";

const describe = (error: unknown): string =>
  error instanceof Error ? error.message : String(error);

async function main(): Promise<void> {
  // Next.js loads .env.local for the app; this runs outside it. In a container the env is set.
  if (existsSync(".env.local")) process.loadEnvFile(".env.local");
  const env = z
    .object({
      DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),
      MIGRATIONS_FOLDER: z.string().min(1).default("src/infrastructure/db/migrations"),
    })
    .parse(process.env);

  // A fresh database can take a minute to accept connections; waiting here beats a crash loop.
  await retrying(() => migrateDatabase(env.DATABASE_URL, env.MIGRATIONS_FOLDER), {
    attempts: 30,
    delayMs: 4000,
    sleep: (ms) => sleep(ms),
    onRetry: (attempt, error) => {
      console.warn(`Database not ready (attempt ${attempt}): ${describe(error)}`);
    },
  });
  process.stdout.write("Database is up to date.\n");
}

main().catch((error: unknown) => {
  console.error(`Migration failed: ${describe(error)}`);
  process.exitCode = 1;
});

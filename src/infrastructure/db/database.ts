import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { schema } from "./schema";

/** Any Postgres driver works, so tests can run against an in-process database. */
export type SaurixDatabase = PgDatabase<PgQueryResultHKT, typeof schema>;

export function connectDatabase(url: string): SaurixDatabase {
  return drizzle(postgres(url), { schema });
}

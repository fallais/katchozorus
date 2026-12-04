import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { schema } from "./schema";

/** Any Postgres driver works, so tests can run against an in-process database. */
export type GameDatabase = PgDatabase<PgQueryResultHKT, typeof schema>;

export function connectDatabase(url: string): GameDatabase {
  return drizzle(postgres(url), { schema });
}

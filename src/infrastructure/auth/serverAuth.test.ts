import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { beforeAll, describe, expect, it } from "vitest";
import type { SignInEmailRejection } from "@/application/account/screenSignInEmail";
import { err, ok, type Result } from "@/domain/shared/result";
import type { GameDatabase } from "../db/database";
import { schema } from "../db/schema";
import type { Mailer } from "../mail/smtpMailer";
import { createServerAuth } from "./serverAuth";

const MIGRATIONS = new URL("../../../drizzle", import.meta.url).pathname;
const BASE_URL = "http://katchozorus.test";

const pg = drizzle(new PGlite(), { schema });
const db: GameDatabase = pg;

beforeAll(() => migrate(pg, { migrationsFolder: MIGRATIONS }));

function server(screened: Readonly<Record<string, SignInEmailRejection>>) {
  const sent: string[] = [];
  const mailer: Mailer = {
    send: async (to) => {
      sent.push(to);
    },
  };
  const auth = createServerAuth({
    db,
    env: {
      DATABASE_URL: "postgres://unused@localhost/unused",
      BETTER_AUTH_SECRET: "a-test-secret-that-is-long-enough-to-pass",
      BETTER_AUTH_URL: BASE_URL,
      SMTP_URL: "smtp://localhost:1025",
      MAIL_FROM: "Katchozorus <no-reply@katchozorus.test>",
    },
    mailer,
    screenEmail: async (email): Promise<Result<void, SignInEmailRejection>> => {
      const rejection = screened[email];
      return rejection === undefined ? ok(undefined) : err(rejection);
    },
  });
  const askForLink = (email: string) =>
    auth.handler(
      new Request(`${BASE_URL}/api/auth/sign-in/magic-link`, {
        method: "POST",
        headers: { "content-type": "application/json", origin: BASE_URL },
        body: JSON.stringify({ email, callbackURL: "/play" }),
      }),
    );
  return { sent, askForLink };
}

describe("server auth", () => {
  it("sends a sign-in link to an address that passes screening", async () => {
    const { sent, askForLink } = server({});
    const response = await askForLink("ada@example.test");
    expect(response.status).toBe(200);
    expect(sent).toEqual(["ada@example.test"]);
  });

  it.each([
    [{ kind: "disposableEmail" }, 422, "DISPOSABLE_EMAIL"],
    [{ kind: "noMailServer" }, 422, "NO_MAIL_SERVER"],
    [{ kind: "unverifiedEmail", detail: "ETIMEOUT" }, 503, "UNVERIFIED_EMAIL"],
  ] as const)("refuses %o without sending anything", async (rejection, status, code) => {
    const { sent, askForLink } = server({ "ada@burner.test": rejection });
    const response = await askForLink("ada@burner.test");
    expect(response.status).toBe(status);
    expect(await response.json()).toMatchObject({ code });
    expect(sent).toEqual([]);
  });
});

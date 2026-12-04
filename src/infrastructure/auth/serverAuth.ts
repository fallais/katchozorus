import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { magicLink } from "better-auth/plugins/magic-link";
import type { ServerEnv } from "../config/serverEnv";
import type { GameDatabase } from "../db/database";
import { schema } from "../db/schema";
import { emailLanguage, magicLinkEmail } from "../mail/magicLinkEmail";
import type { Mailer } from "../mail/smtpMailer";

export const MAGIC_LINK_MINUTES = 15;

interface ServerAuthDependencies {
  readonly db: GameDatabase;
  readonly env: ServerEnv;
  readonly mailer: Mailer;
}

export function createServerAuth({ db, env, mailer }: ServerAuthDependencies) {
  return betterAuth({
    appName: "Katchozorus",
    baseURL: env.BETTER_AUTH_URL,
    secret: env.BETTER_AUTH_SECRET,
    database: drizzleAdapter(db, { provider: "pg", schema }),
    rateLimit: { enabled: true, storage: "database" },
    plugins: [
      magicLink({
        expiresIn: MAGIC_LINK_MINUTES * 60,
        storeToken: "hashed",
        sendMagicLink: ({ email, url, metadata }) =>
          mailer.send(
            email,
            magicLinkEmail(url, emailLanguage(metadata?.language), MAGIC_LINK_MINUTES),
          ),
      }),
    ],
  });
}

export type ServerAuth = ReturnType<typeof createServerAuth>;

/** The signed-in account behind a request, or `null`. */
export async function accountIdOf(auth: ServerAuth, request: Request): Promise<string | null> {
  const session = await auth.api.getSession({ headers: request.headers });
  return session?.user.id ?? null;
}

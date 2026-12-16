import "server-only";
import { screenSignInEmail } from "@/application/account/screenSignInEmail";
import { createAccountSaves } from "@/application/save/accountSaves";
import { accountIdOf, createServerAuth, type ServerAuth } from "@/infrastructure/auth/serverAuth";
import { readServerEnv } from "@/infrastructure/config/serverEnv";
import { connectDatabase } from "@/infrastructure/db/database";
import { createDrizzleAccountSaveStore } from "@/infrastructure/db/drizzleAccountSaveStore";
import { createSaveApi, type SaveApi } from "@/infrastructure/http/saveApi";
import { createMailDomainDirectory } from "@/infrastructure/mail/mailDomainDirectory";
import { createSmtpMailer } from "@/infrastructure/mail/smtpMailer";

export interface ServerServices {
  readonly auth: ServerAuth;
  readonly saveApi: SaveApi;
}

let services: ServerServices | null = null;

/**
 * Built on first use rather than at import, so `next build` works without the runtime secrets,
 * and shared afterwards so every request reuses one database pool.
 */
export function serverServices(): ServerServices {
  if (services !== null) return services;
  const env = readServerEnv(process.env);
  const db = connectDatabase(env.DATABASE_URL);
  const mailDomains = createMailDomainDirectory();
  const auth = createServerAuth({
    db,
    env,
    mailer: createSmtpMailer(env.SMTP_URL, env.MAIL_FROM),
    screenEmail: (email) => screenSignInEmail(email, mailDomains),
  });
  services = {
    auth,
    saveApi: createSaveApi({
      accountIdOf: (request) => accountIdOf(auth, request),
      saves: createAccountSaves(createDrizzleAccountSaveStore(db)),
    }),
  };
  return services;
}

import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { magicLink } from "better-auth/plugins/magic-link";
import { z } from "zod";
import type { SignInEmailRejection } from "@/application/account/screenSignInEmail";
import type { Result } from "@/domain/shared/result";
import type { ServerEnv } from "../config/serverEnv";
import type { GameDatabase } from "../db/database";
import { schema } from "../db/schema";
import { emailLanguage, magicLinkEmail } from "../mail/magicLinkEmail";
import type { Mailer } from "../mail/smtpMailer";
import { SIGN_IN_REFUSALS } from "./signInRefusals";

export const MAGIC_LINK_MINUTES = 15;

interface ServerAuthDependencies {
  readonly db: GameDatabase;
  readonly env: ServerEnv;
  readonly mailer: Mailer;
  /** Decides whether an address may get a sign-in link at all. */
  readonly screenEmail: (email: string) => Promise<Result<void, SignInEmailRejection>>;
}

const MAGIC_LINK_PATH = "/sign-in/magic-link";

const signInRequest = z.object({ email: z.string() });

/** A malformed address is left for Better Auth to refuse with its own validation message. */
function refusal(rejection: Exclude<SignInEmailRejection, { kind: "malformedEmail" }>): APIError {
  switch (rejection.kind) {
    case "disposableEmail":
      return new APIError("UNPROCESSABLE_ENTITY", {
        code: SIGN_IN_REFUSALS.disposableEmail,
        message: "Throwaway email addresses cannot hold an account.",
      });
    case "noMailServer":
      return new APIError("UNPROCESSABLE_ENTITY", {
        code: SIGN_IN_REFUSALS.noMailServer,
        message: "This email domain does not receive mail.",
      });
    case "unverifiedEmail":
      return new APIError("SERVICE_UNAVAILABLE", {
        code: SIGN_IN_REFUSALS.unverifiedEmail,
        message: "This email address could not be checked right now.",
      });
  }
}

export function createServerAuth({ db, env, mailer, screenEmail }: ServerAuthDependencies) {
  return betterAuth({
    appName: "Katchozorus",
    baseURL: env.BETTER_AUTH_URL,
    secret: env.BETTER_AUTH_SECRET,
    database: drizzleAdapter(db, { provider: "pg", schema }),
    rateLimit: { enabled: true, storage: "database" },
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        if (ctx.path !== MAGIC_LINK_PATH) return;
        const request = signInRequest.safeParse(ctx.body);
        if (!request.success) return;
        const screened = await screenEmail(request.data.email);
        if (screened.ok || screened.error.kind === "malformedEmail") return;
        if (screened.error.kind === "unverifiedEmail") {
          ctx.context.logger.error(`Sign-in email lookup failed: ${screened.error.detail}`);
        }
        throw refusal(screened.error);
      }),
    },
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

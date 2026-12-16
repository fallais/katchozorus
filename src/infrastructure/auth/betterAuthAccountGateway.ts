import { createAuthClient } from "better-auth/client";
import { magicLinkClient } from "better-auth/client/plugins";
import type {
  AccountError,
  AccountGateway,
  SignInLinkError,
} from "@/application/ports/AccountGateway";
import { err, ok, type Result } from "@/domain/shared/result";
import { signInRefusalOf } from "./signInRefusals";

/** Where the sign-in link leads back to; failures are flagged so the page can explain them. */
export const SIGN_IN_RETURN_PATH = "/play";
export const SIGN_IN_FAILED_PARAM = "signIn";
export const SIGN_IN_FAILED_VALUE = "failed";

interface ClientError {
  readonly status: number;
  readonly message?: string | undefined;
  readonly code?: string | undefined;
}

const describe = (error: unknown): string =>
  error instanceof Error ? error.message : String(error);

const unreachable = (error: ClientError): AccountError => ({
  kind: "unreachable",
  detail: `HTTP ${error.status}${error.message ? `: ${error.message}` : ""}`,
});

/** The client resolves with `{ data, error }`, yet a broken network can still make it throw. */
async function attempt<T>(
  call: () => Promise<{ data: T; error: null } | { data: null; error: ClientError }>,
): Promise<Result<T, ClientError | AccountError>> {
  try {
    const response = await call();
    return response.error === null ? ok(response.data) : err(response.error);
  } catch (error) {
    return err({ kind: "unreachable", detail: describe(error) });
  }
}

const isAccountError = (error: ClientError | AccountError): error is AccountError =>
  "kind" in error;

export function createBetterAuthAccountGateway(
  options: { readonly baseURL?: string; readonly fetch?: typeof fetch } = {},
): AccountGateway {
  const client = createAuthClient({
    baseURL: options.baseURL,
    plugins: [magicLinkClient()],
    fetchOptions: options.fetch ? { customFetchImpl: options.fetch } : undefined,
  });

  return {
    async current() {
      const session = await attempt(() => client.getSession());
      if (!session.ok) {
        return err(isAccountError(session.error) ? session.error : unreachable(session.error));
      }
      return ok(session.value === null ? null : { email: session.value.user.email });
    },

    async sendSignInLink(email, language) {
      const sent = await attempt(() =>
        client.signIn.magicLink({
          email,
          callbackURL: SIGN_IN_RETURN_PATH,
          errorCallbackURL: `${SIGN_IN_RETURN_PATH}?${SIGN_IN_FAILED_PARAM}=${SIGN_IN_FAILED_VALUE}`,
          metadata: { language },
        }),
      );
      if (sent.ok) return ok(undefined);
      const error = sent.error;
      if (isAccountError(error)) return err(error);
      const reason = signInRefusalOf(error.code);
      if (reason !== null) return err({ kind: reason });
      const refused: SignInLinkError | null =
        error.status === 400
          ? { kind: "invalidEmail" }
          : error.status === 429
            ? { kind: "tooManyRequests" }
            : null;
      return err(refused ?? unreachable(error));
    },

    async signOut() {
      const signedOut = await attempt(() => client.signOut());
      if (signedOut.ok) return ok(undefined);
      return err(isAccountError(signedOut.error) ? signedOut.error : unreachable(signedOut.error));
    },
  };
}

/** Added by Better Auth next to our flag when a link fails. */
const AUTH_ERROR_PARAM = "error";

/**
 * Whether the page was opened from a sign-in link that failed. The flags are removed from the
 * address bar so a reload does not show the message again.
 */
export function takeSignInFailure(
  location: Pick<Location, "href">,
  history: Pick<History, "state" | "replaceState">,
): boolean {
  const url = new URL(location.href);
  if (url.searchParams.get(SIGN_IN_FAILED_PARAM) !== SIGN_IN_FAILED_VALUE) return false;
  url.searchParams.delete(SIGN_IN_FAILED_PARAM);
  url.searchParams.delete(AUTH_ERROR_PARAM);
  history.replaceState(history.state, "", url);
  return true;
}

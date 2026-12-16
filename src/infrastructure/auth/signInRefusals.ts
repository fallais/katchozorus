/**
 * Codes the server gives a refused sign-in request, so the client can tell the player why. Shared
 * by the server hook and the browser client; nothing here may reach for server-only code.
 */
export const SIGN_IN_REFUSALS = {
  disposableEmail: "DISPOSABLE_EMAIL",
  noMailServer: "NO_MAIL_SERVER",
  unverifiedEmail: "UNVERIFIED_EMAIL",
} as const;

export type SignInRefusal = keyof typeof SIGN_IN_REFUSALS;

export function signInRefusalOf(code: string | undefined): SignInRefusal | null {
  const entry = Object.entries(SIGN_IN_REFUSALS).find(([, value]) => value === code);
  return entry === undefined ? null : (entry[0] as SignInRefusal);
}

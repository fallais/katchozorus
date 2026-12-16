import { err, ok, type Result } from "@/domain/shared/result";
import type { MailDomainDirectory } from "../ports/MailDomainDirectory";

export type SignInEmailRejection =
  | { readonly kind: "malformedEmail" }
  | { readonly kind: "disposableEmail" }
  | { readonly kind: "noMailServer" }
  | { readonly kind: "unverifiedEmail"; readonly detail: string };

const DOMAIN =
  /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,61}[a-z0-9]$/;

/** The domain of an address, lowercased and without a trailing dot, or `null` if it has none. */
export function emailDomain(email: string): string | null {
  const at = email.lastIndexOf("@");
  if (at <= 0) return null;
  const domain = email
    .slice(at + 1)
    .trim()
    .toLowerCase()
    .replace(/\.$/, "");
  return DOMAIN.test(domain) ? domain : null;
}

/**
 * Accounts only go to addresses that last: throwaway inbox services are refused by their domain,
 * and by the mail servers a domain hands its mail to, so a fresh domain pointed at one is refused
 * too. A domain that takes no mail could never receive the sign-in link.
 */
export async function screenSignInEmail(
  email: string,
  directory: MailDomainDirectory,
): Promise<Result<void, SignInEmailRejection>> {
  const domain = emailDomain(email);
  if (domain === null) return err({ kind: "malformedEmail" });
  if (directory.isDisposable(domain)) return err({ kind: "disposableEmail" });
  const hosts = await directory.mailHosts(domain);
  if (!hosts.ok) return err({ kind: "unverifiedEmail", detail: hosts.error.detail });
  if (hosts.value.length === 0) return err({ kind: "noMailServer" });
  if (hosts.value.some((host) => directory.isDisposable(host))) {
    return err({ kind: "disposableEmail" });
  }
  return ok(undefined);
}

import type { Result } from "@/domain/shared/result";

export interface MailLookupError {
  readonly detail: string;
}

/** What is known about the domains email addresses point at. */
export interface MailDomainDirectory {
  /** Whether the domain, or a domain it belongs to, hands out throwaway inboxes. */
  isDisposable(domain: string): boolean;
  /** The hosts that receive the domain's mail, lowercased; empty when it takes none. */
  mailHosts(domain: string): Promise<Result<readonly string[], MailLookupError>>;
}

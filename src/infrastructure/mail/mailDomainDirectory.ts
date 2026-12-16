import { Resolver } from "node:dns/promises";
import { isDisposableEmailDomain } from "disposable-email-domains-js";
import type { MailDomainDirectory, MailLookupError } from "@/application/ports/MailDomainDirectory";
import { err, ok, type Result } from "@/domain/shared/result";

/** The DNS queries the directory makes; `node:dns` in production, a fake in tests. */
export interface MailRecordResolver {
  resolveMx(hostname: string): Promise<readonly { readonly exchange: string }[]>;
  resolve4(hostname: string): Promise<readonly string[]>;
  resolve6(hostname: string): Promise<readonly string[]>;
}

const LOOKUP_TIMEOUT_MS = 3000;
const LOOKUP_TRIES = 2;

/** DNS answers that mean "no such records", as opposed to a lookup that failed. */
const NO_RECORDS: ReadonlySet<string> = new Set(["ENODATA", "ENOTFOUND"]);

const codeOf = (error: unknown): string | null =>
  typeof error === "object" && error !== null && "code" in error && typeof error.code === "string"
    ? error.code
    : null;

async function lookup<T>(
  query: () => Promise<readonly T[]>,
): Promise<Result<readonly T[], MailLookupError>> {
  try {
    return ok(await query());
  } catch (error) {
    if (NO_RECORDS.has(codeOf(error) ?? "")) return ok([]);
    return err({ detail: error instanceof Error ? error.message : String(error) });
  }
}

const hostName = (name: string): string => name.toLowerCase().replace(/\.$/, "");

function systemResolver(): MailRecordResolver {
  const resolver = new Resolver({ timeout: LOOKUP_TIMEOUT_MS, tries: LOOKUP_TRIES });
  return {
    resolveMx: (hostname) => resolver.resolveMx(hostname),
    resolve4: (hostname) => resolver.resolve4(hostname),
    resolve6: (hostname) => resolver.resolve6(hostname),
  };
}

/** Throwaway domains come from a community list kept up to date as new services appear. */
export function createMailDomainDirectory(
  resolver: MailRecordResolver = systemResolver(),
): MailDomainDirectory {
  return {
    isDisposable: (domain) => isDisposableEmailDomain(domain),

    async mailHosts(domain) {
      const exchanges = await lookup(() => resolver.resolveMx(domain));
      if (!exchanges.ok) return exchanges;
      if (exchanges.value.length > 0) {
        // A "null MX" (RFC 7505), a single record for ".", says the domain takes no mail at all.
        return ok(exchanges.value.map((record) => hostName(record.exchange)).filter(Boolean));
      }
      // With no MX records, mail goes to the domain's own address (RFC 5321, section 5.1).
      const [v4, v6] = await Promise.all([
        lookup(() => resolver.resolve4(domain)),
        lookup(() => resolver.resolve6(domain)),
      ]);
      if (!v4.ok) return v4;
      if (!v6.ok) return v6;
      return ok(v4.value.length + v6.value.length > 0 ? [domain] : []);
    },
  };
}

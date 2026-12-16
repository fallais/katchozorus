import { describe, expect, it } from "vitest";
import { err, ok, type Result } from "@/domain/shared/result";
import type { MailDomainDirectory, MailLookupError } from "../ports/MailDomainDirectory";
import { emailDomain, screenSignInEmail } from "./screenSignInEmail";

const THROWAWAY = ["tempinbox.test", "burner.test"];

function directory(
  hosts: Readonly<Record<string, Result<readonly string[], MailLookupError>>>,
): MailDomainDirectory & { readonly looked: string[] } {
  const looked: string[] = [];
  return {
    looked,
    isDisposable: (domain) =>
      THROWAWAY.some((listed) => domain === listed || domain.endsWith(`.${listed}`)),
    mailHosts: async (domain) => {
      looked.push(domain);
      return hosts[domain] ?? ok([]);
    },
  };
}

describe("email domain", () => {
  it("lowercases the part after the last @ and drops a trailing dot", () => {
    expect(emailDomain("Ada@Example.TEST.")).toBe("example.test");
    expect(emailDomain('"a@b"@example.test')).toBe("example.test");
  });

  it("is missing when there is no usable domain", () => {
    for (const email of ["ada", "@example.test", "ada@", "ada@localhost", "ada@exa_mple.test"]) {
      expect(emailDomain(email), email).toBeNull();
    }
  });
});

describe("screening a sign-in email", () => {
  it("accepts an address whose domain has its own mail servers", async () => {
    const lookup = directory({ "example.test": ok(["mx1.example.test", "mx2.example.test"]) });
    expect(await screenSignInEmail("ada@example.test", lookup)).toEqual(ok(undefined));
  });

  it("refuses a throwaway domain, and its subdomains, without looking it up", async () => {
    const lookup = directory({});
    expect(await screenSignInEmail("ada@burner.test", lookup)).toEqual(
      err({ kind: "disposableEmail" }),
    );
    expect(await screenSignInEmail("ada@x.tempinbox.test", lookup)).toEqual(
      err({ kind: "disposableEmail" }),
    );
    expect(lookup.looked).toEqual([]);
  });

  it("refuses a fresh domain that hands its mail to a throwaway service", async () => {
    const lookup = directory({ "fresh.test": ok(["mx.burner.test"]) });
    expect(await screenSignInEmail("ada@fresh.test", lookup)).toEqual(
      err({ kind: "disposableEmail" }),
    );
  });

  it("refuses a domain that takes no mail", async () => {
    expect(await screenSignInEmail("ada@quiet.test", directory({}))).toEqual(
      err({ kind: "noMailServer" }),
    );
  });

  it("refuses what it cannot check rather than letting it through", async () => {
    const lookup = directory({ "example.test": err({ detail: "ETIMEOUT" }) });
    expect(await screenSignInEmail("ada@example.test", lookup)).toEqual(
      err({ kind: "unverifiedEmail", detail: "ETIMEOUT" }),
    );
  });

  it("refuses an address with no usable domain", async () => {
    expect(await screenSignInEmail("ada", directory({}))).toEqual(err({ kind: "malformedEmail" }));
  });
});

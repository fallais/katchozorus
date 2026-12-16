import { describe, expect, it } from "vitest";
import { err, ok } from "@/domain/shared/result";
import { createMailDomainDirectory, type MailRecordResolver } from "./mailDomainDirectory";

const dnsError = (code: string) => Object.assign(new Error(`query failed: ${code}`), { code });

function resolver(answers: {
  readonly mx?: readonly string[] | Error;
  readonly a?: readonly string[] | Error;
  readonly aaaa?: readonly string[] | Error;
}): MailRecordResolver {
  const answer = async <T>(value: readonly T[] | Error | undefined): Promise<readonly T[]> => {
    if (value instanceof Error) throw value;
    if (value === undefined) throw dnsError("ENODATA");
    return value;
  };
  return {
    resolveMx: () => answer(answers.mx).then((hosts) => hosts.map((exchange) => ({ exchange }))),
    resolve4: () => answer(answers.a),
    resolve6: () => answer(answers.aaaa),
  };
}

describe("mail domain directory", () => {
  it("knows the common throwaway inbox services and their subdomains", () => {
    const directory = createMailDomainDirectory(resolver({}));
    for (const domain of [
      "mailinator.com",
      "guerrillamail.com",
      "yopmail.com",
      "eu.mailinator.com",
    ]) {
      expect(directory.isDisposable(domain), domain).toBe(true);
    }
    for (const domain of ["gmail.com", "proton.me", "katchozorus.com"]) {
      expect(directory.isDisposable(domain), domain).toBe(false);
    }
  });

  it("lists a domain's mail exchangers, lowercased", async () => {
    const directory = createMailDomainDirectory(
      resolver({ mx: ["MX1.Example.test.", "mx2.example.test"] }),
    );
    expect(await directory.mailHosts("example.test")).toEqual(
      ok(["mx1.example.test", "mx2.example.test"]),
    );
  });

  it("reads a null MX as a domain that takes no mail", async () => {
    const directory = createMailDomainDirectory(resolver({ mx: [""], a: ["192.0.2.1"] }));
    expect(await directory.mailHosts("example.test")).toEqual(ok([]));
  });

  it("falls back to the domain's own address when it has no MX records", async () => {
    expect(
      await createMailDomainDirectory(resolver({ aaaa: ["2001:db8::1"] })).mailHosts(
        "example.test",
      ),
    ).toEqual(ok(["example.test"]));
    expect(await createMailDomainDirectory(resolver({})).mailHosts("example.test")).toEqual(ok([]));
  });

  it("treats a domain that does not exist as taking no mail", async () => {
    const missing = dnsError("ENOTFOUND");
    const directory = createMailDomainDirectory(
      resolver({ mx: missing, a: missing, aaaa: missing }),
    );
    expect(await directory.mailHosts("nowhere.test")).toEqual(ok([]));
  });

  it("reports a lookup that failed", async () => {
    const directory = createMailDomainDirectory(resolver({ mx: dnsError("ETIMEOUT") }));
    expect(await directory.mailHosts("example.test")).toEqual(
      err({ detail: "query failed: ETIMEOUT" }),
    );
  });
});

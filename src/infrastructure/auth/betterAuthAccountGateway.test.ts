import { describe, expect, it } from "vitest";
import { ok } from "@/domain/shared/result";
import { createBetterAuthAccountGateway, takeSignInFailure } from "./betterAuthAccountGateway";

interface Call {
  readonly url: string;
  readonly method: string;
  readonly body: unknown;
}

function serving(respond: (url: URL) => Response | Promise<Response>) {
  const calls: Call[] = [];
  const fetchImpl: typeof fetch = async (input, init) => {
    const request = new Request(input, init);
    const text = await request.text();
    calls.push({ url: request.url, method: request.method, body: text ? JSON.parse(text) : null });
    return respond(new URL(request.url));
  };
  const gateway = createBetterAuthAccountGateway({
    baseURL: "http://katchozorus.test",
    fetch: fetchImpl,
  });
  return { calls, gateway };
}

const json = (body: unknown, status = 200) => Response.json(body, { status });

describe("Better Auth account gateway", () => {
  it("reads the signed-in account", async () => {
    const { gateway, calls } = serving(() =>
      json({ user: { id: "u1", email: "ada@example.test" }, session: { id: "s1" } }),
    );
    expect(await gateway.current()).toEqual(ok({ email: "ada@example.test" }));
    expect(calls[0]?.url).toBe("http://katchozorus.test/api/auth/get-session");
  });

  it("reads a signed-out visitor", async () => {
    expect(await serving(() => json(null)).gateway.current()).toEqual(ok(null));
  });

  it("asks for a sign-in link in the player's language", async () => {
    const { gateway, calls } = serving(() => json({ status: true }));
    expect(await gateway.sendSignInLink("ada@example.test", "fr")).toEqual(ok(undefined));
    expect(calls[0]).toMatchObject({
      url: "http://katchozorus.test/api/auth/sign-in/magic-link",
      method: "POST",
      body: {
        email: "ada@example.test",
        callbackURL: "/play",
        errorCallbackURL: "/play?signIn=failed",
        metadata: { language: "fr" },
      },
    });
  });

  it("explains refused sign-in requests", async () => {
    const invalid = serving(() => json({ message: "Invalid email" }, 400));
    expect(await invalid.gateway.sendSignInLink("nope", "en")).toEqual({
      ok: false,
      error: { kind: "invalidEmail" },
    });
    const refusals = [
      ["DISPOSABLE_EMAIL", 422, "disposableEmail"],
      ["NO_MAIL_SERVER", 422, "noMailServer"],
      ["UNVERIFIED_EMAIL", 503, "unverifiedEmail"],
    ] as const;
    for (const [code, status, kind] of refusals) {
      const refused = serving(() => json({ code, message: "Refused" }, status));
      expect(await refused.gateway.sendSignInLink("ada@example.test", "en"), code).toEqual({
        ok: false,
        error: { kind },
      });
    }
    const limited = serving(() => json({ message: "Too many requests" }, 429));
    expect(await limited.gateway.sendSignInLink("ada@example.test", "en")).toEqual({
      ok: false,
      error: { kind: "tooManyRequests" },
    });
  });

  it("reports outages", async () => {
    const down = serving(() => new Response("oops", { status: 503 }));
    expect(await down.gateway.current()).toMatchObject({
      ok: false,
      error: { kind: "unreachable" },
    });
    const offline = serving(() => Promise.reject(new TypeError("offline")));
    expect(await offline.gateway.signOut()).toMatchObject({
      ok: false,
      error: { kind: "unreachable" },
    });
  });

  it("signs out", async () => {
    const { gateway, calls } = serving(() => json({ success: true }));
    expect(await gateway.signOut()).toEqual(ok(undefined));
    expect(calls[0]).toMatchObject({
      url: "http://katchozorus.test/api/auth/sign-out",
      method: "POST",
    });
  });
});

describe("takeSignInFailure", () => {
  const history = () => {
    const replaced: string[] = [];
    return {
      replaced,
      state: null,
      replaceState: (_state: unknown, _unused: string, url?: string | URL | null) => {
        replaced.push(String(url));
      },
    };
  };

  it("detects a failed link and cleans the address bar", () => {
    const h = history();
    const href = "http://katchozorus.test/?signIn=failed&error=INVALID_TOKEN&keep=1";
    expect(takeSignInFailure({ href }, h)).toBe(true);
    expect(h.replaced).toEqual(["http://katchozorus.test/?keep=1"]);
  });

  it("leaves ordinary visits alone", () => {
    const h = history();
    expect(takeSignInFailure({ href: "http://katchozorus.test/?error=x" }, h)).toBe(false);
    expect(h.replaced).toEqual([]);
  });
});

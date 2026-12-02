import { describe, expect, it } from "vitest";
import { ok } from "@/domain/shared/result";
import { createHttpCloudSaveRepository, type Fetch } from "./httpCloudSaveRepository";
import { encodeSave } from "./saveCodec";
import { sampleSave } from "./testing/sampleSave";

interface Call {
  readonly url: string;
  readonly init: RequestInit;
}

const responding = (response: () => Response) => {
  const calls: Call[] = [];
  const fetchFn: Fetch = (url, init) => {
    calls.push({ url, init });
    return Promise.resolve(response());
  };
  return { calls, repository: createHttpCloudSaveRepository(fetchFn) };
};

const json = (status: number, body: unknown) => () => Response.json(body, { status });

describe("HTTP cloud save repository", () => {
  describe("load", () => {
    it("decodes the account's save", async () => {
      const { repository, calls } = responding(json(200, { save: encodeSave(sampleSave()) }));
      expect(await repository.load()).toEqual(ok(sampleSave()));
      expect(calls[0]).toMatchObject({
        url: "/api/save",
        init: { method: "GET", credentials: "same-origin", cache: "no-store" },
      });
    });

    it("returns nothing when the account has no save", async () => {
      expect(await responding(json(200, { save: null })).repository.load()).toEqual(ok(null));
    });

    it("tells a signed-out player apart from a failure", async () => {
      const { repository } = responding(json(401, { error: "signedOut" }));
      expect(await repository.load()).toEqual({ ok: false, error: { kind: "signedOut" } });
    });

    it("treats network failures and server errors as temporary", async () => {
      const offline = createHttpCloudSaveRepository(() => Promise.reject(new TypeError("offline")));
      expect(await offline.load()).toEqual({
        ok: false,
        error: { kind: "unreachable", detail: "offline" },
      });
      const down = responding(() => new Response("Bad gateway", { status: 502 }));
      expect(await down.repository.load()).toMatchObject({
        ok: false,
        error: { kind: "unreachable" },
      });
    });

    it("rejects responses that do not hold a valid save", async () => {
      const cases = [
        () => new Response("<html>", { status: 200 }),
        json(200, { nothing: true }),
        json(200, { save: { version: 999 } }),
        json(500, { error: "unreadable", detail: "bad" }),
      ];
      for (const response of cases) {
        expect(await responding(response).repository.load()).toMatchObject({
          ok: false,
          error: { kind: "rejected" },
        });
      }
    });
  });

  describe("save", () => {
    it("uploads the versioned save file", async () => {
      const { repository, calls } = responding(() => new Response(null, { status: 204 }));
      expect(await repository.save(sampleSave())).toEqual(ok(undefined));
      expect(calls[0]?.init.method).toBe("PUT");
      expect(JSON.parse(String(calls[0]?.init.body))).toEqual(encodeSave(sampleSave()));
    });

    it("reports a newer save on the account", async () => {
      const { repository } = responding(json(409, { error: "newerExists", savedAt: 42 }));
      expect(await repository.save(sampleSave())).toEqual({
        ok: false,
        error: { kind: "newerExists", savedAt: 42 },
      });
    });

    it("maps refusals and outages", async () => {
      expect(
        await responding(json(422, { error: "invalid", detail: "money" })).repository.save(
          sampleSave(),
        ),
      ).toEqual({ ok: false, error: { kind: "rejected", detail: "HTTP 422: invalid: money" } });
      expect(await responding(json(401, {})).repository.save(sampleSave())).toEqual({
        ok: false,
        error: { kind: "signedOut" },
      });
      expect(
        await responding(() => new Response("", { status: 503 })).repository.save(sampleSave()),
      ).toMatchObject({ ok: false, error: { kind: "unreachable" } });
    });
  });
});

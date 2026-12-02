import { describe, expect, it } from "vitest";
import { createAccountSaves } from "@/application/save/accountSaves";
import type { AccountSaveStore, StoreOutcome } from "@/application/ports/AccountSaveStore";
import type { SaveData } from "@/domain/save/saveData";
import { err, ok } from "@/domain/shared/result";
import { encodeSave } from "../save/saveCodec";
import { sampleSave } from "../save/testing/sampleSave";
import { createSaveApi } from "./saveApi";
import { MAX_SAVE_BYTES } from "./saveApiContract";

const URL = "http://localhost/api/save";

class MemoryStore implements AccountSaveStore {
  readonly saves = new Map<string, SaveData>();
  unreadable = false;

  find(accountId: string) {
    if (this.unreadable)
      return Promise.resolve(err({ kind: "unreadable" as const, detail: "bad" }));
    return Promise.resolve(ok(this.saves.get(accountId) ?? null));
  }

  storeIfNotOlder(accountId: string, data: SaveData): Promise<StoreOutcome> {
    const current = this.saves.get(accountId);
    if (current && current.savedAt > data.savedAt) {
      return Promise.resolve({ stored: false, currentSavedAt: current.savedAt });
    }
    this.saves.set(accountId, data);
    return Promise.resolve({ stored: true });
  }
}

const setup = (signedInAs: string | null = "ada") => {
  const store = new MemoryStore();
  const api = createSaveApi({
    accountIdOf: () => Promise.resolve(signedInAs),
    saves: createAccountSaves(store),
  });
  return { store, api };
};

const put = (body: BodyInit, headers: Record<string, string> = {}) =>
  new Request(URL, {
    method: "PUT",
    body,
    headers: { "content-type": "application/json", ...headers },
  });

const putSave = (data: SaveData) => put(JSON.stringify(encodeSave(data)));

describe("save API", () => {
  it("requires a signed-in account", async () => {
    const { api } = setup(null);
    for (const response of [
      await api.GET(new Request(URL)),
      await api.PUT(putSave(sampleSave())),
    ]) {
      expect(response.status).toBe(401);
      expect(await response.json()).toEqual({ error: "signedOut" });
    }
  });

  it("returns no save before the first upload", async () => {
    const response = await setup().api.GET(new Request(URL));
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(await response.json()).toEqual({ save: null });
  });

  it("stores an upload and serves it back as a versioned file", async () => {
    const { api, store } = setup();
    const uploaded = await api.PUT(putSave(sampleSave()));
    expect(uploaded.status).toBe(204);
    expect(store.saves.get("ada")).toEqual(sampleSave());
    const downloaded = await api.GET(new Request(URL));
    expect(await downloaded.json()).toEqual({ save: encodeSave(sampleSave()) });
  });

  it("refuses an older save than the one stored", async () => {
    const { api } = setup();
    await api.PUT(putSave(sampleSave({ savedAt: 20 })));
    const response = await api.PUT(putSave(sampleSave({ savedAt: 10 })));
    expect(response.status).toBe(409);
    expect(await response.json()).toEqual({ error: "newerExists", savedAt: 20 });
  });

  it("rejects bodies that are not JSON", async () => {
    const response = await setup().api.PUT(put("{not json"));
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: "malformed" });
  });

  it("rejects saves that fail validation", async () => {
    const tampered = { ...encodeSave(sampleSave()), money: -5 };
    const response = await setup().api.PUT(put(JSON.stringify(tampered)));
    expect(response.status).toBe(422);
    expect(await response.json()).toMatchObject({
      error: "invalid",
      detail: expect.stringContaining("money"),
    });
  });

  it("refuses oversized bodies, whether declared or streamed", async () => {
    const { api } = setup();
    const declared = await api.PUT(put("{}", { "content-length": String(MAX_SAVE_BYTES + 1) }));
    expect(declared.status).toBe(413);
    const streamed = await api.PUT(put("x".repeat(MAX_SAVE_BYTES + 1)));
    expect(streamed.status).toBe(413);
  });

  it("reports a stored save the server cannot read", async () => {
    const { api, store } = setup();
    store.unreadable = true;
    const response = await api.GET(new Request(URL));
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: "unreadable", detail: "bad" });
  });
});

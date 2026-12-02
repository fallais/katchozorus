import { describe, expect, it, vi } from "vitest";
import { TextEntry } from "./TextEntry";

const REQUEST = { label: "Email", submit: "Send", cancel: "Cancel" } as const;

describe("TextEntry", () => {
  it("exposes the open request and resolves it with the trimmed answer", async () => {
    const entry = new TextEntry();
    const answer = entry.ask(REQUEST);
    expect(entry.current()).toBe(REQUEST);
    entry.answer("  ada@example.com ");
    await expect(answer).resolves.toBe("ada@example.com");
    expect(entry.current()).toBeNull();
  });

  it("resolves with null when cancelled", async () => {
    const entry = new TextEntry();
    const answer = entry.ask(REQUEST);
    entry.answer(null);
    await expect(answer).resolves.toBeNull();
  });

  it("cancels an open request when a new one replaces it", async () => {
    const entry = new TextEntry();
    const first = entry.ask(REQUEST);
    const second = entry.ask({ ...REQUEST, label: "Name" });
    await expect(first).resolves.toBeNull();
    expect(entry.current()?.label).toBe("Name");
    entry.answer("Ada");
    await expect(second).resolves.toBe("Ada");
  });

  it("notifies subscribers when a request opens and closes, until they unsubscribe", () => {
    const entry = new TextEntry();
    const listener = vi.fn();
    const unsubscribe = entry.subscribe(listener);
    void entry.ask(REQUEST);
    entry.answer("x");
    expect(listener).toHaveBeenCalledTimes(2);
    unsubscribe();
    void entry.ask(REQUEST);
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it("ignores answers when nothing was asked", () => {
    const entry = new TextEntry();
    const listener = vi.fn();
    entry.subscribe(listener);
    entry.answer("stray");
    expect(listener).not.toHaveBeenCalled();
  });
});

import { describe, expect, it } from "vitest";
import { err, ok } from "@/domain/shared/result";
import type { SettingsRepository } from "../ports/SettingsRepository";
import { loadSettings } from "./loadSettings";

const repository = (load: SettingsRepository["load"]): SettingsRepository => ({
  load,
  save: () => Promise.resolve(ok(undefined)),
});

describe("loadSettings", () => {
  it("returns stored settings", async () => {
    const stored = repository(() => Promise.resolve(ok({ language: "fr" as const })));
    expect(await loadSettings(stored, { language: "en" })).toEqual({ language: "fr" });
  });

  it("falls back to the defaults when nothing is stored or storage fails", async () => {
    const empty = repository(() => Promise.resolve(ok(null)));
    const broken = repository(() =>
      Promise.resolve(err({ kind: "unavailable" as const, detail: "blocked" })),
    );
    expect(await loadSettings(empty, { language: "fr" })).toEqual({ language: "fr" });
    expect(await loadSettings(broken, { language: "en" })).toEqual({ language: "en" });
  });
});

import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SPECIES } from "../../../src/content/species";
import { CREATURE_ART } from "./index";

const SHARED_MODULES = ["index.ts", "painter.ts", "parts.ts", "sheets.ts"];

describe("creature art", () => {
  it("has one registered file per species and nothing else", () => {
    const files = readdirSync(new URL(".", import.meta.url))
      .filter((file) => file.endsWith(".ts") && !file.endsWith(".test.ts"))
      .filter((file) => !SHARED_MODULES.includes(file))
      .map((file) => file.replace(/\.ts$/, ""));
    const ids = SPECIES.map((s) => s.id).sort();
    expect(files.sort()).toEqual(ids);
    expect(Object.keys(CREATURE_ART).sort()).toEqual(ids);
  });
});

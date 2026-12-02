import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { FONT_LAYOUT } from "./fontLayout";

/** Everything the player can read comes from these sources, in every language. */
const TEXT_SOURCES = ["src/content", "src/presentation/game/i18n"];

const drawable = new Set([...FONT_LAYOUT.chars, "\n"]);

function sourceFiles(directory: string): string[] {
  return readdirSync(directory).flatMap((entry) => {
    const path = join(directory, entry);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return path.endsWith(".ts") && !path.endsWith(".test.ts") ? [path] : [];
  });
}

describe("pixel font", () => {
  it.each(TEXT_SOURCES.flatMap(sourceFiles))("can draw every character in %s", (path) => {
    const missing = new Set([...readFileSync(path, "utf8")].filter((char) => !drawable.has(char)));
    expect([...missing]).toEqual([]);
  });
});

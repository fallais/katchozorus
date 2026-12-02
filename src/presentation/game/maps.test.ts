import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { LANGUAGES } from "@/domain/shared/language";
import { MAP_IDS } from "./assets";
import { MESSAGES } from "./i18n/language";

const directory = join(process.cwd(), "public/assets/maps");
const files = readdirSync(directory)
  .filter((file) => file.endsWith(".tmj"))
  .map((file) => file.replace(/\.tmj$/, ""));

/** Text keys of every sign and rest spot in a Tiled map, read straight from its object layers. */
function textKeys(mapId: string): readonly string[] {
  const raw: unknown = JSON.parse(readFileSync(join(directory, `${mapId}.tmj`), "utf8"));
  const keys: string[] = [];
  const visit = (value: unknown): void => {
    if (Array.isArray(value)) value.forEach(visit);
    else if (typeof value === "object" && value !== null) {
      if ("name" in value && value.name === "textKey" && "value" in value) {
        keys.push(String(value.value));
      }
      Object.values(value).forEach(visit);
    }
  };
  visit(raw);
  return keys;
}

describe("shipped maps", () => {
  it("are all preloaded, and nothing preloaded is missing", () => {
    expect([...MAP_IDS].sort()).toEqual([...files].sort());
  });

  it.each(files)("%s only uses texts written in every language", (mapId) => {
    const keys = textKeys(mapId);
    expect(keys.length).toBeGreaterThan(0);
    for (const language of LANGUAGES) {
      const signs: Readonly<Record<string, string>> = MESSAGES[language].overworld.signs;
      for (const key of keys) expect(Object.hasOwn(signs, key), `${language}: ${key}`).toBe(true);
    }
  });
});

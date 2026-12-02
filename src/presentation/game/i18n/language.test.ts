import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { LANGUAGES } from "@/domain/shared/language";
import { MESSAGES, onLanguageChange, periodText, setLanguage, signText } from "./language";

const MAPS_DIR = "public/assets/maps";

function mapTextKeys(): string[] {
  return readdirSync(MAPS_DIR)
    .filter((file) => file.endsWith(".tmj"))
    .flatMap((file) =>
      [
        ...readFileSync(join(MAPS_DIR, file), "utf8").matchAll(
          /"name":\s*"textKey"[^}]*?"value":\s*"([^"]+)"/g,
        ),
      ].map((match) => match[1] ?? ""),
    );
}

describe("languages", () => {
  it("finds the sign texts used by the maps", () => {
    expect(mapTextKeys().length).toBeGreaterThan(0);
  });

  it.each(LANGUAGES)("%s has text for every map sign", (language) => {
    setLanguage(language);
    for (const key of mapTextKeys()) expect(signText(key), key).toBeDefined();
  });

  it("formats geologic periods per language", () => {
    const span = { unit: "jurassic", part: "late", fromMa: 155, toMa: 145 } as const;
    setLanguage("en");
    expect(periodText(span)).toBe("Late Jurassic, ~155–145 million years ago");
    setLanguage("fr");
    expect(periodText(span)).toBe("Jurassique supérieur, il y a ~155–145 millions d'années");
    expect(periodText({ unit: "pleistocene", part: null, fromMa: 2.5, toMa: 2.5 })).toBe(
      "Pléistocène, il y a ~2,5 millions d'années",
    );
  });

  it("formats numbers per language", () => {
    expect(MESSAGES.en.number(5000)).toBe("5,000");
    expect(MESSAGES.fr.number(5000)).toBe("5 000");
    expect(MESSAGES.fr.number(8.5)).toBe("8,5");
  });
});

describe("language changes", () => {
  it("notify subscribers once per actual change until they unsubscribe", () => {
    setLanguage("en");
    const seen: number[] = [];
    const unsubscribe = onLanguageChange(() => seen.push(1));
    setLanguage("fr");
    setLanguage("fr");
    unsubscribe();
    setLanguage("en");
    expect(seen).toHaveLength(1);
  });
});

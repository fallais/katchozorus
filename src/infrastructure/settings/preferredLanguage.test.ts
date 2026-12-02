import { describe, expect, it } from "vitest";
import { preferredLanguage } from "./preferredLanguage";

describe("preferredLanguage", () => {
  it("picks the first supported language", () => {
    expect(preferredLanguage(["fr-FR", "en-US"])).toBe("fr");
    expect(preferredLanguage(["de-DE", "en-GB", "fr"])).toBe("en");
    expect(preferredLanguage(["FR-ca"])).toBe("fr");
  });

  it("falls back to English", () => {
    expect(preferredLanguage([])).toBe("en");
    expect(preferredLanguage(["ja-JP"])).toBe("en");
  });
});

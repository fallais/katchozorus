import { describe, expect, it } from "vitest";
import { LANGUAGES } from "@/domain/shared/language";
import { MESSAGES } from "../../i18n/language";
import { ABOUT_CAPACITY, aboutCredits } from "./aboutCredits";

describe("about credits", () => {
  it.each(LANGUAGES)("fit on the page in %s", (language) => {
    const lines = aboutCredits(MESSAGES[language].menu.about);
    expect(lines.length).toBeLessThanOrEqual(ABOUT_CAPACITY.lines);
    for (const line of lines) expect(line.length, line).toBeLessThanOrEqual(ABOUT_CAPACITY.chars);
  });

  it("marks cut tracks as excerpts", () => {
    const lines = aboutCredits(MESSAGES.en.menu.about);
    expect(lines).toContain("Bumba Crossing (excerpt) – Kevin MacLeod, CC BY 4.0");
    expect(lines).toContain("Borealis – Scott Buckley, CC BY 4.0");
  });

  it("credits the sound packs by author", () => {
    expect(aboutCredits(MESSAGES.en.menu.about)).toContain(
      "Interface Sounds, 50 RPG Sound Effects, 85 Short Music Jingles – Kenney, CC0 1.0",
    );
  });
});

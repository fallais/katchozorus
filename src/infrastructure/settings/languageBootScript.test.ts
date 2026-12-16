import { describe, expect, it } from "vitest";
import { LANGUAGE_ATTRIBUTE, LANGUAGE_BOOT_SCRIPT } from "./languageBootScript";

function boot(stored: Readonly<Record<string, string>>, browser: readonly string[]) {
  const attributes: Record<string, string> = {};
  const root = {
    lang: "",
    setAttribute: (name: string, value: string) => {
      attributes[name] = value;
    },
  };
  const window = {
    localStorage: { getItem: (key: string) => stored[key] ?? null },
  };
  new Function("window", "navigator", "document", LANGUAGE_BOOT_SCRIPT)(
    window,
    { languages: browser, language: browser[0] },
    { documentElement: root },
  );
  return { lang: root.lang, attribute: attributes[LANGUAGE_ATTRIBUTE] };
}

const settings = (language: string) =>
  JSON.stringify({ language, musicVolume: 6, effectsVolume: 6 });

describe("language boot script", () => {
  it("follows the language saved in the game's settings", () => {
    expect(boot({ "katchozorus.settings": settings("fr") }, ["en-US"])).toEqual({
      lang: "fr",
      attribute: "fr",
    });
  });

  it("reads settings stored under the game's former name", () => {
    expect(boot({ "saurix.settings": settings("fr") }, ["en"]).lang).toBe("fr");
  });

  it("falls back to the browser's first supported language", () => {
    expect(boot({}, ["de-DE", "fr-CA", "en"]).lang).toBe("fr");
    expect(boot({ "katchozorus.settings": "{not json" }, ["fr"]).lang).toBe("fr");
    expect(boot({ "katchozorus.settings": settings("xx") }, ["fr"]).lang).toBe("fr");
  });

  it("uses English when nothing else fits", () => {
    expect(boot({}, ["de", "ja"])).toEqual({ lang: "en", attribute: "en" });
  });
});

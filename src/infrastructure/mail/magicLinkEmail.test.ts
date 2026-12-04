import { describe, expect, it } from "vitest";
import { emailLanguage, magicLinkEmail } from "./magicLinkEmail";

const URL = "https://katchozorus.test/api/auth/magic-link/verify?token=abc&callbackURL=%2F";

describe("magic link email", () => {
  it("contains the link in both the text and HTML parts", () => {
    const email = magicLinkEmail(URL, "en", 15);
    expect(email.text).toContain(URL);
    expect(email.html).toContain(URL.replaceAll("&", "&amp;"));
    expect(email.text).toContain("15 minutes");
  });

  it("is written in the player's language", () => {
    expect(magicLinkEmail(URL, "fr", 15).subject).toBe("Ton lien de connexion à Katchozorus");
  });

  it("escapes markup in the link", () => {
    expect(magicLinkEmail('https://x.test/"><script>', "en", 5).html).not.toContain("<script>");
  });

  it("falls back to the default language for unknown requests", () => {
    expect(emailLanguage("fr")).toBe("fr");
    expect(emailLanguage("xx")).toBe("en");
    expect(emailLanguage(undefined)).toBe("en");
  });
});

import { describe, expect, it } from "vitest";
import { controlHints } from "./controlHints";

describe("controlHints", () => {
  it("pairs each button with its action, spaced apart", () => {
    expect(
      controlHints([
        ["upDown", "Choose"],
        ["b", "Back"],
      ]),
    ).toBe("▲▼ Choose   B Back");
    expect(controlHints([["b", "Retour"]])).toBe("B Retour");
  });
});

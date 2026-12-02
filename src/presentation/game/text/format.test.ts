import { describe, expect, it } from "vitest";
import { formatDexNumber, formatPlaytime } from "./format";

describe("formatPlaytime", () => {
  it("shows hours and zero-padded minutes", () => {
    expect(formatPlaytime(0)).toBe("0:00");
    expect(formatPlaytime(59_999)).toBe("0:00");
    expect(formatPlaytime(5 * 60_000)).toBe("0:05");
    expect(formatPlaytime((125 * 60 + 30) * 1000)).toBe("2:05");
    expect(formatPlaytime(1000 * 3_600_000)).toBe("1000:00");
  });

  it("never goes negative", () => {
    expect(formatPlaytime(-1)).toBe("0:00");
  });
});

describe("formatDexNumber", () => {
  it("pads to three digits", () => {
    expect(formatDexNumber(7)).toBe("007");
    expect(formatDexNumber(123)).toBe("123");
  });
});

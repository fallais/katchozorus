import { describe, expect, it } from "vitest";
import { paginate, wrapText } from "./wrap";

describe("wrapText", () => {
  it("wraps on word boundaries", () => {
    expect(wrapText("the quick brown fox", 10)).toEqual(["the quick", "brown fox"]);
  });

  it("honours explicit newlines, including blank lines", () => {
    expect(wrapText("A\n\nB", 10)).toEqual(["A", "", "B"]);
  });

  it("hard-splits words longer than a line", () => {
    expect(wrapText("Parasaurolophus!", 6)).toEqual(["Parasa", "urolop", "hus!"]);
  });

  it("collapses repeated spaces", () => {
    expect(wrapText("a   b", 10)).toEqual(["a b"]);
  });
});

describe("paginate", () => {
  it("chunks lines into pages", () => {
    expect(paginate(["a", "b", "c"], 2)).toEqual([["a", "b"], ["c"]]);
    expect(paginate([], 2)).toEqual([]);
  });
});

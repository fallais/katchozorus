import { describe, expect, it } from "vitest";
import { addItems, consumeItem } from "./inventory";
import { MAX_ITEM_STACK } from "./item";

describe("consumeItem", () => {
  it("removes one item and drops empty stacks", () => {
    expect(consumeItem({ salve: 2, lure: 1 }, "salve")).toEqual({ salve: 1, lure: 1 });
    expect(consumeItem({ salve: 1, lure: 1 }, "salve")).toEqual({ lure: 1 });
  });

  it("refuses to use an item that is not owned", () => {
    expect(() => consumeItem({}, "salve")).toThrow();
  });
});

describe("addItems", () => {
  it("adds up to the stack limit and reports what fit", () => {
    expect(addItems({}, "lure", 3)).toEqual({ inventory: { lure: 3 }, added: 3 });
    const nearlyFull = { lure: MAX_ITEM_STACK - 1 };
    expect(addItems(nearlyFull, "lure", 5)).toEqual({
      inventory: { lure: MAX_ITEM_STACK },
      added: 1,
    });
    expect(addItems({ lure: MAX_ITEM_STACK }, "lure", 1).added).toBe(0);
  });

  it("rejects negative or fractional amounts", () => {
    expect(() => addItems({}, "lure", -1)).toThrow(RangeError);
    expect(() => addItems({}, "lure", 1.5)).toThrow(RangeError);
  });
});

import { describe, expect, it } from "vitest";
import { addItems, consumeItem, removeItems, roomFor } from "./inventory";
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

describe("removeItems", () => {
  it("removes several at once and drops emptied stacks", () => {
    expect(removeItems({ frond: 5, nut: 1 }, "frond", 2)).toEqual({ frond: 3, nut: 1 });
    expect(removeItems({ frond: 2, nut: 1 }, "frond", 2)).toEqual({ nut: 1 });
  });

  it("refuses to remove more than the bag holds, or odd amounts", () => {
    expect(() => removeItems({ frond: 1 }, "frond", 2)).toThrow();
    expect(() => removeItems({ frond: 1 }, "frond", -1)).toThrow(RangeError);
  });

  it("leaves the bag as it is when removing nothing", () => {
    const bag = { frond: 1 };
    expect(removeItems(bag, "frond", 0)).toBe(bag);
  });
});

describe("roomFor", () => {
  it("is what is left of the stack", () => {
    expect(roomFor({}, "frond")).toBe(MAX_ITEM_STACK);
    expect(roomFor({ frond: MAX_ITEM_STACK - 3 }, "frond")).toBe(3);
  });
});

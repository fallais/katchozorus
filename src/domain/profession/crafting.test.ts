import { describe, expect, it } from "vitest";
import { MAX_ITEM_STACK } from "../item/item";
import { makeRecipe, makeSave } from "../testing/fixtures";
import { craft, craftError, timesCraftable } from "./crafting";
import { professionXpForLevel } from "./profession";

const salve = makeRecipe({
  level: 1,
  xp: 12,
  ingredients: { frond: 3, resin: 1 },
  output: { itemId: "salve", count: 2 },
});

describe("timesCraftable", () => {
  it("is limited by the scarcest ingredient", () => {
    expect(timesCraftable({ frond: 9, resin: 2 }, salve)).toBe(2);
    expect(timesCraftable({ frond: 2, resin: 5 }, salve)).toBe(0);
    expect(timesCraftable({}, salve)).toBe(0);
  });
});

describe("craft", () => {
  it("uses up the ingredients, adds the result and teaches the profession", () => {
    const result = craft(makeSave({ inventory: { frond: 4, resin: 1, salve: 1 } }), salve);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.data.inventory).toEqual({ frond: 1, salve: 3 });
    expect(result.value.data.professions.herbalism).toBe(12);
    expect(result.value).toMatchObject({ xp: 12, levelBefore: 1, levelAfter: 2 });
  });

  it("needs the profession level", () => {
    const hard = makeRecipe({ ...salve, level: 2 });
    const data = makeSave({ inventory: { frond: 3, resin: 1 } });
    expect(craft(data, hard)).toEqual({ ok: false, error: "skillTooLow" });
    const skilled = {
      ...data,
      professions: { herbalism: professionXpForLevel(2), mining: 0, digging: 0 },
    };
    expect(craft(skilled, hard).ok).toBe(true);
  });

  it("needs every ingredient", () => {
    expect(craft(makeSave({ inventory: { frond: 3 } }), salve)).toEqual({
      ok: false,
      error: "missingIngredients",
    });
  });

  it("needs room for the whole result", () => {
    const data = makeSave({ inventory: { frond: 3, resin: 1, salve: MAX_ITEM_STACK - 1 } });
    expect(craftError(data, salve)).toBe("bagFull");
    expect(craft(data, salve)).toEqual({ ok: false, error: "bagFull" });
  });

  it("counts the room freed by ingredients that are also the result", () => {
    const refine = makeRecipe({
      ingredients: { amber: 2 },
      output: { itemId: "amber", count: 1 },
    });
    const data = makeSave({ inventory: { amber: MAX_ITEM_STACK } });
    const result = craft(data, refine);
    expect(result.ok && result.value.data.inventory).toEqual({ amber: MAX_ITEM_STACK - 1 });
  });
});

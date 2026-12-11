import { describe, expect, it } from "vitest";
import { MAX_ITEM_STACK } from "../item/item";
import { makeGatherNode, makeSave, sequenceRng } from "../testing/fixtures";
import { gather, isSpotReady, spotKey } from "./gathering";
import { professionXpForLevel } from "./profession";

const KEY = spotKey("hollow", "fern-1");
const node = makeGatherNode({
  level: 1,
  xp: 10,
  regrowMs: 60_000,
  yield: { itemId: "frond", min: 1, max: 3 },
  bonus: { itemId: "seed", chance: 0.25 },
});

describe("spotKey", () => {
  it("keeps spots on different maps apart", () => {
    expect(spotKey("hollow", "fern-1")).not.toBe(spotKey("fen", "fern-1"));
  });
});

describe("isSpotReady", () => {
  it("is ready when never gathered, then again once it has regrown", () => {
    expect(isSpotReady({}, KEY, node, 0)).toBe(true);
    expect(isSpotReady({ [KEY]: 1_000 }, KEY, node, 60_999)).toBe(false);
    expect(isSpotReady({ [KEY]: 1_000 }, KEY, node, 61_000)).toBe(true);
  });
});

describe("gather", () => {
  it("fills the bag, teaches the profession and leaves the spot to regrow", () => {
    // Quantity roll 0.99 → 3 fronds; bonus roll 0.1 < 0.25 → a seed.
    const result = gather(makeSave(), KEY, node, 5_000, sequenceRng(0.99, 0.1));
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.items).toEqual({ frond: 3, seed: 1 });
    expect(result.value.data.inventory).toEqual({ frond: 3, seed: 1 });
    expect(result.value.data.professions.herbalism).toBe(10);
    expect(result.value.data.gathered).toEqual({ [KEY]: 5_000 });
    expect(result.value).toMatchObject({ xp: 10, levelBefore: 1, levelAfter: 2 });
  });

  it("finds no bonus when the roll misses", () => {
    const result = gather(makeSave(), KEY, node, 0, sequenceRng(0, 0.9));
    expect(result.ok && result.value.items).toEqual({ frond: 1 });
  });

  it("refuses a spot that has not regrown", () => {
    const data = makeSave({ gathered: { [KEY]: 0 } });
    expect(gather(data, KEY, node, 59_999, sequenceRng())).toEqual({
      ok: false,
      error: "regrowing",
    });
  });

  it("refuses spots above the player's skill", () => {
    const hard = makeGatherNode({ level: 3 });
    const novice = makeSave({
      professions: { herbalism: professionXpForLevel(2), mining: 0, digging: 0 },
    });
    expect(gather(novice, KEY, hard, 0, sequenceRng())).toEqual({
      ok: false,
      error: "skillTooLow",
    });
    const skilled = makeSave({
      professions: { herbalism: professionXpForLevel(3), mining: 0, digging: 0 },
    });
    expect(gather(skilled, KEY, hard, 0, sequenceRng(0, 0.9)).ok).toBe(true);
  });

  it("keeps the spot when the main yield has no room, and caps partial stacks", () => {
    const full = makeSave({ inventory: { frond: MAX_ITEM_STACK } });
    expect(gather(full, KEY, node, 0, sequenceRng())).toEqual({ ok: false, error: "bagFull" });

    const nearlyFull = makeSave({ inventory: { frond: MAX_ITEM_STACK - 1 } });
    const result = gather(nearlyFull, KEY, node, 0, sequenceRng(0.99, 0.9));
    expect(result.ok && result.value.items).toEqual({ frond: 1 });
  });

  it("teaches less from spots far below the player's skill", () => {
    const expert = makeSave({
      professions: { herbalism: professionXpForLevel(16), mining: 0, digging: 0 },
    });
    const result = gather(expert, KEY, node, 0, sequenceRng(0, 0.9));
    expect(result.ok && result.value.xp).toBe(0);
  });

  it("reports a level gained", () => {
    const close = makeSave({
      professions: { herbalism: professionXpForLevel(2) - 1, mining: 0, digging: 0 },
    });
    const result = gather(close, KEY, node, 0, sequenceRng(0, 0.9));
    expect(result.ok && result.value).toMatchObject({ levelBefore: 1, levelAfter: 2 });
  });

  it("turns up one of a dig site's creatures kept in stone, and notes it once", () => {
    const dig = makeGatherNode({
      profession: "digging",
      yield: { itemId: "bone-shard", min: 1, max: 1 },
      bonus: null,
      finds: [
        { speciesId: "trilobite", weight: 1 },
        { speciesId: "lungfish", weight: 3 },
      ],
    });
    const first = gather(makeSave(), KEY, dig, 0, sequenceRng(0, 0.9));
    expect(first.ok && first.value.fossil).toEqual({ speciesId: "lungfish", isNew: true });
    if (!first.ok) return;
    expect(first.value.data.dex.fossils).toEqual({ lungfish: "found" });
    const again = gather(first.value.data, KEY, dig, 60_000, sequenceRng(0, 0.9));
    expect(again.ok && again.value.fossil).toEqual({ speciesId: "lungfish", isNew: false });
  });

  it("finds nothing in stone at a spot that is not a dig site", () => {
    const result = gather(makeSave(), KEY, node, 0, sequenceRng(0.5, 0.9));
    expect(result.ok && result.value.fossil).toBeNull();
  });
});

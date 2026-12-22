import { describe, expect, it } from "vitest";
import { createSeededRng } from "@/domain/shared/random";
import { makeCatalog, makeMove, makeSpecies } from "@/domain/testing/fixtures";
import { levelForWinRate, setBattleCurve, winRateAt, type WinCurve } from "./setBattleOdds";

const curve: WinCurve = [
  { level: 10, winRate: 0.1, averageTurns: 9 },
  { level: 11, winRate: 0.55, averageTurns: 8 },
  { level: 12, winRate: 0.9, averageTurns: 6 },
];

describe("levelForWinRate", () => {
  it("finds the lowest level that wins often enough", () => {
    expect(levelForWinRate(curve, 0.5)).toBe(11);
    expect(levelForWinRate(curve, 0.85)).toBe(12);
    expect(levelForWinRate(curve, 0.95)).toBeNull();
  });
});

describe("winRateAt", () => {
  it("reads the curve, treating levels beyond it as hopeless or certain", () => {
    expect(winRateAt(curve, 11)).toBe(0.55);
    expect(winRateAt(curve, 3)).toBe(0);
    expect(winRateAt(curve, 40)).toBe(1);
    expect(winRateAt([], 5)).toBeNull();
  });
});

describe("setBattleCurve", () => {
  const bite = makeMove({ id: "bite", power: 40, staminaCost: 1 });
  const fighter = makeSpecies({ id: "fighter", learnset: [{ level: 1, moveId: "bite" }] });
  const catalog = makeCatalog({ species: [fighter], moves: [bite] });
  const setBattle = { id: "boss", speciesId: "fighter", level: 20, questId: "q" };
  const setup = {
    label: "solo",
    plan: { leads: ["fighter"], partners: 0, partnerPool: [] },
    bag: {},
  };

  it("wins more as the team outlevels the creature, and is reproducible", () => {
    const first = setBattleCurve(setBattle, setup, 40, catalog, createSeededRng(7));
    const again = setBattleCurve(setBattle, setup, 40, catalog, createSeededRng(7));
    expect(again).toEqual(first);
    expect(first[0]?.level).toBe(10);
    expect(first.at(-1)?.level).toBe(28);
    expect(first[0]?.winRate).toBe(0);
    expect(first.at(-1)?.winRate).toBe(1);
  });

  it("stops at the highest level a team can reach", () => {
    const late = setBattleCurve({ ...setBattle, level: 98 }, setup, 1, catalog, createSeededRng(7));
    expect(late.at(-1)?.level).toBe(100);
  });
});

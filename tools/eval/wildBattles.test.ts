import { describe, expect, it } from "vitest";
import { createSeededRng } from "@/domain/shared/random";
import { makeCatalog, makeMove, makeSpecies } from "@/domain/testing/fixtures";
import { wildBattleStats } from "./wildBattles";

const bite = makeMove({ id: "bite", power: 40, staminaCost: 1 });
const learnset = [{ level: 1, moveId: "bite" }];
const catalog = makeCatalog({
  species: [
    makeSpecies({ id: "hero", learnset }),
    makeSpecies({ id: "brute", learnset, xpYield: 1 }),
  ],
  moves: [bite],
});
const plan = { leads: ["hero"], partners: 0, partnerPool: [] };
const tableOf = (level: number) => ({
  rate: 0.1,
  slots: [{ speciesId: "brute", minLevel: level, maxLevel: level, weight: 1 }],
});

describe("wildBattleStats", () => {
  it("sends the team out at the lowest level the wildlife comes at", () => {
    const stats = wildBattleStats(tableOf(12), plan, 20, catalog, createSeededRng(3));
    expect(stats?.teamLevel).toBe(12);
    expect(stats?.winRate).toBeGreaterThan(0);
    expect(stats?.winRate).toBeLessThan(1);
    expect(stats?.hpLostPerBattle).toBeGreaterThan(0);
    expect(stats?.battlesPerRest).toBeGreaterThanOrEqual(1);
  });

  it("is reproducible from the seed", () => {
    const first = wildBattleStats(tableOf(12), plan, 10, catalog, createSeededRng(9));
    expect(wildBattleStats(tableOf(12), plan, 10, catalog, createSeededRng(9))).toEqual(first);
  });

  it("has nothing to say about a map without wildlife", () => {
    expect(
      wildBattleStats({ rate: 0.1, slots: [] }, plan, 5, catalog, createSeededRng(1)),
    ).toBeNull();
  });
});

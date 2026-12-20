import { describe, expect, it } from "vitest";
import { levelForXp, scaledXp, xpForLevel, xpReward } from "@/domain/creature/experience";
import type { Quest } from "@/domain/quest/quest";
import { makeCatalog, makeSpecies } from "@/domain/testing/fixtures";
import type { WorldMap } from "@/domain/world/worldMap";
import { progressStory, questRoute, type StoryInput } from "./story";
import { TIME_MODEL } from "./timeModel";
import { averagePrize, averageXp } from "./wildlife";
import { createEvalWorld } from "./world";

const quest = (id: string, level: number, overrides: Partial<Quest> = {}): Quest => ({
  id,
  giverId: "elder",
  turnInId: "elder",
  requires: [],
  level,
  objectives: [],
  reward: { xp: 0, money: 0, items: {} },
  ...overrides,
});

describe("questRoute", () => {
  const chains = [
    {
      id: "main",
      kind: "story" as const,
      quests: [quest("a", 2), quest("b", 9, { requires: ["a", "detour"] })],
    },
    {
      id: "side",
      kind: "side" as const,
      quests: [quest("detour", 5), quest("idle", 1)],
    },
  ];

  it("takes the story and only the side quests it requires", () => {
    expect(questRoute(chains, "story").map((step) => step.quest.id)).toEqual(["a", "detour", "b"]);
  });

  it("takes everything, lowest suggested level first among the quests on offer", () => {
    expect(questRoute(chains, "all").map((step) => step.quest.id)).toEqual([
      "idle",
      "a",
      "detour",
      "b",
    ]);
  });

  it("rejects quests that require something unknown", () => {
    const broken = [
      { id: "x", kind: "story" as const, quests: [quest("c", 1, { requires: ["?"] })] },
    ];
    expect(() => questRoute(broken, "story")).toThrow(/Unknown quest/);
  });
});

describe("progressStory", () => {
  const prey = makeSpecies({ id: "prey", xpYield: 60 });
  const boss = makeSpecies({ id: "boss", xpYield: 200 });
  const slots = [
    { speciesId: "prey", minLevel: 5, maxLevel: 5, weight: 1 },
    { speciesId: "boss", minLevel: 5, maxLevel: 5, weight: 3 },
  ];
  const catalog = makeCatalog({
    species: [prey, boss],
    encounterTables: { field: { rate: 0.1, slots } },
    setBattles: [{ id: "showdown", speciesId: "boss", level: 12, questId: "fight" }],
  });
  const map: WorldMap = {
    id: "field",
    name: "Field",
    width: 1,
    height: 1,
    terrain: ["encounter"],
    spawns: new Map(),
    warps: [],
    interactions: [],
    characters: [
      { id: "elder", x: 0, y: 0, facing: "down", appearsAfter: null, leavesAfter: null },
    ],
    setBattles: [{ id: "showdown", x: 0, y: 0, width: 1, height: 1, facing: "left" }],
    gatherSpots: [],
    areas: [],
    encounterTableId: "field",
    dark: false,
  };
  const world = createEvalWorld(catalog, new Map([["field", map]]));
  const route = [
    {
      quest: quest("hunt", 5, {
        objectives: [{ kind: "defeat", speciesId: "prey", mapId: null, count: 2 }],
        reward: { xp: 100, money: 40, items: {} },
      }),
      chainId: "main",
    },
    {
      quest: quest("fight", 14, {
        objectives: [{ kind: "setBattle", setBattleId: "showdown", count: 1 }],
      }),
      chainId: "main",
    },
  ];
  const input = (targetLevel: number | null): StoryInput => ({
    world,
    route,
    starterLevel: 5,
    startingMoney: 100,
    dialogue: () => ["Hello"],
    targetLevel: () => targetLevel,
    wildTurns: () => 3,
    setBattleTurns: () => 6,
    time: TIME_MODEL,
  });

  it("counts the battles met while looking for a species, and what they bring", () => {
    const [hunt] = progressStory(input(null));
    const met = 2 / 0.25;
    let xp = xpForLevel(5);
    for (let battle = 0; battle < met; battle += 1) {
      xp += averageXp(slots, catalog, levelForXp(xp));
    }
    xp += scaledXp(100, 5, levelForXp(xp));
    const money = Math.round(100 + met * averagePrize(slots) + 40);
    expect(hunt).toMatchObject({ battles: met, arrivalLevel: 5, money });
    expect(hunt?.leavingLevel).toBe(levelForXp(xp));
  });

  it("trains up to the target level on the set battle's own ground before fighting it", () => {
    const [, untrained] = progressStory(input(null));
    const [, trained] = progressStory(input(20));
    expect(untrained?.trainingBattles).toBe(0);
    expect(trained?.trainingBattles).toBeGreaterThan(0);
    expect(trained?.setBattleLevel).toBe(20);
    expect(trained?.timeMs).toBeGreaterThan(untrained?.timeMs ?? 0);
    const after = xpForLevel(20) + scaledXp(xpReward(boss, 12), 12, 20);
    expect(trained?.leavingLevel).toBe(levelForXp(after));
  });
});

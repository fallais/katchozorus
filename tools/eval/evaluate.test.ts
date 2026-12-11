import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { catalog } from "@/content/catalog";
import { NEW_GAME } from "@/content/newGame";
import { QUEST_CHAINS, QUESTS } from "@/content/quests";
import { SHOPS } from "@/content/shops";
import { STARTER_SPECIES_IDS } from "@/content/species";
import { evaluate } from "./evaluate";
import { duration, renderReport } from "./report";
import { TIME_MODEL } from "./timeModel";
import { createEvalWorld, loadMaps } from "./world";

describe("evaluate on the shipped game", () => {
  const world = createEvalWorld(catalog, loadMaps(join(process.cwd(), "public/assets/maps")));
  const report = evaluate(
    {
      world,
      chains: QUEST_CHAINS,
      starters: STARTER_SPECIES_IDS,
      shops: SHOPS,
      starterLevel: NEW_GAME.starterLevel,
      startingMoney: NEW_GAME.startingMoney,
      dialogue: () => [],
      time: TIME_MODEL,
    },
    { runs: 3, seed: 1 },
  );

  it("follows every quest and measures every set battle and wild region", () => {
    expect(report.everythingTrained).toHaveLength(QUESTS.length);
    expect(report.setBattles).toHaveLength(catalog.allSetBattles.length);
    expect(report.setBattles.every((entry) => entry.mapId !== null)).toBe(true);
    expect(report.wild.length).toBeGreaterThan(0);
    expect(report.regions).toHaveLength(report.wild.length);
  });

  it("renders a report with every section", () => {
    const text = renderReport(report);
    for (const heading of [
      "## Length",
      "## Set battles",
      "## Story progression",
      "## Wild battles",
      "## Regions",
    ]) {
      expect(text).toContain(heading);
    }
  });
});

describe("duration", () => {
  it("shows minutes, then hours and minutes", () => {
    expect(duration(4 * 60_000)).toBe("4m");
    expect(duration(125 * 60_000)).toBe("2h 05m");
  });
});

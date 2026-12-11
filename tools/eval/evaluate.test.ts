import { describe, expect, it } from "vitest";
import { catalog } from "@/content/catalog";
import { QUESTS } from "@/content/quests";
import { STARTER_SPECIES_IDS } from "@/content/species";
import { evaluate } from "./evaluate";
import { duration, renderReport } from "./report";
import { shippedGame } from "./shippedGame";

describe("evaluate on the shipped game", () => {
  const report = evaluate(shippedGame(process.cwd()), { runs: 3, seed: 1, playthroughs: 1 });

  it("follows every quest and measures every set battle and wild region", () => {
    expect(report.everythingTrained).toHaveLength(QUESTS.length);
    expect(report.setBattles).toHaveLength(catalog.allSetBattles.length);
    expect(report.setBattles.every((entry) => entry.mapId !== null)).toBe(true);
    expect(report.wild.length).toBeGreaterThan(0);
    expect(report.regions).toHaveLength(report.wild.length);
  });

  it("plays every route to its end with each starter", () => {
    expect(report.playthroughs).toHaveLength(2 * STARTER_SPECIES_IDS.length);
    for (const run of report.playthroughs) {
      expect(run.stuck, `${run.route} with ${run.starter}`).toEqual([]);
    }
  });

  it("renders a report with every section", () => {
    const text = renderReport(report);
    for (const heading of [
      "## Length",
      "## Set battles",
      "## Story progression",
      "## Wild battles",
      "## Regions",
      "## Playthroughs",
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

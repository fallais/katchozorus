import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { catalog } from "@/content/catalog";
import { NEW_GAME } from "@/content/newGame";
import { QUEST_CHAINS, QUESTS } from "@/content/quests";
import { SHOPS } from "@/content/shops";
import { STARTER_SPECIES_IDS } from "@/content/species";
import { evaluate } from "./evaluate";
import { renderReport } from "./report";
import { TIME_MODEL } from "./timeModel";
import { createEvalWorld, loadMaps } from "./world";

const USAGE = "Usage: pnpm eval [--runs <count>] [--seed <number>] [--json <file>]";

function positiveInt(name: string, raw: string | undefined, fallback: number): number {
  if (raw === undefined) return fallback;
  const value = Number(raw);
  if (!Number.isSafeInteger(value) || value < 1) {
    throw new Error(`--${name} must be a positive whole number, got "${raw}"\n${USAGE}`);
  }
  return value;
}

const { values } = parseArgs({
  options: {
    runs: { type: "string" },
    seed: { type: "string" },
    json: { type: "string" },
  },
});
const settings = {
  runs: positiveInt("runs", values.runs, 200),
  seed: positiveInt("seed", values.seed, 1),
};

const dialogueById = new Map(
  QUESTS.map((quest) => [
    quest.id,
    [...quest.text.en.offer, quest.text.en.accepted, ...quest.text.en.complete],
  ]),
);

const world = createEvalWorld(catalog, loadMaps(join(process.cwd(), "public/assets/maps")));
const report = evaluate(
  {
    world,
    chains: QUEST_CHAINS,
    starters: STARTER_SPECIES_IDS,
    shops: SHOPS,
    starterLevel: NEW_GAME.starterLevel,
    startingMoney: NEW_GAME.startingMoney,
    dialogue: (questId) => dialogueById.get(questId) ?? [],
    time: TIME_MODEL,
  },
  settings,
);

if (values.json !== undefined) writeFileSync(values.json, `${JSON.stringify(report, null, 2)}\n`);
process.stdout.write(renderReport(report));

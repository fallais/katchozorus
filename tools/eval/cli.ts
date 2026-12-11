import { writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { evaluate } from "./evaluate";
import { renderReport } from "./report";
import { shippedGame } from "./shippedGame";

const USAGE =
  "Usage: pnpm eval [--runs <count>] [--playthroughs <count>] [--seed <number>] [--json <file>]";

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
    playthroughs: { type: "string" },
    seed: { type: "string" },
    json: { type: "string" },
  },
});
const report = evaluate(shippedGame(process.cwd()), {
  runs: positiveInt("runs", values.runs, 200),
  playthroughs: positiveInt("playthroughs", values.playthroughs, 3),
  seed: positiveInt("seed", values.seed, 1),
});

if (values.json !== undefined) writeFileSync(values.json, `${JSON.stringify(report, null, 2)}\n`);
process.stdout.write(renderReport(report));

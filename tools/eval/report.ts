import { WORLD } from "@/content/world";
import { continentOf } from "@/domain/world/continent";
import {
  COMFORTABLE_WIN_RATE,
  EVEN_WIN_RATE,
  type EvalReport,
  type PlaythroughReport,
} from "./evaluate";
import { ACTIVITIES } from "./playthrough/bot";
import { winRateAt } from "./setBattleOdds";
import type { StoryStep } from "./story";

const percent = (value: number): string => `${Math.round(value * 100)}%`;

const continentName = (mapId: string): string => continentOf(WORLD, mapId)?.name ?? "-";

export function duration(ms: number): string {
  const minutes = Math.round(ms / 60_000);
  const hours = Math.floor(minutes / 60);
  return hours > 0 ? `${hours}h ${String(minutes % 60).padStart(2, "0")}m` : `${minutes}m`;
}

/** A threshold level from a win curve: `≤n` when even the lowest level tried wins that often. */
function threshold(level: number | null, lowest: number | undefined): string {
  if (level === null) return "never";
  return level === lowest ? `≤${level}` : String(level);
}

function table(headers: readonly string[], rows: readonly (readonly string[])[]): string {
  const line = (cells: readonly string[]) => `| ${cells.join(" | ")} |`;
  return [line(headers), line(headers.map(() => "---")), ...rows.map(line)].join("\n");
}

const sum = (steps: readonly StoryStep[], pick: (step: StoryStep) => number): number =>
  steps.reduce((total, step) => total + pick(step), 0);

function lengthSection(report: EvalReport): string {
  const routes: readonly [string, readonly StoryStep[]][] = [
    ["Story, no training", report.storyUntrained],
    [`Story, training to ${percent(COMFORTABLE_WIN_RATE)} wins`, report.storyTrained],
    ["Every quest, no training", report.everythingUntrained],
    [`Every quest, training to ${percent(COMFORTABLE_WIN_RATE)} wins`, report.everythingTrained],
  ];
  return [
    "## Length",
    "",
    table(
      ["Route", "Quests", "Battles", "Training battles", "Final lead level", "Time without travel"],
      routes.map(([label, steps]) => [
        label,
        String(steps.length),
        String(sum(steps, (step) => step.battles)),
        String(sum(steps, (step) => step.trainingBattles)),
        String(steps.at(-1)?.leavingLevel ?? "-"),
        duration(sum(steps, (step) => step.timeMs)),
      ]),
    ),
    "",
    "Time counts dialogue, battles and walking the grass between them, but not travel between places: the playthroughs below walk every step.",
  ].join("\n");
}

function setBattleSection(report: EvalReport): string {
  const labels = report.setBattles[0]?.curves.map((curve) => curve.label) ?? [];
  const rows = report.setBattles.map(({ setBattle, mapId, counters, curves }) => {
    const reached = [...report.storyUntrained, ...report.everythingUntrained].find(
      (step) => step.setBattle?.id === setBattle.id,
    );
    const level = reached?.setBattleLevel ?? null;
    const team = curves[0];
    const odds = level === null || team === undefined ? null : winRateAt(team.curve, level);
    return [
      setBattle.id,
      mapId ?? "-",
      String(setBattle.level),
      String(counters),
      ...curves.map(
        ({ curve, evenLevel, comfortableLevel }) =>
          `${threshold(evenLevel, curve[0]?.level)} / ${threshold(comfortableLevel, curve[0]?.level)}`,
      ),
      level === null ? "-" : String(level),
      odds === null ? "-" : percent(odds),
    ];
  });
  return [
    "## Set battles",
    "",
    `Each cell gives the team level needed to win ${percent(EVEN_WIN_RATE)} / ${percent(COMFORTABLE_WIN_RATE)} of the time. The team of 3 is a random starter and two creatures drawn from the wild reachable by then, with three of the best salve sold by then. "Counters" are species reachable by then whose own type hits the creature super effectively. The last columns show the lead's level on arrival without training, following the story when the set battle is part of it and every quest otherwise, and the team's odds at that level.`,
    "",
    table(["Set battle", "Map", "Level", "Counters", ...labels, "Story level", "Odds"], rows),
  ].join("\n");
}

function storySection(report: EvalReport): string {
  return [
    `## Story progression (training to ${percent(COMFORTABLE_WIN_RATE)} wins)`,
    "",
    "The lead's level when taking each quest, against the level the quest suggests. Battles count those met while looking for the right species.",
    "",
    table(
      ["#", "Quest", "Chain", "Suggested", "Lead", "Gap", "Battles", "Training", "Money", "Time"],
      report.storyTrained.map((step, index) => {
        const gap = step.arrivalLevel - step.guideLevel;
        return [
          String(index + 1),
          step.setBattle === null ? step.questId : `**${step.questId}**`,
          step.chainId,
          String(step.guideLevel),
          String(step.arrivalLevel),
          gap > 0 ? `+${gap}` : String(gap),
          String(step.battles),
          String(step.trainingBattles),
          String(step.money),
          duration(step.timeMs),
        ];
      }),
    ),
  ].join("\n");
}

function wildSection(report: EvalReport): string {
  return [
    "## Wild battles",
    "",
    "A team of three at the region's lowest wild level, with no items, battles until its HP falls below a third.",
    "",
    table(
      [
        "Continent",
        "Region",
        "Team level",
        "Win rate",
        "Turns",
        "HP lost per battle",
        "Battles per rest",
      ],
      [...report.wild]
        .sort((a, b) => a.stats.teamLevel - b.stats.teamLevel)
        .map(({ mapId, name, stats }) => [
          continentName(mapId),
          name,
          String(stats.teamLevel),
          percent(stats.winRate),
          stats.averageTurns.toFixed(1),
          percent(stats.hpLostPerBattle),
          stats.battlesPerRest.toFixed(1),
        ]),
    ),
  ].join("\n");
}

function regionSection(report: EvalReport): string {
  return [
    "## Regions",
    "",
    "Battles per level are for a creature at the region's lowest wild level. Lures are standard ones, thrown at a quarter of the creature's HP.",
    "",
    table(
      [
        "Continent",
        "Region",
        "Levels",
        "Steps per encounter",
        "Species",
        "XP per battle",
        "Battles per level",
        "Hardest catch",
      ],
      report.regions.map((region) => [
        continentName(region.mapId),
        region.name,
        `${region.minLevel}–${region.maxLevel}`,
        (1 / region.encounterRate).toFixed(1),
        String(region.speciesCount),
        region.xpPerBattle.toFixed(0),
        region.battlesPerLevel.toFixed(1),
        `${region.hardestCatch.speciesId} (${region.hardestCatch.lures.toFixed(1)} lures)`,
      ]),
    ),
  ].join("\n");
}

function median(values: readonly number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  if (sorted.length === 0) return 0;
  return sorted.length % 2 === 1
    ? (sorted[middle] ?? 0)
    : ((sorted[middle - 1] ?? 0) + (sorted[middle] ?? 0)) / 2;
}

const ROUTES = [
  ["story", "Story"],
  ["all", "Every quest"],
] as const;

function playthroughSection(report: EvalReport): string {
  const runsOf = (route: "story" | "all") =>
    report.playthroughs.filter((run) => run.route === route);
  const summary = ROUTES.map(([route, label]) => {
    const runs = runsOf(route);
    const middle = (pick: (run: PlaythroughReport) => number) => median(runs.map(pick));
    const times = runs.map((run) => run.totalMs);
    return [
      label,
      String(runs.length),
      duration(middle((run) => run.totalMs)),
      `${duration(Math.min(...times))}–${duration(Math.max(...times))}`,
      ...ACTIVITIES.map((activity) => duration(middle((run) => run.spent[activity]))),
      middle((run) => run.wildBattles).toFixed(0),
      middle((run) => run.losses).toFixed(0),
      middle((run) => run.madeLures).toFixed(0),
      middle((run) => run.finalLevel).toFixed(0),
    ];
  });

  const chains = [
    ...new Set(report.playthroughs.flatMap((run) => run.completed.map((m) => m.chainId))),
  ];
  const finished = (run: PlaythroughReport, chainId: string): number | null => {
    const milestones = run.completed.filter((milestone) => milestone.chainId === chainId);
    return milestones.at(-1)?.atMs ?? null;
  };
  const chainRows = chains.map((chainId) => [
    chainId,
    ...ROUTES.map(([route]) => {
      const times = runsOf(route).flatMap((run) => finished(run, chainId) ?? []);
      return times.length === 0 ? "-" : duration(median(times));
    }),
  ]);

  const stuck = report.playthroughs.flatMap((run) =>
    run.stuck.map(
      (entry) =>
        `- ${run.route} route, ${run.starter}, seed ${run.seed}: **${entry.questId}**: ${entry.reason}`,
    ),
  );

  return [
    "## Playthroughs",
    "",
    "A bot plays a fresh game with each starter, on the real maps and rules: it walks every step, fights whatever it meets, rests, shops, gathers and crafts. It always knows where to go, so real players will take longer. Columns after the range are medians.",
    "",
    table(
      [
        "Route",
        "Runs",
        "Time",
        "Range",
        ...ACTIVITIES.map((activity) => activity[0]?.toUpperCase() + activity.slice(1)),
        "Wild battles",
        "Losses",
        "Lures made",
        "Final level",
      ],
      summary,
    ),
    "",
    "Play time at which each chain's last quest is handed in, median of the runs:",
    "",
    table(["Chain", ...ROUTES.map(([, label]) => label)], chainRows),
    "",
    stuck.length === 0
      ? "Every run finished every quest."
      : ["Quests the bot could not finish:", "", ...stuck].join("\n"),
  ].join("\n");
}

export function renderReport(report: EvalReport): string {
  const { runs, seed } = report.settings;
  return [
    "# Balance report",
    "",
    `Seed ${seed}, ${runs} runs per measurement.`,
    "",
    lengthSection(report),
    "",
    setBattleSection(report),
    "",
    storySection(report),
    "",
    wildSection(report),
    "",
    regionSection(report),
    "",
    playthroughSection(report),
    "",
  ].join("\n");
}

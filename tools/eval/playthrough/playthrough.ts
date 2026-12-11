import type { GameRules } from "@/application/game/GameSession";
import { isCompleted } from "@/domain/quest/quest";
import type { RouteStep } from "../story";
import type { TimeModel } from "../timeModel";
import type { EvalWorld } from "../world";
import { Bot, Stuck, type Activity } from "./bot";
import { startBotSession } from "./botSession";
import type { Navigator } from "./navigation";
import { playQuest, type QuestScript } from "./playQuest";

export interface PlaythroughInput {
  readonly world: EvalWorld;
  readonly navigator: Navigator;
  readonly rules: GameRules;
  readonly starter: string;
  readonly seed: number;
  readonly route: readonly RouteStep[];
  readonly script: QuestScript;
  readonly time: TimeModel;
  readonly shopKeepers: readonly string[];
}

export interface QuestMilestone {
  readonly questId: string;
  readonly chainId: string;
  /** The level the quest suggests to the player. */
  readonly guideLevel: number;
  /** The lead's level when the bot set out on it. */
  readonly arrivalLevel: number;
  /** Play time when it was handed in. */
  readonly atMs: number;
  readonly leadLevel: number;
}

export interface StuckQuest {
  readonly questId: string;
  readonly reason: string;
}

export interface PlaythroughResult {
  readonly starter: string;
  readonly seed: number;
  readonly totalMs: number;
  readonly spent: Readonly<Record<Activity, number>>;
  readonly steps: number;
  readonly wildBattles: number;
  /** Battles lost, each one sending the player home. */
  readonly losses: number;
  /** Lures made from gathered materials because none could be bought. */
  readonly madeLures: number;
  readonly finalLevel: number;
  /** Experience earned by the whole party, by where it came from. */
  readonly xp: { readonly battles: number; readonly quests: number };
  readonly completed: readonly QuestMilestone[];
  /** Quests the bot could not finish, and why. */
  readonly stuck: readonly StuckQuest[];
}

/**
 * Plays the route's quests in order with a fresh game. A quest the bot gets stuck on is set aside
 * and tried again whenever another quest is handed in, since that may be what it was waiting for.
 */
export function playthrough(input: PlaythroughInput): PlaythroughResult {
  const { world } = input;
  const { session, rng } = startBotSession(world.catalog, input.rules, input.starter, input.seed);
  const bot = new Bot({
    world,
    navigator: input.navigator,
    session,
    rng,
    time: input.time,
    shopKeepers: input.shopKeepers,
  });

  let pending = [...input.route];
  const blocked = new Map<string, string>();
  const completed: QuestMilestone[] = [];
  for (;;) {
    const next = pending.find(
      ({ quest }) =>
        !blocked.has(quest.id) &&
        quest.requires.every((id) => isCompleted(session.data.quests, id)),
    );
    if (next === undefined) break;
    const arrivalLevel = bot.leadLevel;
    try {
      playQuest(bot, world, next.quest, input.script);
    } catch (error) {
      if (!(error instanceof Stuck)) throw error;
      blocked.set(next.quest.id, error.message);
      continue;
    }
    completed.push({
      questId: next.quest.id,
      chainId: next.chainId,
      guideLevel: next.quest.level,
      arrivalLevel,
      atMs: bot.totalMs,
      leadLevel: bot.leadLevel,
    });
    pending = pending.filter((step) => step !== next);
    blocked.clear();
  }

  return {
    starter: input.starter,
    seed: input.seed,
    totalMs: bot.totalMs,
    spent: { ...bot.spent },
    steps: bot.steps,
    wildBattles: bot.wildBattles,
    losses: bot.losses,
    madeLures: bot.madeLures,
    finalLevel: bot.leadLevel,
    xp: { ...bot.xp },
    completed,
    stuck: pending.map(({ quest }) => ({
      questId: quest.id,
      reason:
        blocked.get(quest.id) ??
        `Waits on ${quest.requires.filter((id) => !isCompleted(session.data.quests, id)).join(", ")}`,
    })),
  };
}

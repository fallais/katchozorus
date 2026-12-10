import type { ProfessionMastery } from "../profession/profession";

/**
 * Quests guide the player from region to region and reward them for it. They never gate
 * anything: a player who ignores them can still go everywhere and grow by battling alone.
 */

/** Beat or tame wild creatures. `null` filters match anything. */
export interface CreatureObjective {
  readonly kind: "defeat" | "catch";
  readonly speciesId: string | null;
  /** Only counts on this map. */
  readonly mapId: string | null;
  readonly count: number;
}

/** Walk into a named area of a map. */
export interface VisitObjective {
  readonly kind: "visit";
  readonly mapId: string;
  readonly area: string;
  readonly count: 1;
}

/** Overcome a set battle, by beating the creature or taming it. */
export interface SetBattleObjective {
  readonly kind: "setBattle";
  readonly setBattleId: string;
  readonly count: 1;
}

/** Gather or craft a number of one item; only what comes in while the quest is active counts. */
export interface WorkObjective {
  readonly kind: "gather" | "craft";
  readonly itemId: string;
  readonly count: number;
}

/** Something the player must do while a quest is active. */
export type QuestObjective =
  CreatureObjective | VisitObjective | SetBattleObjective | WorkObjective;

export interface QuestReward {
  /** Given to every party member still standing. */
  readonly xp: number;
  readonly money: number;
  readonly items: Readonly<Record<string, number>>;
  /** A master's lesson, letting a profession grow further. */
  readonly mastery?: ProfessionMastery;
}

export interface Quest {
  readonly id: string;
  /** The character who offers the quest. */
  readonly giverId: string;
  /** The character the player reports back to, often the giver. */
  readonly turnInId: string;
  /** Quests that must be completed before this one is offered. */
  readonly requires: readonly string[];
  /** Shown to the player as guidance only. */
  readonly level: number;
  /** Empty for quests that only ask the player to go and talk to someone. */
  readonly objectives: readonly QuestObjective[];
  readonly reward: QuestReward;
}

export type QuestEntry =
  | { readonly state: "active"; readonly progress: readonly number[] }
  | { readonly state: "completed" };

/** The player's quests by id; quests never started are absent. */
export type QuestLog = Readonly<Record<string, QuestEntry>>;

export type QuestStatus = "locked" | "available" | "active" | "ready" | "completed";

/** What happened in the world that may count towards objectives. */
export type QuestEvent =
  | { readonly kind: CreatureObjective["kind"]; readonly speciesId: string; readonly mapId: string }
  | { readonly kind: "visit"; readonly mapId: string; readonly area: string }
  | { readonly kind: "setBattle"; readonly setBattleId: string }
  | { readonly kind: WorkObjective["kind"]; readonly itemId: string; readonly amount: number };

export const isCompleted = (log: QuestLog, questId: string): boolean =>
  log[questId]?.state === "completed";

export function questStatus(log: QuestLog, quest: Quest): QuestStatus {
  const entry = log[quest.id];
  if (entry === undefined) {
    return quest.requires.every((id) => isCompleted(log, id)) ? "available" : "locked";
  }
  if (entry.state === "completed") return "completed";
  return quest.objectives.every((objective, i) => (entry.progress[i] ?? 0) >= objective.count)
    ? "ready"
    : "active";
}

export function acceptQuest(log: QuestLog, quest: Quest): QuestLog {
  const status = questStatus(log, quest);
  if (status !== "available") throw new Error(`Quest "${quest.id}" is ${status}, not available`);
  return { ...log, [quest.id]: { state: "active", progress: quest.objectives.map(() => 0) } };
}

export function completeQuest(log: QuestLog, quest: Quest): QuestLog {
  const status = questStatus(log, quest);
  if (status !== "ready") throw new Error(`Quest "${quest.id}" is ${status}, not ready`);
  return { ...log, [quest.id]: { state: "completed" } };
}

/** How far an event takes an objective. */
function advance(objective: QuestObjective, event: QuestEvent): number {
  switch (objective.kind) {
    case "visit":
      return event.kind === "visit" &&
        objective.mapId === event.mapId &&
        objective.area === event.area
        ? 1
        : 0;
    case "setBattle":
      return event.kind === "setBattle" && objective.setBattleId === event.setBattleId ? 1 : 0;
    case "gather":
    case "craft":
      return (event.kind === "gather" || event.kind === "craft") &&
        objective.kind === event.kind &&
        objective.itemId === event.itemId
        ? event.amount
        : 0;
    case "defeat":
    case "catch":
      return (event.kind === "defeat" || event.kind === "catch") &&
        objective.kind === event.kind &&
        (objective.speciesId === null || objective.speciesId === event.speciesId) &&
        (objective.mapId === null || objective.mapId === event.mapId)
        ? 1
        : 0;
  }
}

/** Advances every active quest's matching objectives, never past what they ask for. */
export function recordQuestEvent(
  log: QuestLog,
  quests: readonly Quest[],
  event: QuestEvent,
): QuestLog {
  let next = log;
  for (const quest of quests) {
    const entry = next[quest.id];
    if (entry?.state !== "active") continue;
    const progress = quest.objectives.map((objective, i) => {
      const done = entry.progress[i] ?? 0;
      return Math.min(objective.count, done + advance(objective, event));
    });
    if (progress.some((value, i) => value !== entry.progress[i])) {
      next = { ...next, [quest.id]: { state: "active", progress } };
    }
  }
  return next;
}

/** What a character has to say about quests, in the order a conversation should cover it. */
export interface QuestTalk {
  /** Quests the player can hand in to this character now. */
  readonly ready: readonly Quest[];
  /** Quests this character can offer now. */
  readonly offers: readonly Quest[];
  /** Open quests this character gave or waits for, that cannot be handed in to them yet. */
  readonly pending: readonly Quest[];
}

export function questTalk(log: QuestLog, quests: readonly Quest[], characterId: string): QuestTalk {
  const ready: Quest[] = [];
  const offers: Quest[] = [];
  const pending: Quest[] = [];
  for (const quest of quests) {
    const gives = quest.giverId === characterId;
    const takes = quest.turnInId === characterId;
    const status = questStatus(log, quest);
    if (status === "ready" && takes) ready.push(quest);
    else if (status === "available" && gives) offers.push(quest);
    else if ((status === "active" || status === "ready") && (gives || takes)) pending.push(quest);
  }
  return { ready, offers, pending };
}

export interface ObjectiveProgress {
  readonly objective: QuestObjective;
  readonly done: number;
}

/** How far the player is with each objective; finished quests count as fully done. */
export function objectiveProgress(log: QuestLog, quest: Quest): readonly ObjectiveProgress[] {
  const entry = log[quest.id];
  return quest.objectives.map((objective, i) => ({
    objective,
    done:
      entry?.state === "completed"
        ? objective.count
        : Math.min(objective.count, entry?.progress[i] ?? 0),
  }));
}

/** Quests the player has accepted and not yet handed in, ready ones included. */
export function openQuests(log: QuestLog, quests: readonly Quest[]): readonly Quest[] {
  return quests.filter((quest) => log[quest.id]?.state === "active");
}

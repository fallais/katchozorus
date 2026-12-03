/**
 * Quests guide the player from region to region and reward them for it. They never gate
 * anything: a player who ignores them can still go everywhere and grow by battling alone.
 */

/** Something the player must do while a quest is active. `null` filters match anything. */
export interface QuestObjective {
  readonly kind: "defeat" | "catch";
  readonly speciesId: string | null;
  /** Only counts on this map. */
  readonly mapId: string | null;
  readonly count: number;
}

export interface QuestReward {
  /** Given to every party member still standing. */
  readonly xp: number;
  readonly money: number;
  readonly items: Readonly<Record<string, number>>;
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
export interface QuestEvent {
  readonly kind: QuestObjective["kind"];
  readonly speciesId: string;
  readonly mapId: string;
}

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

const counts = (objective: QuestObjective, event: QuestEvent): boolean =>
  objective.kind === event.kind &&
  (objective.speciesId === null || objective.speciesId === event.speciesId) &&
  (objective.mapId === null || objective.mapId === event.mapId);

/** Advances every active quest's matching objectives by one, never past what they ask for. */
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
      return counts(objective, event) ? Math.min(objective.count, done + 1) : done;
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

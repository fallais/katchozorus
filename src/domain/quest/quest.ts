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

/** Dig up creatures kept in stone, from any dig site. `null` matches any find. */
export interface DigObjective {
  readonly kind: "dig";
  readonly speciesId: string | null;
  readonly count: number;
}

/** Play a tune on an instrument while standing in a named area of a map. */
export interface PerformObjective {
  readonly kind: "perform";
  readonly tuneId: string;
  readonly mapId: string;
  readonly area: string;
  readonly count: 1;
}

/** Hand items over to the turn-in character, who takes them when the quest is handed in. */
export interface DeliverObjective {
  readonly kind: "deliver";
  readonly itemId: string;
  readonly count: number;
}

/** Bring a creature of a species along in the team to show the turn-in character. */
export interface ShowObjective {
  readonly kind: "show";
  readonly speciesId: string;
  readonly count: 1;
}

/** Have at least this many creatures in the team, however and whenever they joined it. */
export interface TeamObjective {
  readonly kind: "team";
  readonly count: number;
}

/** Met by what the player holds when handing in, not by anything done while the quest is active. */
export type HandInObjective = DeliverObjective | ShowObjective | TeamObjective;

/** Something the player must do while a quest is active. */
export type QuestObjective =
  | CreatureObjective
  | VisitObjective
  | SetBattleObjective
  | WorkObjective
  | DigObjective
  | PerformObjective
  | HandInObjective;

/** What the player carries, against which hand-in objectives are checked. */
export interface QuestHoldings {
  readonly inventory: Readonly<Record<string, number>>;
  /** The species of every creature in the team. */
  readonly teamSpecies: readonly string[];
}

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
  /** The level it is meant for: shown to the player, and what its experience is scaled against. */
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
  | { readonly kind: WorkObjective["kind"]; readonly itemId: string; readonly amount: number }
  | { readonly kind: "dig"; readonly speciesId: string }
  | {
      readonly kind: "perform";
      readonly tuneId: string;
      readonly mapId: string;
      /** The named place the tune was played in, or `null` out in the open. */
      readonly area: string | null;
    };

export const isCompleted = (log: QuestLog, questId: string): boolean =>
  log[questId]?.state === "completed";

/** How much of a hand-in objective the player holds right now. */
function held(objective: HandInObjective, holdings: QuestHoldings): number {
  switch (objective.kind) {
    case "deliver":
      return Math.min(objective.count, holdings.inventory[objective.itemId] ?? 0);
    case "show":
      return holdings.teamSpecies.includes(objective.speciesId) ? 1 : 0;
    case "team":
      return Math.min(objective.count, holdings.teamSpecies.length);
  }
}

const isHandIn = (objective: QuestObjective): objective is HandInObjective =>
  objective.kind === "deliver" || objective.kind === "show" || objective.kind === "team";

function doneOf(
  objective: QuestObjective,
  recorded: number | undefined,
  holdings: QuestHoldings,
): number {
  return isHandIn(objective) ? held(objective, holdings) : Math.min(objective.count, recorded ?? 0);
}

const offerStatus = (log: QuestLog, quest: Quest): "available" | "locked" =>
  quest.requires.every((id) => isCompleted(log, id)) ? "available" : "locked";

export function questStatus(log: QuestLog, quest: Quest, holdings: QuestHoldings): QuestStatus {
  const entry = log[quest.id];
  if (entry === undefined) return offerStatus(log, quest);
  if (entry.state === "completed") return "completed";
  return quest.objectives.every(
    (objective, i) => doneOf(objective, entry.progress[i], holdings) >= objective.count,
  )
    ? "ready"
    : "active";
}

export function acceptQuest(log: QuestLog, quest: Quest): QuestLog {
  const entry = log[quest.id];
  const status = entry === undefined ? offerStatus(log, quest) : entry.state;
  if (status !== "available") throw new Error(`Quest "${quest.id}" is ${status}, not available`);
  return { ...log, [quest.id]: { state: "active", progress: quest.objectives.map(() => 0) } };
}

export function completeQuest(log: QuestLog, quest: Quest, holdings: QuestHoldings): QuestLog {
  const status = questStatus(log, quest, holdings);
  if (status !== "ready") throw new Error(`Quest "${quest.id}" is ${status}, not ready`);
  return { ...log, [quest.id]: { state: "completed" } };
}

/** The items the turn-in character takes when the quest is handed in. */
export function questDeliveries(quest: Quest): readonly DeliverObjective[] {
  return quest.objectives.filter((objective) => objective.kind === "deliver");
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
    case "dig":
      return event.kind === "dig" &&
        (objective.speciesId === null || objective.speciesId === event.speciesId)
        ? 1
        : 0;
    case "perform":
      return event.kind === "perform" &&
        objective.tuneId === event.tuneId &&
        objective.mapId === event.mapId &&
        objective.area === event.area
        ? 1
        : 0;
    case "defeat":
    case "catch":
      return (event.kind === "defeat" || event.kind === "catch") &&
        objective.kind === event.kind &&
        (objective.speciesId === null || objective.speciesId === event.speciesId) &&
        (objective.mapId === null || objective.mapId === event.mapId)
        ? 1
        : 0;
    case "deliver":
    case "show":
    case "team":
      return 0;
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

export function questTalk(
  log: QuestLog,
  quests: readonly Quest[],
  characterId: string,
  holdings: QuestHoldings,
): QuestTalk {
  const ready: Quest[] = [];
  const offers: Quest[] = [];
  const pending: Quest[] = [];
  for (const quest of quests) {
    const gives = quest.giverId === characterId;
    const takes = quest.turnInId === characterId;
    const status = questStatus(log, quest, holdings);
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
export function objectiveProgress(
  log: QuestLog,
  quest: Quest,
  holdings: QuestHoldings,
): readonly ObjectiveProgress[] {
  const entry = log[quest.id];
  return quest.objectives.map((objective, i) => ({
    objective,
    done:
      entry?.state === "completed"
        ? objective.count
        : doneOf(objective, entry?.progress[i], holdings),
  }));
}

/** Quests the player has accepted and not yet handed in, ready ones included. */
export function openQuests(log: QuestLog, quests: readonly Quest[]): readonly Quest[] {
  return quests.filter((quest) => log[quest.id]?.state === "active");
}

import { MAX_MONEY } from "../save/saveData";
import { createSeededRng, randomInt } from "../shared/random";
import { allSlots, type EncounterTable } from "../world/encounter";
import type { QuestEvent } from "./quest";

/**
 * Small repeatable hunts scratched on a camp's board, new every day. They pay a little and are
 * never needed for the story; what is not handed in by the end of the day is wiped off.
 */

export const DAY_MS = 86_400_000;
export const TASKS_PER_BOARD = 3;
export const HUNT_SIZE = { min: 3, max: 5 } as const;
/** Taming one creature is worth as much as beating this many. */
const TAMING_WORTH = 4;

export interface DailyTask {
  readonly kind: "defeat" | "catch";
  readonly speciesId: string;
  /** Only creatures met on this map count. */
  readonly mapId: string;
  readonly count: number;
  /** The level such creatures usually have there, which sets what the task pays. */
  readonly level: number;
}

export interface TakenTask {
  readonly task: DailyTask;
  readonly progress: number;
  readonly claimed: boolean;
}

/** The tasks the player took on the given day, by board and line. */
export interface DailyLog {
  /** Days since the epoch. */
  readonly day: number;
  readonly taken: Readonly<Record<string, TakenTask>>;
}

export const NO_DAILY_TASKS: DailyLog = { day: 0, taken: {} };

export type DailyTaskStatus = "open" | "active" | "ready" | "claimed";

export const dayOf = (epochMs: number): number => Math.floor(epochMs / DAY_MS);

export const taskKey = (mapId: string, index: number): string => `${mapId}/${index}`;

/** FNV-1a, so each board draws its own tasks each day. */
function seedOf(mapId: string, day: number): number {
  let hash = 0x811c9dc5;
  for (const char of `${mapId}#${day}`) {
    hash ^= char.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/**
 * What a camp asks for on a given day: hunts of creatures living on its map and, when more than
 * one kind lives there, one to tame. The same board shows the same tasks to everyone all day.
 */
export function boardTasks(
  mapId: string,
  table: EncounterTable,
  day: number,
): readonly DailyTask[] {
  const levels = new Map<string, { min: number; max: number }>();
  for (const slot of allSlots(table)) {
    const known = levels.get(slot.speciesId);
    levels.set(slot.speciesId, {
      min: Math.min(known?.min ?? slot.minLevel, slot.minLevel),
      max: Math.max(known?.max ?? slot.maxLevel, slot.maxLevel),
    });
  }
  const pool = [...levels].sort(([a], [b]) => a.localeCompare(b));
  const rng = createSeededRng(seedOf(mapId, day));
  const size = Math.min(TASKS_PER_BOARD, pool.length);
  const tasks: DailyTask[] = [];
  for (let index = 0; index < size; index += 1) {
    const [picked] = pool.splice(randomInt(rng, 0, pool.length - 1), 1);
    if (picked === undefined) break;
    const [speciesId, { min, max }] = picked;
    const taming = size > 1 && index === size - 1;
    tasks.push({
      kind: taming ? "catch" : "defeat",
      speciesId,
      mapId,
      count: taming ? 1 : randomInt(rng, HUNT_SIZE.min, HUNT_SIZE.max),
      level: Math.round((min + max) / 2),
    });
  }
  return tasks;
}

/** Money for a finished task: about what the battles themselves paid, so a hunt pays double. */
export function taskReward(task: DailyTask): number {
  const perCreature = 10 + 2 * task.level;
  return perCreature * (task.kind === "catch" ? TAMING_WORTH : task.count);
}

/** The log as it stands on a day: yesterday's tasks are gone. */
export function logFor(log: DailyLog, day: number): DailyLog {
  return log.day === day ? log : { day, taken: {} };
}

export function taskStatus(log: DailyLog, day: number, key: string): DailyTaskStatus {
  const entry = logFor(log, day).taken[key];
  if (entry === undefined) return "open";
  if (entry.claimed) return "claimed";
  return entry.progress >= entry.task.count ? "ready" : "active";
}

export function takeTask(log: DailyLog, day: number, key: string, task: DailyTask): DailyLog {
  const current = logFor(log, day);
  if (current.taken[key] !== undefined) throw new Error(`Task ${key} is already taken`);
  return { day, taken: { ...current.taken, [key]: { task, progress: 0, claimed: false } } };
}

/** Counts a beaten or tamed creature towards every task of the day it fits. */
export function recordDailyEvent(log: DailyLog, day: number, event: QuestEvent): DailyLog {
  if (event.kind !== "defeat" && event.kind !== "catch") return log;
  const current = logFor(log, day);
  let taken = current.taken;
  for (const [key, entry] of Object.entries(current.taken)) {
    const { task } = entry;
    const fits =
      task.kind === event.kind && task.speciesId === event.speciesId && task.mapId === event.mapId;
    if (!fits || entry.claimed || entry.progress >= task.count) continue;
    taken = { ...taken, [key]: { ...entry, progress: entry.progress + 1 } };
  }
  return taken === current.taken ? log : { day, taken };
}

export interface ClaimedTask {
  readonly log: DailyLog;
  readonly money: number;
  /** What actually fitted in the purse. */
  readonly paid: number;
}

/** Hands in a finished task for its pay. */
export function claimTask(log: DailyLog, day: number, key: string, purse: number): ClaimedTask {
  const entry = logFor(log, day).taken[key];
  if (entry === undefined || taskStatus(log, day, key) !== "ready") {
    throw new Error(`Task ${key} is not ready to hand in`);
  }
  const money = taskReward(entry.task);
  return {
    log: { day, taken: { ...logFor(log, day).taken, [key]: { ...entry, claimed: true } } },
    money,
    paid: Math.max(0, Math.min(money, MAX_MONEY - purse)),
  };
}

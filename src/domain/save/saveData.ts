import type { Creature } from "../creature/creature";
import type { GatheredSpots } from "../profession/gathering";
import type { ProfessionCaps, ProfessionXp } from "../profession/profession";
import type { DailyLog } from "../quest/dailyTasks";
import type { QuestLog } from "../quest/quest";
import type { PlayerLocation } from "../world/location";

export const MAX_PARTY_SIZE = 6;
export const MAX_STORAGE_SIZE = 240;
export const MAX_MONEY = 999_999;
export const MAX_PLAYER_NAME_LENGTH = 10;

export interface PlayerState extends PlayerLocation {
  readonly name: string;
  readonly trainerId: string;
}

/** A fossil the player dug up, and whether the stone-reader has read it to them yet. */
export type FossilState = "found" | "read";

export interface DexRecord {
  readonly seen: readonly string[];
  readonly caught: readonly string[];
  /** Species found kept in stone, by species id. */
  readonly fossils: Readonly<Record<string, FossilState>>;
}

export interface SaveData {
  /** Epoch milliseconds. Used to pick the newest of the local and server copies. */
  readonly savedAt: number;
  readonly playtimeMs: number;
  readonly player: PlayerState;
  /** The continents the player has set foot on, in the order they first did. */
  readonly continents: readonly string[];
  readonly party: readonly Creature[];
  readonly storage: readonly Creature[];
  readonly dex: DexRecord;
  readonly inventory: Readonly<Record<string, number>>;
  readonly money: number;
  readonly badges: readonly string[];
  readonly flags: Readonly<Record<string, boolean>>;
  readonly quests: QuestLog;
  /** The tasks taken from the camps' boards today. */
  readonly daily: DailyLog;
  readonly professions: ProfessionXp;
  /** How far each profession can grow until a master teaches more. */
  readonly professionCaps: ProfessionCaps;
  readonly gathered: GatheredSpots;
  /** The shelter the player linked to, where they wake after losing; `null` wakes them at home. */
  readonly linkedRest: PlayerLocation | null;
}

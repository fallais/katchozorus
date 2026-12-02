import type { Creature } from "../creature/creature";
import type { Direction } from "../world/direction";

export const MAX_PARTY_SIZE = 6;
export const MAX_STORAGE_SIZE = 240;
export const MAX_MONEY = 999_999;
export const MAX_PLAYER_NAME_LENGTH = 10;

export interface PlayerState {
  readonly name: string;
  readonly trainerId: string;
  readonly mapId: string;
  readonly x: number;
  readonly y: number;
  readonly facing: Direction;
}

export interface DexRecord {
  readonly seen: readonly string[];
  readonly caught: readonly string[];
}

export interface SaveData {
  /** Epoch milliseconds. Used to pick the newest of the local and server copies. */
  readonly savedAt: number;
  readonly playtimeMs: number;
  readonly player: PlayerState;
  readonly party: readonly Creature[];
  readonly storage: readonly Creature[];
  readonly dex: DexRecord;
  readonly inventory: Readonly<Record<string, number>>;
  readonly money: number;
  readonly badges: readonly string[];
  readonly flags: Readonly<Record<string, boolean>>;
}

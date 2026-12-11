import { isFainted, type Creature } from "../creature/creature";
import { err, ok, type Result } from "../shared/result";
import { MAX_PARTY_SIZE, MAX_STORAGE_SIZE, type SaveData } from "./saveData";

/**
 * Why a creature can't move between the team and storage. The team always keeps a member who can
 * still battle, so the player is never left walking with nobody to send out.
 */
export type StorageError = "noneStanding" | "storageFull" | "teamFull";

const memberAt = (creatures: readonly Creature[], index: number, place: string): Creature => {
  const creature = creatures[index];
  if (creature === undefined) throw new RangeError(`No creature at ${place} slot ${index}`);
  return creature;
};

const keepsStanding = (party: readonly Creature[]): boolean =>
  party.some((creature) => !isFainted(creature));

/** Leaves a team member in storage, at the end of the list. */
export function storeMember(data: SaveData, partyIndex: number): Result<SaveData, StorageError> {
  const creature = memberAt(data.party, partyIndex, "team");
  if (data.storage.length >= MAX_STORAGE_SIZE) return err("storageFull");
  const party = data.party.filter((_, i) => i !== partyIndex);
  if (!keepsStanding(party)) return err("noneStanding");
  return ok({ ...data, party, storage: [...data.storage, creature] });
}

/** Brings a stored creature into the team, in the last slot. */
export function takeFromStorage(
  data: SaveData,
  storageIndex: number,
): Result<SaveData, StorageError> {
  const creature = memberAt(data.storage, storageIndex, "storage");
  if (data.party.length >= MAX_PARTY_SIZE) return err("teamFull");
  return ok({
    ...data,
    party: [...data.party, creature],
    storage: data.storage.filter((_, i) => i !== storageIndex),
  });
}

/** Trades a team member for a stored creature: each takes the other's place. */
export function swapWithStorage(
  data: SaveData,
  partyIndex: number,
  storageIndex: number,
): Result<SaveData, StorageError> {
  const member = memberAt(data.party, partyIndex, "team");
  const stored = memberAt(data.storage, storageIndex, "storage");
  const party = data.party.map((creature, i) => (i === partyIndex ? stored : creature));
  if (!keepsStanding(party)) return err("noneStanding");
  return ok({
    ...data,
    party,
    storage: data.storage.map((creature, i) => (i === storageIndex ? member : creature)),
  });
}

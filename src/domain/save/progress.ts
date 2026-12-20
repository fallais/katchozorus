import type { BattleOutcome, BattleState } from "../battle/battle";
import { battlePrize } from "../battle/prize";
import type { Catalog } from "../catalog";
import { fullyRestored, statsOf, type Creature } from "../creature/creature";
import type { PlayerLocation } from "../world/location";
import { MAX_MONEY, MAX_PARTY_SIZE, MAX_STORAGE_SIZE, type SaveData } from "./saveData";

export type CreatureDestination = "party" | "storage" | "released";

export function markSeen(data: SaveData, speciesId: string): SaveData {
  if (data.dex.seen.includes(speciesId)) return data;
  return { ...data, dex: { ...data.dex, seen: [...data.dex.seen, speciesId] } };
}

export function markCaught(data: SaveData, speciesId: string): SaveData {
  const seen = markSeen(data, speciesId);
  if (seen.dex.caught.includes(speciesId)) return seen;
  return { ...seen, dex: { ...seen.dex, caught: [...seen.dex.caught, speciesId] } };
}

/** New creatures join the party while it has room, then go to storage; with both full they are released. */
export function receiveCreature(
  data: SaveData,
  creature: Creature,
): { readonly data: SaveData; readonly destination: CreatureDestination } {
  if (data.party.length < MAX_PARTY_SIZE) {
    return { data: { ...data, party: [...data.party, creature] }, destination: "party" };
  }
  if (data.storage.length < MAX_STORAGE_SIZE) {
    return { data: { ...data, storage: [...data.storage, creature] }, destination: "storage" };
  }
  return { data, destination: "released" };
}

/** Swaps two team members; the first standing member is the one sent out in battle. */
export function swapPartyMembers(data: SaveData, a: number, b: number): SaveData {
  const first = data.party[a];
  const second = data.party[b];
  if (first === undefined || second === undefined) {
    throw new RangeError(`Cannot swap team slots ${a} and ${b}`);
  }
  if (a === b) return data;
  return {
    ...data,
    party: data.party.map((creature, i) => (i === a ? second : i === b ? first : creature)),
  };
}

export function restParty(data: SaveData, catalog: Catalog): SaveData {
  return {
    ...data,
    party: data.party.map((creature) =>
      fullyRestored(creature, catalog.species(creature.speciesId)),
    ),
  };
}

export interface BattleConclusion {
  readonly data: SaveData;
  readonly outcome: BattleOutcome;
  /** Where a tamed creature went; `null` unless the outcome is `caught`. */
  readonly caughtTo: CreatureDestination | null;
  /** Money the win brought in, once the purse is full no more; 0 unless the outcome is `won`. */
  readonly prize: number;
}

/** Losing a battle will wake the player here, until they link to another shelter. */
export function linkTo(data: SaveData, shelter: PlayerLocation): SaveData {
  return { ...data, linkedRest: shelter };
}

export function isLinkedTo(data: SaveData, shelter: PlayerLocation): boolean {
  const linked = data.linkedRest;
  return (
    linked !== null &&
    linked.mapId === shelter.mapId &&
    linked.x === shelter.x &&
    linked.y === shelter.y
  );
}

/**
 * Stamina is a per-battle resource and refills afterwards; HP carries over.
 * Losing sends the player back to the shelter they linked to, or home, where the team is tended
 * back to full health. Winning pays a prize for the beaten creature.
 */
export function concludeBattle(
  data: SaveData,
  battle: BattleState,
  catalog: Catalog,
  home: PlayerLocation,
): BattleConclusion {
  if (battle.phase !== "ended" || battle.outcome === null) {
    throw new Error("Cannot conclude a battle that is still going on");
  }
  const rested = (creature: Creature): Creature => ({
    ...creature,
    stamina: statsOf(creature, catalog.species(creature.speciesId)).stamina,
  });
  let next: SaveData = { ...data, party: battle.party.map(rested), inventory: battle.inventory };

  switch (battle.outcome) {
    case "caught": {
      const received = receiveCreature(
        markCaught(next, battle.wild.speciesId),
        rested(battle.wild),
      );
      return {
        data: received.data,
        outcome: "caught",
        caughtTo: received.destination,
        prize: 0,
      };
    }
    case "lost":
      next = restParty(next, catalog);
      return {
        data: { ...next, player: { ...next.player, ...(next.linkedRest ?? home) } },
        outcome: "lost",
        caughtTo: null,
        prize: 0,
      };
    case "won": {
      const prize = Math.min(battlePrize(battle.wild.level), MAX_MONEY - next.money);
      return {
        data: { ...next, money: next.money + prize },
        outcome: "won",
        caughtTo: null,
        prize,
      };
    }
    case "fled":
      return { data: next, outcome: "fled", caughtTo: null, prize: 0 };
  }
}

import {
  startWildBattle,
  WILD_TRAINER_ID,
  type BattleAction,
  type BattleActionError,
  type BattleState,
  type TurnResult,
} from "@/domain/battle/battle";
import { resolveTurn } from "@/domain/battle/turn";
import type { Catalog } from "@/domain/catalog";
import { createCreature, isFainted } from "@/domain/creature/creature";
import { concludeBattle, markSeen, restParty, type BattleConclusion } from "@/domain/save/progress";
import type { SaveData } from "@/domain/save/saveData";
import type { Result } from "@/domain/shared/result";
import type { Rng } from "@/domain/shared/random";
import { rollEncounter } from "@/domain/world/encounter";
import type { PlayerLocation } from "@/domain/world/location";
import type { Clock } from "../ports/Clock";
import type { IdGenerator } from "../ports/IdGenerator";

export interface GameRules {
  readonly starterLevel: number;
  readonly startingInventory: Readonly<Record<string, number>>;
  readonly startingMoney: number;
  readonly startLocation: PlayerLocation;
  /** Where the player wakes up after losing a battle. */
  readonly home: PlayerLocation;
}

export interface GameSessionDependencies {
  readonly catalog: Catalog;
  readonly rng: Rng;
  readonly ids: IdGenerator;
  readonly clock: Clock;
  readonly rules: GameRules;
}

export interface NewGame {
  readonly playerName: string;
  readonly starterSpeciesId: string;
}

/** The running game: owns the player's progress and exposes every gameplay use case to the UI. */
export class GameSession {
  private constructor(
    private readonly deps: GameSessionDependencies,
    private current: SaveData,
  ) {}

  static startNew(
    deps: GameSessionDependencies,
    { playerName, starterSpeciesId }: NewGame,
  ): GameSession {
    const { rules, catalog, ids } = deps;
    const trainerId = ids.next();
    const starter = createCreature({
      uid: ids.next(),
      species: catalog.species(starterSpeciesId),
      level: rules.starterLevel,
      originalTrainerId: trainerId,
    });
    return new GameSession(deps, {
      savedAt: deps.clock.now(),
      playtimeMs: 0,
      player: { name: playerName, trainerId, ...rules.startLocation },
      party: [starter],
      storage: [],
      dex: { seen: [starterSpeciesId], caught: [starterSpeciesId] },
      inventory: rules.startingInventory,
      money: rules.startingMoney,
      badges: [],
      flags: {},
    });
  }

  static resume(deps: GameSessionDependencies, data: SaveData): GameSession {
    return new GameSession(deps, data);
  }

  get data(): SaveData {
    return this.current;
  }

  moveTo(location: PlayerLocation): void {
    this.current = { ...this.current, player: { ...this.current.player, ...location } };
  }

  /** Rolls for a wild creature after a step in encounter terrain. Returns the battle to fight, if any. */
  encounter(encounterTableId: string): BattleState | null {
    const { catalog, rng, ids } = this.deps;
    if (!this.current.party.some((creature) => !isFainted(creature))) return null;
    const table = catalog.encounterTable(encounterTableId);
    if (table === undefined) throw new Error(`Unknown encounter table: ${encounterTableId}`);

    const rolled = rollEncounter(table, rng);
    if (rolled === null) return null;
    const wild = createCreature({
      uid: ids.next(),
      species: catalog.species(rolled.speciesId),
      level: rolled.level,
      originalTrainerId: WILD_TRAINER_ID,
    });
    this.current = markSeen(this.current, wild.speciesId);
    return startWildBattle({
      trainerId: this.current.player.trainerId,
      party: this.current.party,
      inventory: this.current.inventory,
      wild,
    });
  }

  playTurn(battle: BattleState, action: BattleAction): Result<TurnResult, BattleActionError> {
    return resolveTurn(battle, action, { catalog: this.deps.catalog, rng: this.deps.rng });
  }

  finishBattle(battle: BattleState): BattleConclusion {
    const conclusion = concludeBattle(
      this.current,
      battle,
      this.deps.catalog,
      this.deps.rules.home,
    );
    this.current = conclusion.data;
    return conclusion;
  }

  restParty(): void {
    this.current = restParty(this.current, this.deps.catalog);
  }
}

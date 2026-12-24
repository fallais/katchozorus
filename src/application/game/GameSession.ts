import {
  startSetBattle,
  startWildBattle,
  WILD_TRAINER_ID,
  type BattleAction,
  type BattleActionError,
  type BattleState,
  type TurnResult,
} from "@/domain/battle/battle";
import {
  isSetBattleWaiting,
  questSetBattleOutcome,
  recordSetBattleOutcome,
  type SetBattleOutcome,
} from "@/domain/battle/setBattle";
import { resolveTurn } from "@/domain/battle/turn";
import type { Catalog } from "@/domain/catalog";
import {
  boardTasks,
  claimTask,
  dayOf,
  logFor,
  recordDailyEvent,
  takeTask,
  taskKey,
  taskReward,
  taskStatus,
  NO_DAILY_TASKS,
  type DailyTask,
  type DailyTaskStatus,
} from "@/domain/quest/dailyTasks";
import {
  createCreature,
  forgottenMoves,
  isFainted,
  recallMove,
  replaceMove,
  type Creature,
} from "@/domain/creature/creature";
import {
  acceptQuest,
  completeQuest,
  openQuests,
  questDeliveries,
  questTalk,
  type Quest,
  type QuestHoldings,
  recordQuestEvent,
  type QuestEvent,
  type QuestTalk,
} from "@/domain/quest/quest";
import { markFossilsRead, unreadFossils } from "@/domain/save/fossils";
import { grantReward, type GrantedReward } from "@/domain/save/rewards";
import {
  concludeBattle,
  isLinkedTo,
  linkTo,
  markSeen,
  restParty,
  swapPartyMembers,
  type BattleConclusion,
} from "@/domain/save/progress";
import type { SaveData } from "@/domain/save/saveData";
import {
  storeMember,
  swapWithStorage,
  takeFromStorage,
  type StorageError,
} from "@/domain/save/storage";
import type { Result } from "@/domain/shared/result";
import type { Rng } from "@/domain/shared/random";
import { rollEncounter } from "@/domain/world/encounter";
import { visitedAfter, type World } from "@/domain/world/continent";
import type { PlayerLocation } from "@/domain/world/location";
import { charactersPresent } from "@/domain/world/presence";
import type { MapCharacter, MapGatherSpot } from "@/domain/world/worldMap";
import { applyFieldItem, type FieldItemError } from "@/domain/item/fieldItems";
import { countOf, removeItems } from "@/domain/item/inventory";
import { craft, craftError, type CraftError } from "@/domain/profession/crafting";
import { gather, isSpotReady, spotKey, type GatherError } from "@/domain/profession/gathering";
import { NO_PROFESSION_XP, SELF_TAUGHT_CAPS } from "@/domain/profession/profession";
import { buy, mostAffordable, shopFront, type BuyError, type ShopFront } from "@/domain/item/shop";
import { err, ok } from "@/domain/shared/result";
import type { Clock } from "../ports/Clock";
import type { IdGenerator } from "../ports/IdGenerator";
import type { SaveLoadError, SaveWriteError } from "../ports/SaveRepository";
import type { GameSaves, SaveReceipt } from "../save/gameSaves";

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
  readonly world: World;
  readonly rng: Rng;
  readonly ids: IdGenerator;
  readonly clock: Clock;
  readonly saves: GameSaves;
  readonly rules: GameRules;
}

/** Why a set battle could not start. */
export type SetBattleError = "notWaiting" | "teamWornOut";

/** Why an item could not be played. */
/** One line of a camp's board, as it stands for the player today. */
export interface BoardLine {
  readonly task: DailyTask;
  readonly status: DailyTaskStatus;
  readonly progress: number;
  /** Money paid when the task is handed in. */
  readonly reward: number;
}

export type PerformError = "notOwned" | "notAnInstrument";

/** A gathering spot on the current map, as placed on it. */
export type MapSpot = Pick<MapGatherSpot, "id" | "nodeId">;

/** What a gather or a craft brought in, and what it taught. */
export interface WorkReport {
  readonly items: Readonly<Record<string, number>>;
  readonly xp: number;
  readonly levelBefore: number;
  readonly levelAfter: number;
  /** The profession has reached a cap that only a master can lift. */
  readonly needsMaster: boolean;
  /** Whether it counted towards a quest. */
  readonly questAdvanced: boolean;
  /** The creature a dig turned up kept in stone, and whether it is a new find. */
  readonly fossil: { readonly speciesId: string; readonly isNew: boolean } | null;
}

export interface NewGame {
  readonly playerName: string;
  readonly starterSpeciesId: string;
}

/** The running game: owns the player's progress and exposes every gameplay use case to the UI. */
export class GameSession {
  /** Kept outside the immutable save data because it changes every frame. */
  private playtime: number;
  /** The named place the player stands in, which the overworld says again on every arrival. */
  private area: string | null = null;

  private constructor(
    private readonly deps: GameSessionDependencies,
    private current: SaveData,
  ) {
    this.playtime = current.playtimeMs;
  }

  /** Resumes the stored game, or `null` when nothing has been saved yet. */
  static async load(
    deps: GameSessionDependencies,
  ): Promise<Result<GameSession | null, SaveLoadError>> {
    const loaded = await deps.saves.load();
    if (!loaded.ok) return loaded;
    return ok(loaded.value === null ? null : new GameSession(deps, loaded.value));
  }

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
      continents: visitedAfter(deps.world, [], rules.startLocation.mapId),
      party: [starter],
      storage: [],
      dex: { seen: [starterSpeciesId], caught: [starterSpeciesId], fossils: {} },
      inventory: rules.startingInventory,
      money: rules.startingMoney,
      badges: [],
      flags: {},
      quests: {},
      professions: NO_PROFESSION_XP,
      professionCaps: SELF_TAUGHT_CAPS,
      gathered: {},
      linkedRest: null,
      daily: NO_DAILY_TASKS,
    });
  }

  static resume(deps: GameSessionDependencies, data: SaveData): GameSession {
    return new GameSession(deps, data);
  }

  get data(): SaveData {
    return this.current;
  }

  get playtimeMs(): number {
    return Math.floor(this.playtime);
  }

  addPlaytime(ms: number): void {
    if (Number.isFinite(ms) && ms > 0) this.playtime += ms;
  }

  /** Writes the current progress; on failure the session is unchanged and can try again. */
  async save(): Promise<Result<SaveReceipt, SaveWriteError>> {
    const snapshot: SaveData = {
      ...this.current,
      playtimeMs: this.playtimeMs,
      savedAt: this.deps.clock.now(),
    };
    const written = await this.deps.saves.save(snapshot);
    if (!written.ok) return err(written.error);
    this.current = snapshot;
    return written;
  }

  swapPartyMembers(a: number, b: number): void {
    this.current = swapPartyMembers(this.current, a, b);
  }

  storeMember(partyIndex: number): Result<void, StorageError> {
    return this.applyStorage(storeMember(this.current, partyIndex));
  }

  takeFromStorage(storageIndex: number): Result<void, StorageError> {
    return this.applyStorage(takeFromStorage(this.current, storageIndex));
  }

  swapWithStorage(partyIndex: number, storageIndex: number): Result<void, StorageError> {
    return this.applyStorage(swapWithStorage(this.current, partyIndex, storageIndex));
  }

  private applyStorage(moved: Result<SaveData, StorageError>): Result<void, StorageError> {
    if (!moved.ok) return moved;
    this.current = moved.value;
    return ok(undefined);
  }

  /** Uses a bag item on a party member outside of battle. Returns the amount restored. */
  useItem(itemId: string, partyIndex: number): Result<number, FieldItemError> {
    const used = applyFieldItem(this.current, itemId, partyIndex, this.deps.catalog);
    if (!used.ok) return used;
    this.current = used.value.data;
    return ok(used.value.amount);
  }

  moveTo(location: PlayerLocation): void {
    const continents =
      location.mapId === this.current.player.mapId
        ? this.current.continents
        : visitedAfter(this.deps.world, this.current.continents, location.mapId);
    this.current = {
      ...this.current,
      player: { ...this.current.player, ...location },
      continents,
    };
  }

  /**
   * Rolls for a wild creature after a step in encounter terrain, in the named area of the map the
   * step ended in, if any. Returns the battle to fight, if any.
   */
  encounter(encounterTableId: string, area: string | null): BattleState | null {
    const { catalog, rng, ids } = this.deps;
    if (!this.current.party.some((creature) => !isFainted(creature))) return null;
    const table = catalog.encounterTable(encounterTableId);
    if (table === undefined) throw new Error(`Unknown encounter table: ${encounterTableId}`);

    const rolled = rollEncounter(table, area, rng);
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

  /** The set battles whose creatures wait for the player right now. */
  /** The placements of a map's characters that the story has them standing at now. */
  presentCharacters(characters: readonly MapCharacter[]): readonly MapCharacter[] {
    return charactersPresent(characters, this.current.quests);
  }

  waitingSetBattles(): ReadonlySet<string> {
    const { quests, flags } = this.current;
    return new Set(
      this.deps.catalog.allSetBattles
        .filter((setBattle) => isSetBattleWaiting(setBattle, quests, flags))
        .map((setBattle) => setBattle.id),
    );
  }

  startSetBattle(setBattleId: string): Result<BattleState, SetBattleError> {
    const { catalog, ids } = this.deps;
    const setBattle = catalog.allSetBattles.find((candidate) => candidate.id === setBattleId);
    if (setBattle === undefined) throw new Error(`Unknown set battle: ${setBattleId}`);
    if (!isSetBattleWaiting(setBattle, this.current.quests, this.current.flags)) {
      return err("notWaiting");
    }
    if (!this.current.party.some((creature) => !isFainted(creature))) return err("teamWornOut");
    const creature = createCreature({
      uid: ids.next(),
      species: catalog.species(setBattle.speciesId),
      level: setBattle.level,
      originalTrainerId: WILD_TRAINER_ID,
    });
    this.current = markSeen(this.current, creature.speciesId);
    return ok(
      startSetBattle(
        {
          trainerId: this.current.player.trainerId,
          party: this.current.party,
          inventory: this.current.inventory,
          wild: creature,
        },
        setBattle.id,
      ),
    );
  }

  playTurn(battle: BattleState, action: BattleAction): Result<TurnResult, BattleActionError> {
    return resolveTurn(battle, action, { catalog: this.deps.catalog, rng: this.deps.rng });
  }

  /** Applies the battle's outcome; beating or taming a creature counts towards quests. */
  finishBattle(battle: BattleState): BattleConclusion {
    const { mapId } = this.current.player;
    const conclusion = concludeBattle(
      this.current,
      battle,
      this.deps.catalog,
      this.deps.rules.home,
    );
    this.current = conclusion.data;
    const kind: "defeat" | "catch" | null =
      conclusion.outcome === "won" ? "defeat" : conclusion.outcome === "caught" ? "catch" : null;
    if (kind === null) return conclusion;
    this.recordQuestEvent({ kind, speciesId: battle.wild.speciesId, mapId });
    const { setBattleId } = battle;
    if (setBattleId !== null) {
      const outcome: SetBattleOutcome = kind === "defeat" ? "won" : "caught";
      const flags = recordSetBattleOutcome(this.current.flags, setBattleId, outcome);
      this.current = { ...this.current, flags };
      this.recordQuestEvent({ kind: "setBattle", setBattleId });
    }
    return conclusion;
  }

  /** Notes the named place the player stands in, or `null` out in the open, without visiting it. */
  standIn(area: string | null): void {
    this.area = area;
  }

  /** The named place the player stands in, or `null` out in the open. */
  get standingIn(): string | null {
    return this.area;
  }

  /**
   * A tune played to its end on an instrument from the bag counts towards quests where the player
   * stands; returns whether any quest moved on.
   */
  perform(itemId: string): Result<boolean, PerformError> {
    if (countOf(this.current.inventory, itemId) <= 0) return err("notOwned");
    const { effect } = this.deps.catalog.item(itemId);
    if (effect.kind !== "instrument") return err("notAnInstrument");
    const before = this.current.quests;
    this.recordQuestEvent({
      kind: "perform",
      tuneId: effect.tuneId,
      mapId: this.current.player.mapId,
      area: this.area,
    });
    return ok(this.current.quests !== before);
  }

  /** Walking into a named place counts towards quests; returns whether any quest moved on. */
  enterArea(area: string): boolean {
    this.area = area;
    const before = this.current.quests;
    this.recordQuestEvent({ kind: "visit", mapId: this.current.player.mapId, area });
    return this.current.quests !== before;
  }

  /** Quests accepted and not yet handed in, in story order. */
  openQuests(): readonly Quest[] {
    return openQuests(this.current.quests, this.deps.catalog.allQuests);
  }

  /** What a character has to say about quests right now. */
  questTalk(characterId: string): QuestTalk {
    return questTalk(
      this.current.quests,
      this.deps.catalog.allQuests,
      characterId,
      this.questHoldings(),
    );
  }

  /** What the player carries for quests that ask to bring items or creatures along. */
  questHoldings(): QuestHoldings {
    return {
      inventory: this.current.inventory,
      teamSpecies: this.current.party.map((creature) => creature.speciesId),
    };
  }

  /** How the player overcame the set battle a quest asked for, which can change how it ends. */
  questOutcome(questId: string): SetBattleOutcome | null {
    return questSetBattleOutcome(this.deps.catalog.quest(questId), this.current.flags);
  }

  acceptQuest(questId: string): void {
    const quest = this.deps.catalog.quest(questId);
    this.current = { ...this.current, quests: acceptQuest(this.current.quests, quest) };
  }

  /** Hands in a finished quest, gives up the items it asked for, and pays out its reward. */
  completeQuest(questId: string): GrantedReward {
    const quest = this.deps.catalog.quest(questId);
    const quests = completeQuest(this.current.quests, quest, this.questHoldings());
    const inventory = questDeliveries(quest).reduce(
      (bag, { itemId, count }) => removeItems(bag, itemId, count),
      this.current.inventory,
    );
    const completed = { ...this.current, quests, inventory };
    const granted = grantReward(completed, quest.reward, quest.level, this.deps.catalog);
    this.current = granted.data;
    return granted;
  }

  /** Replaces a party member's move, for moves offered outside of battle. */
  teachMove(partyIndex: number, slot: number, moveId: string): void {
    const creature = this.current.party[partyIndex];
    if (creature === undefined) throw new RangeError(`No team member at ${partyIndex}`);
    const taught = replaceMove(creature, slot, moveId);
    this.current = {
      ...this.current,
      party: this.current.party.map((member, i) => (i === partyIndex ? taught : member)),
    };
  }

  /** Moves a party member once learned, or could have, and no longer knows. */
  forgottenMoves(partyIndex: number): readonly string[] {
    const creature = this.partyMember(partyIndex);
    return forgottenMoves(creature, this.deps.catalog.species(creature.speciesId));
  }

  /** Has a party member take up a forgotten move, in a free slot (`null`) or in place of another. */
  recallMove(partyIndex: number, moveId: string, slot: number | null): void {
    const creature = this.partyMember(partyIndex);
    const recalled = recallMove(
      creature,
      this.deps.catalog.species(creature.speciesId),
      moveId,
      slot,
    );
    this.current = {
      ...this.current,
      party: this.current.party.map((member, i) => (i === partyIndex ? recalled : member)),
    };
  }

  private partyMember(partyIndex: number): Creature {
    const creature = this.current.party[partyIndex];
    if (creature === undefined) throw new RangeError(`No team member at ${partyIndex}`);
    return creature;
  }

  /** The shop a character keeps, if any. */
  shopOf(characterId: string): ShopFront | undefined {
    const shop = this.deps.catalog.shop(characterId);
    return shop === undefined ? undefined : shopFront(shop, this.current.quests);
  }

  /** How many of an item the player could buy right now. */
  mostAffordable(itemId: string): number {
    return mostAffordable(this.current, this.deps.catalog.item(itemId));
  }

  /** Buys from a character's shop; what it cost leaves the purse. */
  buy(characterId: string, itemId: string, count: number): Result<number, BuyError> {
    const shop = this.deps.catalog.shop(characterId);
    if (shop === undefined) return err("notInStock");
    const bought = buy(this.current, shop, this.deps.catalog.item(itemId), count);
    if (!bought.ok) return bought;
    this.current = bought.value.data;
    return ok(bought.value.cost);
  }

  /** Whether a spot on the current map has something to gather right now. */
  isSpotReady(spot: MapSpot): boolean {
    const key = spotKey(this.current.player.mapId, spot.id);
    return isSpotReady(
      this.current.gathered,
      key,
      this.deps.catalog.gatherNode(spot.nodeId),
      this.playtimeMs,
    );
  }

  /** Gathers from a spot on the current map; what it brings in counts towards quests. */
  gather(spot: MapSpot): Result<WorkReport, GatherError> {
    const key = spotKey(this.current.player.mapId, spot.id);
    const node = this.deps.catalog.gatherNode(spot.nodeId);
    const gathered = gather(this.current, key, node, this.playtimeMs, this.deps.rng);
    if (!gathered.ok) return gathered;
    const { data, items, xp, levelBefore, levelAfter, needsMaster, fossil } = gathered.value;
    this.current = data;
    const before = this.current.quests;
    for (const [itemId, amount] of Object.entries(items)) {
      this.recordQuestEvent({ kind: "gather", itemId, amount });
    }
    if (fossil !== null) this.recordQuestEvent({ kind: "dig", speciesId: fossil.speciesId });
    return ok({
      items,
      xp,
      levelBefore,
      levelAfter,
      needsMaster,
      questAdvanced: this.current.quests !== before,
      fossil,
    });
  }

  /** The finds the stone-reader has yet to read, which count as read from now on. */
  readFossils(): readonly string[] {
    const unread = unreadFossils(this.current.dex);
    this.current = { ...this.current, dex: markFossilsRead(this.current.dex) };
    return unread;
  }

  /** Why a recipe cannot be made right now, or `null` when it can. */
  craftError(recipeId: string): CraftError | null {
    return craftError(this.current, this.deps.catalog.recipe(recipeId));
  }

  /** Makes a recipe once; what it makes counts towards quests. */
  craft(recipeId: string): Result<WorkReport, CraftError> {
    const recipe = this.deps.catalog.recipe(recipeId);
    const crafted = craft(this.current, recipe);
    if (!crafted.ok) return crafted;
    const { data, xp, levelBefore, levelAfter, needsMaster } = crafted.value;
    this.current = data;
    const before = this.current.quests;
    const { itemId, count } = recipe.output;
    this.recordQuestEvent({ kind: "craft", itemId, amount: count });
    return ok({
      items: { [itemId]: count },
      xp,
      levelBefore,
      levelAfter,
      needsMaster,
      questAdvanced: this.current.quests !== before,
      fossil: null,
    });
  }

  private recordQuestEvent(event: QuestEvent): void {
    const quests = recordQuestEvent(this.current.quests, this.deps.catalog.allQuests, event);
    const daily = recordDailyEvent(this.current.daily, this.today(), event);
    if (quests !== this.current.quests || daily !== this.current.daily) {
      this.current = { ...this.current, quests, daily };
    }
  }

  private today(): number {
    return dayOf(this.deps.clock.now());
  }

  /** What the board of a camp asks for today, and how far the player has got with each task. */
  dailyBoard(mapId: string, encounterTableId: string): readonly BoardLine[] {
    const table = this.deps.catalog.encounterTable(encounterTableId);
    if (table === undefined) throw new Error(`Unknown encounter table: ${encounterTableId}`);
    const day = this.today();
    const { taken } = logFor(this.current.daily, day);
    return boardTasks(mapId, table, day).map((offered, index) => {
      const key = taskKey(mapId, index);
      const task = taken[key]?.task ?? offered;
      return {
        task,
        status: taskStatus(this.current.daily, day, key),
        progress: taken[key]?.progress ?? 0,
        reward: taskReward(task),
      };
    });
  }

  /** Takes on a line of a camp's board; only what is beaten or tamed from then on counts. */
  takeDailyTask(mapId: string, encounterTableId: string, index: number): void {
    const line = this.dailyBoard(mapId, encounterTableId)[index];
    if (line === undefined) throw new RangeError(`No task ${index} on the board of ${mapId}`);
    const daily = takeTask(this.current.daily, this.today(), taskKey(mapId, index), line.task);
    this.current = { ...this.current, daily };
  }

  /** Hands in a finished task; returns the money that fitted in the purse. */
  claimDailyTask(mapId: string, index: number): number {
    const claimed = claimTask(
      this.current.daily,
      this.today(),
      taskKey(mapId, index),
      this.current.money,
    );
    this.current = {
      ...this.current,
      daily: claimed.log,
      money: this.current.money + claimed.paid,
    };
    return claimed.paid;
  }

  restParty(): void {
    this.current = restParty(this.current, this.deps.catalog);
  }

  /** Links the player to the shelter they are resting at, to wake there after losing a battle. */
  linkTo(shelter: PlayerLocation): void {
    this.current = linkTo(this.current, shelter);
  }

  isLinkedTo(shelter: PlayerLocation): boolean {
    return isLinkedTo(this.current, shelter);
  }
}

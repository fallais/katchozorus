import type { GameSession } from "@/application/game/GameSession";
import type { BattleState } from "@/domain/battle/battle";
import { statsOf, type Creature } from "@/domain/creature/creature";
import { countOf, roomFor } from "@/domain/item/inventory";
import { isSpotReady, spotKey } from "@/domain/profession/gathering";
import { professionLevel, type ProfessionId } from "@/domain/profession/profession";
import type { Rng } from "@/domain/shared/random";
import { DIRECTIONS, opposite, type Direction } from "@/domain/world/direction";
import { facedGatherSpot, neighbor } from "@/domain/world/movement";
import { areaAt, terrainAt, type MapGatherSpot, type WorldMap } from "@/domain/world/worldMap";
import { FIGHTER, leadWith, type BattlePolicy } from "../battlePolicy";
import { fight, type FightResult, type MoveOffer } from "../fight";
import { battleMs, dialogueMs, type TimeModel } from "../timeModel";
import { REST_BELOW } from "../wildBattles";
import type { EvalWorld } from "../world";
import { approachesTo, type Approach, type Navigator, type Place } from "./navigation";

/** Raised when the bot cannot do what the game asks of it; the run carries on with other quests. */
export class Stuck extends Error {}

export const ACTIVITIES = [
  "walking",
  "battles",
  "dialogue",
  "work",
  "resting",
  "shopping",
  "waiting",
] as const;
export type Activity = (typeof ACTIVITIES)[number];

/** Durations of the moments the time model has no finer measure for. */
const REST_MS = 6_000;
const WORK_MS = 4_000;
const SHOPPING_MS = 15_000;
const TAMING: BattlePolicy = { healBelow: FIGHTER.healBelow, tameBelow: 1 / 4 };
/** Gives up on a walk that keeps being cut short by lost battles. */
const MAX_WALK_ATTEMPTS = 20;
const FAINTED_REST_BELOW = 2 * REST_BELOW;

/** Which wild creatures to tame rather than beat. */
export type TameWanted = (speciesId: string) => boolean;

export interface BotContext {
  readonly world: EvalWorld;
  readonly navigator: Navigator;
  readonly session: GameSession;
  readonly rng: Rng;
  readonly time: TimeModel;
  readonly shopKeepers: readonly string[];
}

/** One player going through the game: walks the maps, fights, rests, shops, gathers and crafts. */
export class Bot {
  readonly spent: Record<Activity, number> = {
    walking: 0,
    battles: 0,
    dialogue: 0,
    work: 0,
    resting: 0,
    shopping: 0,
    waiting: 0,
  };
  steps = 0;
  wildBattles = 0;
  losses = 0;
  /** Lures made because none could be bought. */
  madeLures = 0;
  /** Experience earned by the whole party, by where it came from. */
  readonly xp = { battles: 0, quests: 0 };
  private area: string | undefined;
  private readonly restSpots: readonly Approach[];

  constructor(private readonly context: BotContext) {
    this.restSpots = [...context.world.maps.values()].flatMap((map) =>
      map.interactions
        .filter((interaction) => interaction.effect === "rest")
        .flatMap((interaction) => approachesTo(map.id, interaction)),
    );
    this.arrive();
  }

  get session(): GameSession {
    return this.context.session;
  }

  get place(): Place {
    const { mapId, x, y } = this.session.data.player;
    return { mapId, x, y };
  }

  get leadLevel(): number {
    return this.session.data.party[0]?.level ?? 0;
  }

  get totalMs(): number {
    return ACTIVITIES.reduce((sum, activity) => sum + this.spent[activity], 0);
  }

  spend(activity: Activity, ms: number): void {
    this.spent[activity] += ms;
    this.session.addPlaytime(ms);
  }

  say(messages: readonly string[]): void {
    this.spend("dialogue", dialogueMs(this.context.time, messages));
  }

  private map(mapId: string): WorldMap {
    const map = this.context.world.maps.get(mapId);
    if (map === undefined) throw new Error(`Unknown map: ${mapId}`);
    return map;
  }

  /** Characters and waiting creatures in the way, as the story stands now. */
  private obstacles(): Place[] {
    const waiting = this.session.waitingSetBattles();
    const obstacles: Place[] = [];
    for (const map of this.context.world.maps.values()) {
      for (const character of this.session.presentCharacters(map.characters)) {
        obstacles.push({ mapId: map.id, x: character.x, y: character.y });
      }
      for (const setBattle of map.setBattles) {
        if (!waiting.has(setBattle.id)) continue;
        for (let dx = 0; dx < setBattle.width; dx += 1) {
          for (let dy = 0; dy < setBattle.height; dy += 1) {
            obstacles.push({ mapId: map.id, x: setBattle.x + dx, y: setBattle.y + dy });
          }
        }
      }
    }
    return obstacles;
  }

  /** Where to stand to talk to a character, wherever the story has them now. */
  characterApproaches(characterId: string): readonly Approach[] {
    return [...this.context.world.maps.values()].flatMap((map) =>
      this.session
        .presentCharacters(map.characters)
        .filter((character) => character.id === characterId)
        .flatMap((character) => approachesTo(map.id, character)),
    );
  }

  talkTo(characterId: string, messages: readonly string[]): void {
    const approaches = this.characterApproaches(characterId);
    if (approaches.length === 0) throw new Stuck(`${characterId} is nowhere to be found`);
    this.goTo(approaches, `talk to ${characterId}`);
    this.say(messages);
  }

  /** Walks until standing on one of the approaches, facing its way. */
  goTo(
    approaches: readonly Approach[],
    purpose: string,
    options: { readonly tame?: TameWanted; readonly resting?: boolean } = {},
  ): void {
    for (let attempt = 0; attempt < MAX_WALK_ATTEMPTS; attempt += 1) {
      if (options.resting !== true) this.restIfWorn();
      const walk = this.context.navigator.walkTo(this.place, approaches, this.obstacles());
      if (walk === null) throw new Stuck(`Cannot find a way to ${purpose}`);
      let arrived = true;
      for (const direction of walk.directions) {
        if (!this.step(direction, options.tame ?? null, options.resting === true)) {
          arrived = false;
          break;
        }
      }
      if (arrived) {
        this.session.moveTo({ ...this.place, facing: walk.facing });
        return;
      }
    }
    throw new Stuck(`Kept losing battles on the way to ${purpose}`);
  }

  /**
   * Takes one step as the overworld does: warps carry the player on, named areas count as visited
   * and encounter terrain may start a battle. Returns `false` when the walk should be planned again.
   */
  step(direction: Direction, tame: TameWanted | null, resting: boolean): boolean {
    const from = this.place;
    const target = { mapId: from.mapId, ...neighbor(from, direction) };
    this.session.moveTo({ ...target, facing: direction });
    this.steps += 1;
    this.spend("walking", this.context.time.stepMs);

    const map = this.map(target.mapId);
    const area = areaAt(map, target.x, target.y)?.name;
    if (area !== this.area) {
      this.area = area;
      this.session.standIn(area ?? null);
      if (area !== undefined) this.session.enterArea(area);
    }
    const landing = this.context.navigator.landing(target);
    if (landing !== target) {
      this.session.moveTo({ ...landing, facing: direction });
      this.arrive();
      return true;
    }
    if (terrainAt(map, target.x, target.y) !== "encounter" || map.encounterTableId === null) {
      return true;
    }
    const battle = this.session.encounter(map.encounterTableId, this.area ?? null);
    if (battle === null) return true;
    const result = this.fightWild(battle, tame);
    if (result.outcome === "lost") return false;
    return resting || !this.isWorn();
  }

  /** Arriving on a map, the area underfoot is noted without counting as walking into it. */
  private arrive(): void {
    const { mapId, x, y } = this.place;
    this.area = areaAt(this.map(mapId), x, y)?.name;
    this.session.standIn(this.area ?? null);
  }

  private fightWild(battle: BattleState, tame: TameWanted | null): FightResult {
    const wanted = tame?.(battle.wild.speciesId) === true && this.lures() > 0;
    this.wildBattles += 1;
    return this.settle(battle, wanted ? TAMING : FIGHTER);
  }

  /** Fights a battle the session has started, applies it, and learns what it offered. */
  settle(battle: BattleState, policy: BattlePolicy): FightResult {
    const { catalog } = this.context.world;
    const result = fight(battle, catalog, this.context.rng, policy);
    this.session.finishBattle(result.state);
    this.spend("battles", battleMs(this.context.time, result.turns));
    this.xp.battles += result.xp;
    if (result.outcome === "lost") {
      this.losses += 1;
      this.arrive();
    }
    this.learn(result.offers);
    this.putStrongestFirst();
    return result;
  }

  /** Swaps the weakest known move for an offered one whenever it hits harder. */
  learn(offers: readonly MoveOffer[]): void {
    const { catalog } = this.context.world;
    for (const { partyIndex, moveId } of offers) {
      const creature = this.session.data.party[partyIndex];
      if (creature === undefined || creature.moves.includes(moveId)) continue;
      const powers = creature.moves.map((id) => catalog.move(id).power);
      const weakest = Math.min(...powers);
      if (catalog.move(moveId).power > weakest) {
        this.session.teachMove(partyIndex, powers.indexOf(weakest), moveId);
      }
    }
  }

  /**
   * Keeps the highest-level creature still standing in front, as players tend to. A lead that keeps
   * fainting would otherwise send the bot back to rest after every battle.
   */
  private putStrongestFirst(): void {
    const { party } = this.session.data;
    let best = -1;
    party.forEach((creature, index) => {
      if (creature.hp <= 0) return;
      if (best < 0 || creature.level > (party[best]?.level ?? 0)) best = index;
    });
    if (best > 0) this.session.swapPartyMembers(0, best);
  }

  /** Sends out first whoever is best placed against a known opponent. */
  leadAgainst(opponent: Creature): void {
    const { catalog } = this.context.world;
    const { party } = this.session.data;
    const lead = leadWith(party, opponent, catalog)[0];
    const index = party.findIndex((creature) => creature.uid === lead?.uid);
    if (index > 0) this.session.swapPartyMembers(0, index);
  }

  private hpShare(): number {
    const { catalog } = this.context.world;
    let hp = 0;
    let max = 0;
    for (const creature of this.session.data.party) {
      hp += creature.hp;
      max += statsOf(creature, catalog.species(creature.speciesId)).hp;
    }
    return max === 0 ? 0 : hp / max;
  }

  /**
   * Worn out when the team as a whole is, or the creature that leads it, or when one has fainted and
   * the rest are no longer fresh. A team still mostly fresh walks on round one that faints every time.
   */
  private isWorn(): boolean {
    const { party } = this.session.data;
    const lead = party[0];
    if (lead === undefined) return true;
    const leadMax = statsOf(lead, this.context.world.catalog.species(lead.speciesId)).hp;
    const share = this.hpShare();
    const fainted = party.some((creature) => creature.hp <= 0);
    return (
      share < REST_BELOW ||
      lead.hp < leadMax * REST_BELOW ||
      (fainted && share < FAINTED_REST_BELOW)
    );
  }

  private restIfWorn(): void {
    if (this.isWorn()) this.rest();
  }

  /** Goes to the nearest rest spot and lets the team recover, unless it is already fresh. */
  rest(): void {
    if (this.hpShare() >= 1) return;
    this.goTo(this.restSpots, "rest", { resting: true });
    this.session.restParty();
    this.spend("resting", REST_MS);
  }

  /** Goes to the nearest shelter, where storage is offered after resting, and trades a team member for a stored creature. */
  /** Takes creatures by uid, since battles on the way to the shelter can reorder the team. */
  swapAtShelter(partyUid: string, storageUid: string): void {
    this.goTo(this.restSpots, "swap at a shelter", { resting: true });
    this.session.restParty();
    this.spend("resting", REST_MS);
    const { party, storage } = this.session.data;
    const partyIndex = party.findIndex((creature) => creature.uid === partyUid);
    const storageIndex = storage.findIndex((creature) => creature.uid === storageUid);
    if (partyIndex < 0 || storageIndex < 0) throw new Stuck("A creature to swap went missing");
    const swapped = this.session.swapWithStorage(partyIndex, storageIndex);
    if (!swapped.ok) throw new Stuck(`Could not swap with storage: ${swapped.error}`);
  }

  lures(): number {
    const { catalog } = this.context.world;
    const { inventory } = this.session.data;
    return Object.entries(inventory)
      .filter(([itemId]) => catalog.item(itemId).effect.kind === "lure")
      .reduce((sum, [, count]) => sum + count, 0);
  }

  /** Buys from a trader within reach who sells the item; returns how many it could afford. */
  buy(itemId: string, wanted: number): number {
    const count = Math.min(wanted, this.session.mostAffordable(itemId));
    if (count < 1) return 0;
    const keeper = this.context.shopKeepers.find(
      (id) =>
        this.session.shopOf(id)?.wares.includes(itemId) === true &&
        this.canReach(this.characterApproaches(id)),
    );
    if (keeper === undefined) return 0;
    this.goTo(this.characterApproaches(keeper), `buy ${itemId}`);
    const bought = this.session.buy(keeper, itemId, count);
    if (!bought.ok) throw new Error(`Buying ${itemId} failed: ${bought.error}`);
    this.spend("shopping", SHOPPING_MS);
    return count;
  }

  /** Whether the story so far leaves a way there: traders beyond a closed path sell nothing yet. */
  private canReach(approaches: readonly Approach[]): boolean {
    return this.context.navigator.walkTo(this.place, approaches, this.obstacles()) !== null;
  }

  /** Every item the traders sell right now. */
  waresOnSale(): readonly string[] {
    return this.context.shopKeepers.flatMap((id) => this.session.shopOf(id)?.wares ?? []);
  }

  /** Walks back and forth in the grass of a map, or of one of its habitats, until `done`. */
  hunt(
    ground: { readonly mapId: string; readonly area: string | null },
    tame: TameWanted | null,
    done: () => boolean,
    maxSteps: number,
    restock: () => void,
  ): void {
    const map = this.map(ground.mapId);
    const habitats = new Set(Object.keys(this.context.world.tableOf(map.id)?.habitats ?? {}));
    const inGround = (x: number, y: number): boolean => {
      if (terrainAt(map, x, y) !== "encounter") return false;
      const area = areaAt(map, x, y)?.name;
      return ground.area === null
        ? area === undefined || !habitats.has(area)
        : area === ground.area;
    };
    const grass: Approach[] = [];
    for (let y = 0; y < map.height; y += 1) {
      for (let x = 0; x < map.width; x += 1) {
        const paired = DIRECTIONS.some((direction) => {
          const next = neighbor({ x, y }, direction);
          return inGround(next.x, next.y);
        });
        if (inGround(x, y) && paired) grass.push({ mapId: map.id, x, y, facing: "down" });
      }
    }
    if (grass.length === 0) throw new Stuck(`No grass to hunt in on ${map.id}`);

    const free = (x: number, y: number): boolean =>
      inGround(x, y) &&
      !this.obstacles().some((place) => place.mapId === map.id && place.x === x && place.y === y);
    const startSteps = this.steps;
    const options = tame === null ? {} : { tame };
    while (!done()) {
      if (tame !== null) restock();
      if (this.steps - startSteps > maxSteps) {
        throw new Stuck(`Hunted ${maxSteps} steps on ${map.id} without finishing`);
      }
      this.goTo(grass, `hunt on ${map.id}`, options);
      const here = this.place;
      const direction = DIRECTIONS.find((candidate) => {
        const next = neighbor(here, candidate);
        return free(next.x, next.y);
      });
      if (direction === undefined) throw new Stuck(`A lone patch of grass on ${map.id}`);
      for (let pace = 0; pace < 50 && !done(); pace += 1) {
        const onward = this.step(direction, tame, false);
        if (!onward) break;
        if (!this.step(opposite(direction), tame, false)) break;
      }
    }
  }

  /** Gathers once from the nearest ready spot of these kinds, waiting for one to regrow if needed. */
  gatherFrom(nodeIds: ReadonlySet<string>): void {
    const { world } = this.context;
    const spots: { readonly mapId: string; readonly spot: MapGatherSpot }[] = [];
    for (const map of world.maps.values()) {
      for (const spot of map.gatherSpots)
        if (nodeIds.has(spot.nodeId)) spots.push({ mapId: map.id, spot });
    }
    if (spots.length === 0) throw new Stuck(`Nowhere to gather ${[...nodeIds].join(", ")}`);
    const readyIn = ({ mapId, spot }: (typeof spots)[number]): number => {
      const node = world.catalog.gatherNode(spot.nodeId);
      const key = spotKey(mapId, spot.id);
      const { gathered } = this.session.data;
      const now = this.session.playtimeMs;
      if (isSpotReady(gathered, key, node, now)) return 0;
      return (gathered[key] ?? now) + node.regrowMs - now;
    };
    const wait = Math.min(...spots.map(readyIn));
    if (wait > 0) this.spend("waiting", wait);
    const ready = spots.filter((entry) => readyIn(entry) <= 0);
    this.goTo(
      ready.flatMap(({ mapId, spot }) => approachesTo(mapId, spot)),
      "gather",
    );
    const { player } = this.session.data;
    const spot = facedGatherSpot(this.map(player.mapId), player, player.facing);
    if (spot === undefined) throw new Error("Arrived at a gathering spot that is not there");
    const gathered = this.session.gather(spot);
    if (!gathered.ok) throw new Stuck(`Could not gather from ${spot.nodeId}: ${gathered.error}`);
    this.spend("work", WORK_MS);
  }

  professionLevel(profession: ProfessionId): number {
    return professionLevel(this.session.data.professions[profession]);
  }

  /**
   * Practises a profession until it reaches a level: crafting with what the bag holds when it can,
   * which also makes room, and otherwise gathering from the richest spots it can already work.
   */
  trainProfession(profession: ProfessionId, level: number): void {
    const cap = this.session.data.professionCaps[profession];
    if (cap < level) throw new Stuck(`Needs a master to take ${profession} to ${level}`);
    const { catalog } = this.context.world;
    const recipes = catalog.allRecipes.filter((recipe) => recipe.profession === profession);
    const nodes = [...this.context.world.maps.values()]
      .flatMap((map) => map.gatherSpots.map((spot) => catalog.gatherNode(spot.nodeId)))
      .filter((node) => node.profession === profession);
    while (this.professionLevel(profession) < level) {
      const craftable = recipes.filter((recipe) => this.session.craftError(recipe.id) === null);
      const richest = craftable.sort((a, b) => b.level - a.level)[0];
      if (richest !== undefined) {
        this.craft(richest.id);
        continue;
      }
      const skill = this.professionLevel(profession);
      const workable = nodes.filter(
        (node) =>
          node.level <= skill && roomFor(this.session.data.inventory, node.yield.itemId) > 0,
      );
      const best = Math.max(...workable.map((node) => node.level));
      if (!Number.isFinite(best)) throw new Stuck(`Bag too full to practise ${profession}`);
      this.gatherFrom(
        new Set(workable.filter((node) => node.level === best).map((node) => node.id)),
      );
    }
  }

  craft(recipeId: string): void {
    const crafted = this.session.craft(recipeId);
    if (!crafted.ok) throw new Stuck(`Could not craft ${recipeId}: ${crafted.error}`);
    this.spend("work", WORK_MS);
  }

  count(itemId: string): number {
    return countOf(this.session.data.inventory, itemId);
  }
}

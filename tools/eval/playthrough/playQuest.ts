import {
  objectiveProgress,
  questStatus,
  type Quest,
  type QuestObjective,
} from "@/domain/quest/quest";
import { MAX_PARTY_SIZE } from "@/domain/save/saveData";
import { levelRange } from "@/domain/world/encounter";
import { areaAt, type Area } from "@/domain/world/worldMap";
import { huntingGround, trainingGround } from "../story";
import { bestGroundFor, shareOf } from "../wildlife";
import { Stuck, type Bot } from "./bot";
import { craftOnce, digFor, obtain, obtainByGathering, stockLures } from "./supplies";
import type { Approach } from "./navigation";
import type { EvalWorld } from "../world";
import { FIGHTER } from "../battlePolicy";
import { makeCreature } from "../teams";

/** Steps a hunt may take before the bot gives up on it. */
const MAX_HUNT_STEPS = 20_000;
/** Losses to a set battle before the bot gives up on it. */
const MAX_SET_BATTLE_TRIES = 8;
/** Levels gained by training after losing a set battle. */
const LEVELS_PER_TRY = 2;
/** Rounds of work on one quest's objectives before the bot calls it stuck. */
const MAX_ROUNDS = 200;

export interface QuestScript {
  /** What the giver says to offer it and on acceptance. */
  readonly offer: (questId: string) => readonly string[];
  /** What the turn-in character says on completion. */
  readonly complete: (questId: string) => readonly string[];
  /** What is said before a set battle starts. */
  readonly challenge: (setBattleId: string) => readonly string[];
}

/** Plays a quest from accepting it to handing it in; throws `Stuck` if the bot cannot finish it. */
export function playQuest(bot: Bot, world: EvalWorld, quest: Quest, script: QuestScript): void {
  const { session } = bot;
  if (session.data.quests[quest.id] === undefined) {
    bot.talkTo(quest.giverId, script.offer(quest.id));
    session.acceptQuest(quest.id);
  }
  for (let round = 0; ; round += 1) {
    if (round >= MAX_ROUNDS) throw new Stuck(`Made no headway on ${quest.id}`);
    const holdings = session.questHoldings();
    if (questStatus(session.data.quests, quest, holdings) === "ready") break;
    const next = objectiveProgress(session.data.quests, quest, holdings).find(
      ({ objective, done }) => done < objective.count,
    );
    if (next === undefined) break;
    const done = () =>
      (objectiveProgress(session.data.quests, quest, session.questHoldings()).find(
        (progress) => progress.objective === next.objective,
      )?.done ?? 0) >= next.objective.count;
    work(bot, world, quest, next.objective, done, script);
  }
  bot.talkTo(quest.turnInId, script.complete(quest.id));
  const granted = session.completeQuest(quest.id);
  for (const growth of granted.growth) {
    bot.xp.quests += growth.after.xp - growth.before.xp;
    bot.learn(
      growth.events.flatMap((event) =>
        event.kind === "moveOffered"
          ? [{ partyIndex: growth.partyIndex, moveId: event.moveId }]
          : [],
      ),
    );
  }
}

function work(
  bot: Bot,
  world: EvalWorld,
  quest: Quest,
  objective: QuestObjective,
  done: () => boolean,
  script: QuestScript,
): void {
  switch (objective.kind) {
    case "visit":
      visit(bot, world, objective.mapId, objective.area);
      return;
    case "defeat":
    case "catch": {
      const ground = huntingGround(world, quest, objective);
      const wanted = objective.speciesId;
      const tame =
        objective.kind === "catch"
          ? (speciesId: string) => wanted === null || speciesId === wanted
          : null;
      bot.hunt(ground, tame, done, MAX_HUNT_STEPS, () => stockLures(bot, world));
      return;
    }
    case "setBattle":
      fightSetBattle(bot, world, objective.setBattleId, done, script);
      return;
    case "gather":
      obtainByGathering(bot, world, objective.itemId);
      return;
    case "craft":
      craftOnce(bot, world, objective.itemId);
      return;
    case "deliver":
      obtain(bot, world, objective.itemId);
      return;
    case "show":
      tameFor(bot, world, objective.speciesId);
      return;
    case "dig":
      digFor(bot, world, objective.speciesId);
      return;
  }
}

function visit(bot: Bot, world: EvalWorld, mapId: string, areaName: string): void {
  const map = world.maps.get(mapId);
  const area = map?.areas.find((candidate) => candidate.name === areaName);
  if (map === undefined || area === undefined) throw new Stuck(`No ${areaName} on ${mapId}`);
  const inside = (x: number, y: number) => areaAt(map, x, y) === area;
  const here = bot.place;
  if (here.mapId === mapId && inside(here.x, here.y)) {
    bot.goTo(
      edgeOf(mapId, area, (x, y) => !inside(x, y)),
      `step out of ${areaName}`,
    );
  }
  bot.goTo(edgeOf(mapId, area, inside), `visit ${areaName}`);
}

/** Tiles of an area, or just around it, to stand on. */
function edgeOf(mapId: string, area: Area, keep: (x: number, y: number) => boolean): Approach[] {
  const tiles: Approach[] = [];
  for (let y = area.y - 1; y <= area.y + area.height; y += 1) {
    for (let x = area.x - 1; x <= area.x + area.width; x += 1) {
      if (keep(x, y)) tiles.push({ mapId, x, y, facing: "down" });
    }
  }
  return tiles;
}

function fightSetBattle(
  bot: Bot,
  world: EvalWorld,
  setBattleId: string,
  done: () => boolean,
  script: QuestScript,
): void {
  const { catalog } = world;
  const setBattle = catalog.allSetBattles.find((candidate) => candidate.id === setBattleId);
  const mapId = world.setBattleMap(setBattleId);
  const placed = world.maps.get(mapId ?? "")?.setBattles.find((spot) => spot.id === setBattleId);
  if (setBattle === undefined || mapId === undefined || placed === undefined) {
    throw new Stuck(`Set battle ${setBattleId} is not on any map`);
  }
  const opponent = makeCreature(setBattle.speciesId, setBattle.level, catalog, "preview");
  for (let attempt = 0; attempt < MAX_SET_BATTLE_TRIES && !done(); attempt += 1) {
    bot.rest();
    bot.leadAgainst(opponent);
    bot.goTo(approachesAround(mapId, placed), `face ${setBattleId}`);
    bot.say(script.challenge(setBattleId));
    const started = bot.session.startSetBattle(setBattleId);
    if (!started.ok) throw new Stuck(`Set battle ${setBattleId} would not start: ${started.error}`);
    if (bot.settle(started.value, FIGHTER).outcome === "won") return;
    const lead = bot.session.data.party[0];
    const target = (lead?.level ?? 1) + LEVELS_PER_TRY;
    const ground = trainingGround(world, mapId, setBattle.level);
    const trained = () => (bot.session.data.party[0]?.level ?? 0) >= target;
    bot.hunt(ground, null, trained, MAX_HUNT_STEPS, () => undefined);
  }
  if (!done()) throw new Stuck(`Lost to ${setBattleId} ${MAX_SET_BATTLE_TRIES} times`);
}

function approachesAround(
  mapId: string,
  rect: { readonly x: number; readonly y: number; readonly width: number; readonly height: number },
): Approach[] {
  const tiles: Approach[] = [];
  for (let x = rect.x; x < rect.x + rect.width; x += 1) {
    tiles.push({ mapId, x, y: rect.y - 1, facing: "down" });
    tiles.push({ mapId, x, y: rect.y + rect.height, facing: "up" });
  }
  for (let y = rect.y; y < rect.y + rect.height; y += 1) {
    tiles.push({ mapId, x: rect.x - 1, y, facing: "right" });
    tiles.push({ mapId, x: rect.x + rect.width, y, facing: "left" });
  }
  return tiles;
}

/** Tames a creature of the species into the team, from wherever it is met most often. */
function tameFor(bot: Bot, world: EvalWorld, speciesId: string): void {
  let best: { mapId: string; area: string | null; share: number } | null = null;
  for (const mapId of world.maps.keys()) {
    const table = world.tableOf(mapId);
    const ground = table === undefined ? null : bestGroundFor(table, speciesId);
    if (table === undefined || ground === null || levelRange(table) === null) continue;
    const share = shareOf(ground.slots, speciesId);
    if (best === null || share > best.share) best = { mapId, area: ground.area, share };
  }
  if (best === null) throw new Stuck(`${speciesId} lives nowhere`);
  const inTeam = () => bot.session.data.party.some((creature) => creature.speciesId === speciesId);
  if (bot.session.data.party.length >= MAX_PARTY_SIZE && !inTeam()) {
    throw new Stuck(`Team is full, so a tamed ${speciesId} would go to storage`);
  }
  bot.hunt(
    best,
    (id) => id === speciesId,
    inTeam,
    MAX_HUNT_STEPS,
    () => stockLures(bot, world),
  );
}

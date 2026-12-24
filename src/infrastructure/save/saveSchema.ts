import { z } from "zod";
import { findItem, findMove, findSpecies } from "@/content/catalog";
import { findQuest } from "@/content/quests";
import { WORLD } from "@/content/world";
import { MAX_MOVES, MAX_NICKNAME_LENGTH, statsOf, type Creature } from "@/domain/creature/creature";
import { MAX_XP, xpForLevel } from "@/domain/creature/experience";
import { MAX_LEVEL, MIN_LEVEL } from "@/domain/creature/stats";
import { MAX_ITEM_STACK } from "@/domain/item/item";
import {
  isProfessionCap,
  MAX_PROFESSION_XP,
  PROFESSIONS,
  professionXpForLevel,
  type ProfessionCaps,
  type ProfessionXp,
} from "@/domain/profession/profession";
import { HUNT_SIZE } from "@/domain/quest/dailyTasks";
import type { QuestEntry } from "@/domain/quest/quest";
import {
  MAX_MONEY,
  MAX_PARTY_SIZE,
  MAX_PLAYER_NAME_LENGTH,
  MAX_STORAGE_SIZE,
  type SaveData,
} from "@/domain/save/saveData";
import { DIRECTIONS } from "@/domain/world/direction";

export const CURRENT_SAVE_VERSION = 9;

const id = z.string().min(1).max(64);
const count = z.int().min(0);
const speciesId = id.refine((value) => findSpecies(value) !== undefined, "Unknown species");

const dailyTaskSchema = z.object({
  kind: z.enum(["defeat", "catch"]),
  speciesId,
  mapId: id,
  count: z.int().min(1).max(HUNT_SIZE.max),
  level: z.int().min(MIN_LEVEL).max(MAX_LEVEL),
});

const dailyLogSchema = z.object({
  day: count,
  taken: z.record(
    z.string().min(1).max(80),
    z
      .object({ task: dailyTaskSchema, progress: count, claimed: z.boolean() })
      .refine((entry) => entry.progress <= entry.task.count, "Progress beyond the task"),
  ),
});

const locationSchema = z.object({ mapId: id, x: count, y: count, facing: z.enum(DIRECTIONS) });

const creatureSchema = z
  .object({
    uid: id,
    speciesId,
    nickname: z.string().trim().min(1).max(MAX_NICKNAME_LENGTH).nullable(),
    level: z.int().min(MIN_LEVEL).max(MAX_LEVEL),
    xp: count.max(MAX_XP),
    hp: count,
    stamina: count,
    moves: z
      .array(id.refine((value) => findMove(value) !== undefined, "Unknown move"))
      .min(1)
      .max(MAX_MOVES)
      .refine((moves) => new Set(moves).size === moves.length, "Duplicate moves"),
    originalTrainerId: id,
  })
  .superRefine((creature, ctx) => {
    const species = findSpecies(creature.speciesId);
    if (!species) return;
    const stats = statsOf(creature, species);
    if (creature.hp > stats.hp)
      ctx.addIssue({ code: "custom", path: ["hp"], message: "Exceeds max HP" });
    if (creature.stamina > stats.stamina) {
      ctx.addIssue({ code: "custom", path: ["stamina"], message: "Exceeds max stamina" });
    }
    const nextLevelXp = creature.level < MAX_LEVEL ? xpForLevel(creature.level + 1) : Infinity;
    if (creature.xp < xpForLevel(creature.level) || creature.xp >= nextLevelXp) {
      ctx.addIssue({ code: "custom", path: ["xp"], message: "XP does not match level" });
    }
  }) satisfies z.ZodType<Creature>;

const questEntrySchema = z.discriminatedUnion("state", [
  z.object({ state: z.literal("active"), progress: z.array(count) }),
  z.object({ state: z.literal("completed") }),
]) satisfies z.ZodType<QuestEntry>;

const professionXp = count.max(MAX_PROFESSION_XP);
const professionsSchema = z.object({
  herbalism: professionXp,
  mining: professionXp,
  digging: professionXp,
}) satisfies z.ZodType<ProfessionXp>;

const professionCap = z.int().refine(isProfessionCap, "Invalid profession cap");
const professionCapsSchema = z.object({
  herbalism: professionCap,
  mining: professionCap,
  digging: professionCap,
}) satisfies z.ZodType<ProfessionCaps>;

const uniqueIds = <T extends z.ZodType<string>>(item: T) =>
  z.array(item).refine((values) => new Set(values).size === values.length, "Duplicate entries");

const saveDataSchema = z
  .object({
    savedAt: count,
    playtimeMs: count,
    player: locationSchema.extend({
      name: z.string().trim().min(1).max(MAX_PLAYER_NAME_LENGTH),
      trainerId: id,
    }),
    continents: uniqueIds(
      id.refine(
        (value) => WORLD.continents.some((continent) => continent.id === value),
        "Unknown continent",
      ),
    ).min(1),
    party: z.array(creatureSchema).max(MAX_PARTY_SIZE),
    storage: z.array(creatureSchema).max(MAX_STORAGE_SIZE),
    dex: z.object({
      seen: uniqueIds(speciesId),
      caught: uniqueIds(speciesId),
      fossils: z.record(speciesId, z.enum(["found", "read"])),
    }),
    inventory: z.record(
      id.refine((value) => findItem(value) !== undefined, "Unknown item"),
      z.int().min(1).max(MAX_ITEM_STACK),
    ),
    money: count.max(MAX_MONEY),
    badges: uniqueIds(id),
    flags: z.record(id, z.boolean()),
    quests: z.record(
      id.refine((value) => findQuest(value) !== undefined, "Unknown quest"),
      questEntrySchema,
    ),
    professions: professionsSchema,
    professionCaps: professionCapsSchema,
    gathered: z.record(z.string().min(1).max(129), count),
    linkedRest: locationSchema.nullable(),
    daily: dailyLogSchema,
  })
  .superRefine((save, ctx) => {
    const uids = [...save.party, ...save.storage].map((creature) => creature.uid);
    if (new Set(uids).size !== uids.length) {
      ctx.addIssue({ code: "custom", path: ["party"], message: "Duplicate creature uid" });
    }
    for (const [questId, entry] of Object.entries(save.quests)) {
      const quest = findQuest(questId);
      if (quest === undefined || entry.state !== "active") continue;
      const fits =
        entry.progress.length === quest.objectives.length &&
        entry.progress.every((done, i) => done <= (quest.objectives[i]?.count ?? 0));
      if (!fits) {
        ctx.addIssue({
          code: "custom",
          path: ["quests", questId],
          message: "Progress does not match the quest",
        });
      }
    }
    for (const profession of PROFESSIONS) {
      if (save.professions[profession] > professionXpForLevel(save.professionCaps[profession])) {
        ctx.addIssue({
          code: "custom",
          path: ["professions", profession],
          message: "Experience beyond the profession's cap",
        });
      }
    }
    if (Object.values(save.gathered).some((at) => at > save.playtimeMs)) {
      ctx.addIssue({
        code: "custom",
        path: ["gathered"],
        message: "Gathered later than the save's playtime",
      });
    }
    const seen = new Set(save.dex.seen);
    if (save.dex.caught.some((species) => !seen.has(species))) {
      ctx.addIssue({
        code: "custom",
        path: ["dex", "caught"],
        message: "Caught species must be seen",
      });
    }
  }) satisfies z.ZodType<SaveData>;

export const saveFileSchema = saveDataSchema.safeExtend({
  version: z.literal(CURRENT_SAVE_VERSION),
});

export type SaveFile = SaveData & { readonly version: typeof CURRENT_SAVE_VERSION };

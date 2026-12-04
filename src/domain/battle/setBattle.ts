import type { Quest, QuestLog } from "../quest/quest";

/**
 * A story creature waiting at a fixed place and level, for a battle that cannot be fled. It is there
 * only while its quest is under way, and leaves for good once beaten or tamed.
 */
export interface SetBattle {
  readonly id: string;
  readonly speciesId: string;
  readonly level: number;
  readonly questId: string;
}

/** How the player overcame a set battle. */
export type SetBattleOutcome = "won" | "caught";

export type StoryFlags = Readonly<Record<string, boolean>>;

const overcomeFlag = (setBattleId: string): string => `set-battle.${setBattleId}`;
const tamedFlag = (setBattleId: string): string => `set-battle.${setBattleId}.tamed`;

export function setBattleOutcome(flags: StoryFlags, setBattleId: string): SetBattleOutcome | null {
  if (flags[overcomeFlag(setBattleId)] !== true) return null;
  return flags[tamedFlag(setBattleId)] === true ? "caught" : "won";
}

export function recordSetBattleOutcome(
  flags: StoryFlags,
  setBattleId: string,
  outcome: SetBattleOutcome,
): StoryFlags {
  return {
    ...flags,
    [overcomeFlag(setBattleId)]: true,
    ...(outcome === "caught" ? { [tamedFlag(setBattleId)]: true } : {}),
  };
}

export function isSetBattleWaiting(
  setBattle: SetBattle,
  quests: QuestLog,
  flags: StoryFlags,
): boolean {
  return (
    quests[setBattle.questId]?.state === "active" && setBattleOutcome(flags, setBattle.id) === null
  );
}

/** How the set battle a quest asks for was overcome, or `null` if it asks for none or is not done. */
export function questSetBattleOutcome(quest: Quest, flags: StoryFlags): SetBattleOutcome | null {
  for (const objective of quest.objectives) {
    if (objective.kind !== "setBattle") continue;
    const outcome = setBattleOutcome(flags, objective.setBattleId);
    if (outcome !== null) return outcome;
  }
  return null;
}

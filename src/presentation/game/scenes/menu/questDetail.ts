import { getSetBattle, getSpecies } from "@/content/catalog";
import type { ObjectiveProgress, Quest, QuestObjective } from "@/domain/quest/quest";
import { characterText, itemName, questText, t, tuneText } from "../../i18n/language";
import { FONT_LAYOUT } from "../../text/fontLayout";
import { wrapText } from "../../text/wrap";

/** The quest log's detail window, in stage pixels. */
export const QUEST_DETAIL = { width: 360, height: 206, padding: 16 } as const;

/** What the detail window holds: characters per line, and lines before text spills past its frame. */
export const QUEST_DETAIL_CAPACITY = {
  chars: Math.floor((QUEST_DETAIL.width - 2 * QUEST_DETAIL.padding) / FONT_LAYOUT.cellWidth),
  lines: Math.floor((QUEST_DETAIL.height - QUEST_DETAIL.padding) / FONT_LAYOUT.lineHeight),
} as const;

/**
 * A quest's level, summary and either how far each objective is or who to report to, wrapped to
 * the detail window, in the current language.
 */
export function questDetailLines(
  quest: Quest,
  ready: boolean,
  progress: readonly ObjectiveProgress[],
): readonly string[] {
  const { chars } = QUEST_DETAIL_CAPACITY;
  const lines = [
    t().common.level(quest.level),
    "",
    ...wrapText(questText(quest.id).summary, chars),
    "",
  ];
  if (ready) return [...lines, t().quests.log.reportTo(characterText(quest.turnInId).name)];
  return [
    ...lines,
    ...progress.flatMap(({ objective, done }) => wrapText(objectiveLine(objective, done), chars)),
  ];
}

function objectiveLine(objective: QuestObjective, done: number): string {
  const log = t().quests.log;
  switch (objective.kind) {
    case "visit":
      return log.visit(objective.area, done, objective.count);
    case "setBattle": {
      const { speciesId } = getSetBattle(objective.setBattleId);
      return log.setBattle(getSpecies(speciesId).name, done, objective.count);
    }
    case "gather":
    case "craft":
    case "deliver":
      return log[objective.kind](itemName(objective.itemId), done, objective.count);
    case "perform":
      return log.perform(tuneText(objective.tuneId).name, objective.area, done, objective.count);
    case "show":
      return log.show(getSpecies(objective.speciesId).name, done, objective.count);
    case "team":
      return log.team(done, objective.count);
    case "dig": {
      const species = objective.speciesId === null ? null : getSpecies(objective.speciesId).name;
      return log.dig(species, done, objective.count);
    }
    case "defeat":
    case "catch": {
      const species = objective.speciesId === null ? null : getSpecies(objective.speciesId).name;
      return log[objective.kind](species, done, objective.count);
    }
  }
}

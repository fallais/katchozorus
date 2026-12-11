import { join } from "node:path";
import { catalog } from "@/content/catalog";
import { NEW_GAME } from "@/content/newGame";
import { QUEST_CHAINS, QUESTS, type QuestText } from "@/content/quests";
import { SET_BATTLES, type SetBattleText } from "@/content/setBattles";
import { SHOPS } from "@/content/shops";
import { STARTER_SPECIES_IDS } from "@/content/species";
import type { EvalInput } from "./evaluate";
import type { QuestScript } from "./playthrough/playQuest";
import { TIME_MODEL } from "./timeModel";
import { createEvalWorld, loadMaps } from "./world";

const questText = new Map<string, QuestText>(QUESTS.map((quest) => [quest.id, quest.text.en]));
const challengeText = new Map<string, SetBattleText>(
  SET_BATTLES.map((setBattle) => [setBattle.id, setBattle.text.en]),
);

/** What the characters say, in English: the time model reads at an English reader's pace. */
const SCRIPT: QuestScript = {
  offer: (questId) => {
    const text = questText.get(questId);
    return text === undefined ? [] : [...text.offer, text.accepted];
  },
  complete: (questId) => questText.get(questId)?.complete ?? [],
  challenge: (setBattleId) => challengeText.get(setBattleId)?.challenge ?? [],
};

/** The game as shipped: its content, its maps and how a new game starts. */
export function shippedGame(root: string): EvalInput {
  return {
    world: createEvalWorld(catalog, loadMaps(join(root, "public/assets/maps"))),
    chains: QUEST_CHAINS,
    starters: STARTER_SPECIES_IDS,
    shops: SHOPS,
    rules: NEW_GAME,
    script: SCRIPT,
    time: TIME_MODEL,
  };
}

import { isCompleted, type QuestLog } from "../quest/quest";
import type { MapCharacter } from "./worldMap";

/** Whether the story has brought a character to this placement and not yet taken them away. */
export function isCharacterPresent(character: MapCharacter, quests: QuestLog): boolean {
  return (
    (character.appearsAfter === null || isCompleted(quests, character.appearsAfter)) &&
    (character.leavesAfter === null || !isCompleted(quests, character.leavesAfter))
  );
}

export function charactersPresent(
  characters: readonly MapCharacter[],
  quests: QuestLog,
): readonly MapCharacter[] {
  return characters.filter((character) => isCharacterPresent(character, quests));
}

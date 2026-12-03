import type { QuestTalk } from "@/domain/quest/quest";
import type { QuestMarker } from "../sprites/sheetLayouts";

/**
 * What floats over a character: something to hand in beats a new quest, and a grey mark shows
 * who is waiting for the player. Givers waiting on someone else's answer show nothing.
 */
export function questMarker(talk: QuestTalk, characterId: string): QuestMarker | null {
  if (talk.ready.length > 0) return "ready";
  if (talk.offers.length > 0) return "offer";
  return talk.pending.some((quest) => quest.turnInId === characterId) ? "pending" : null;
}

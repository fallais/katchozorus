import type {
  CreatureObjective,
  DeliverObjective,
  DigObjective,
  PerformObjective,
  Quest,
  SetBattleObjective,
  ShowObjective,
  TeamObjective,
  VisitObjective,
  WorkObjective,
} from "@/domain/quest/quest";
import type { Localized } from "@/domain/shared/language";
import type { CharacterId } from "./characters";
import type { ItemId } from "./items";
import type { SetBattleId } from "./setBattles";
import type { SpeciesId } from "./species";
import type { TuneId } from "./tunes";

export interface QuestText {
  readonly title: string;
  /** What the giver says to offer it, one message per entry. */
  readonly offer: readonly string[];
  readonly accepted: string;
  /** Shown in the quest log. */
  readonly summary: string;
  /** What the character waiting for the player says while the quest is under way. */
  readonly reminder: string;
  /** What the character the quest is handed in to says, one message per entry. */
  readonly complete: readonly string[];
  /** Said instead of `complete` when the player tamed the quest's set battle creature. */
  readonly completeIfTamed?: readonly string[];
}

type ContentObjective =
  | (CreatureObjective & { readonly speciesId: SpeciesId | null })
  | VisitObjective
  | (SetBattleObjective & { readonly setBattleId: SetBattleId })
  | (WorkObjective & { readonly itemId: ItemId })
  | (DigObjective & { readonly speciesId: SpeciesId | null })
  | (PerformObjective & { readonly tuneId: TuneId })
  | (DeliverObjective & { readonly itemId: ItemId })
  | (ShowObjective & { readonly speciesId: SpeciesId })
  | TeamObjective;

export interface QuestContent extends Quest {
  readonly giverId: CharacterId;
  readonly turnInId: CharacterId;
  readonly objectives: readonly ContentObjective[];
  readonly reward: Quest["reward"] & { readonly items: Partial<Readonly<Record<ItemId, number>>> };
  readonly text: Localized<QuestText>;
}

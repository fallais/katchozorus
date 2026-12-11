import type { Catalog } from "../catalog";
import { gainExperience, isFainted, type Creature, type GrowthEvent } from "../creature/creature";
import { scaledXp } from "../creature/experience";
import { addItems } from "../item/inventory";
import { teachProfession, type ProfessionMastery } from "../profession/profession";
import type { QuestReward } from "../quest/quest";
import { MAX_MONEY, type SaveData } from "./saveData";

export interface RewardGrowth {
  readonly partyIndex: number;
  readonly before: Creature;
  readonly after: Creature;
  readonly events: readonly GrowthEvent[];
}

export interface GrantedReward {
  readonly data: SaveData;
  /** One entry per party member that earned experience, in party order. */
  readonly growth: readonly RewardGrowth[];
  /** What actually fitted in the purse and the bag. */
  readonly money: number;
  readonly items: Readonly<Record<string, number>>;
  /** The master's lesson, when it let a profession grow further than before. */
  readonly mastery: ProfessionMastery | null;
}

/**
 * Every standing party member earns the reward's experience, so the whole team grows from
 * quests; like any experience, it is scaled by how far each creature stands from the quest's
 * level. Money and items are capped like any other gain, and a master's lesson lifts a
 * profession's cap.
 */
export function grantReward(
  data: SaveData,
  reward: QuestReward,
  questLevel: number,
  catalog: Catalog,
): GrantedReward {
  const growth: RewardGrowth[] = [];
  const party = data.party.map((creature, partyIndex) => {
    if (reward.xp === 0 || isFainted(creature)) return creature;
    const xp = scaledXp(reward.xp, questLevel, creature.level);
    const grown = gainExperience(creature, catalog.species(creature.speciesId), xp);
    growth.push({ partyIndex, before: creature, after: grown.creature, events: grown.events });
    return grown.creature;
  });

  const money = Math.min(reward.money, MAX_MONEY - data.money);
  let inventory = data.inventory;
  const items: Record<string, number> = {};
  for (const [itemId, amount] of Object.entries(reward.items)) {
    const added = addItems(inventory, itemId, amount);
    inventory = added.inventory;
    if (added.added > 0) items[itemId] = added.added;
  }
  const professionCaps =
    reward.mastery === undefined
      ? data.professionCaps
      : teachProfession(data.professionCaps, reward.mastery);
  return {
    data: { ...data, party, inventory, money: data.money + money, professionCaps },
    growth,
    money,
    items,
    mastery:
      reward.mastery !== undefined && professionCaps !== data.professionCaps
        ? reward.mastery
        : null,
  };
}

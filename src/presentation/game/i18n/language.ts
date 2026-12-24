import { CREATURE_TYPE_NAMES } from "@/content/creatureTypes";
import {
  getGatherNode,
  getItem,
  getMove,
  getQuest,
  getSetBattle,
  getSpecies,
} from "@/content/catalog";
import { findFossilReading, STONE_READING, type StoneReading } from "@/content/fossils";
import { getCharacter, type CharacterText } from "@/content/characters";
import type { ItemText } from "@/content/items";
import type { QuestText } from "@/content/quests";
import type { SetBattleText } from "@/content/setBattles";
import { getTune, type TuneText } from "@/content/tunes";
import type { SpeciesText } from "@/content/species/define";
import type { CreatureType } from "@/domain/creature/creatureType";
import type { GeologicSpan } from "@/domain/creature/geologicTime";
import type { ProfessionId } from "@/domain/profession/profession";
import { DEFAULT_LANGUAGE, type Language, type Localized } from "@/domain/shared/language";
import { en, type Messages } from "./en";
import { fr } from "./fr";

export const MESSAGES: Localized<Messages> = { en, fr };

/**
 * The language every piece of on-screen text is read in. It only changes from the title screen,
 * before game scenes build their text, so a single module-level value is enough; the page around
 * the game subscribes to redraw its own text.
 */
let current: Language = DEFAULT_LANGUAGE;
const listeners = new Set<() => void>();

export const setLanguage = (language: Language): void => {
  if (language === current) return;
  current = language;
  for (const listener of listeners) listener();
};

export const onLanguageChange = (listener: () => void): (() => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const currentLanguage = (): Language => current;

export const t = (): Messages => MESSAGES[current];

export const typeName = (type: CreatureType): string => CREATURE_TYPE_NAMES[type][current];

export const typeNames = (types: readonly CreatureType[]): string =>
  types.map(typeName).join(" / ");

export const characterText = (id: string): CharacterText => getCharacter(id).text[current];

export const questText = (id: string): QuestText => getQuest(id).text[current];

export const stoneReading = (): StoneReading => STONE_READING[current];

export function fossilReading(speciesId: string): string {
  const reading = findFossilReading(speciesId);
  if (reading === undefined) throw new Error(`No stone reading for "${speciesId}"`);
  return reading[current];
}

export const setBattleText = (id: string): SetBattleText => getSetBattle(id).text[current];

export const tuneText = (id: string): TuneText => getTune(id).text[current];

export const moveName = (moveId: string): string => getMove(moveId).name[current];

/** A word or two for what a move does beyond its damage; empty for a plain move. */
export const moveEffectName = (moveId: string): string => {
  const { effect } = getMove(moveId);
  return effect === undefined ? "" : t().battle.effects[effect.kind];
};

export const itemText = (itemId: string): ItemText => getItem(itemId).text[current];

export const itemName = (itemId: string): string => itemText(itemId).name;

export const professionName = (profession: ProfessionId): string => t().professions[profession];

/** How a gathering spot is described, starting with a capital so it can open a sentence. */
export function gatherSpotName(nodeId: string): string {
  const name = getGatherNode(nodeId).name[current];
  return name.charAt(0).toLocaleUpperCase(current) + name.slice(1);
}

/** Items and counts as one line, such as "Flint x2, Raw Amber x1". */
export function itemList(items: Readonly<Record<string, number>>): string {
  return Object.entries(items)
    .map(([itemId, count]) => `${itemName(itemId)} x${count}`)
    .join(", ");
}

export const speciesText = (speciesId: string): SpeciesText => getSpecies(speciesId).text[current];

export function periodText(
  { unit, part, fromMa, toMa }: GeologicSpan,
  messages: Messages = t(),
): string {
  return `${messages.geologicUnit(unit, part)}, ${messages.millionYearsAgo(
    messages.number(fromMa),
    messages.number(toMa),
  )}`;
}

export function signText(key: string): string | undefined {
  const signs: Readonly<Record<string, string>> = t().overworld.signs;
  return Object.hasOwn(signs, key) ? signs[key] : undefined;
}

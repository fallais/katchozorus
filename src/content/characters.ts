import type { Localized } from "@/domain/shared/language";

/** Outfits a character can be drawn in; each has its own sprite sheet. */
export const CHARACTER_LOOKS = ["hunter", "elder", "warden"] as const;
export type CharacterLook = (typeof CHARACTER_LOOKS)[number];

export interface CharacterText {
  readonly name: string;
  /** What they say when they have nothing about quests to tell. */
  readonly idle: string;
}

export interface CharacterContent {
  readonly id: string;
  readonly look: CharacterLook;
  readonly text: Localized<CharacterText>;
}

export const CHARACTERS = [
  {
    id: "tavo",
    look: "hunter",
    text: {
      en: { name: "Tavo", idle: "Nothing gets past this gate while I'm on watch." },
      fr: { name: "Tavo", idle: "Rien ne franchit cette porte quand je monte la garde." },
    },
  },
  {
    id: "ysa",
    look: "elder",
    text: {
      en: { name: "Elder Ysa", idle: "Read the ground, little one. It never lies." },
      fr: { name: "L'ancienne Ysa", idle: "Lis le sol, petit. Il ne ment jamais." },
    },
  },
  {
    id: "ossa",
    look: "warden",
    text: {
      en: {
        name: "Warden Ossa",
        idle: "Every trail in the fen leads past this fire. Lately, nobody walks them.",
      },
      fr: {
        name: "La gardienne Ossa",
        idle: "Tous les sentiers du marais passent par ce feu. Ces temps-ci, personne ne les emprunte.",
      },
    },
  },
] as const satisfies readonly CharacterContent[];

export type CharacterId = (typeof CHARACTERS)[number]["id"];

const byId: ReadonlyMap<string, CharacterContent> = new Map(
  CHARACTERS.map((character) => [character.id, character]),
);

export const findCharacter = (id: string): CharacterContent | undefined => byId.get(id);

export function getCharacter(id: string): CharacterContent {
  const character = byId.get(id);
  if (character === undefined) throw new Error(`Unknown character: ${id}`);
  return character;
}

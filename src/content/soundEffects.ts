/** Short sounds the game plays on its own events, all cut from one sprite file. */
export const SOUND_EFFECTS = [
  "move",
  "confirm",
  "back",
  "denied",
  "hit",
  "catch",
  "levelUp",
  "questDone",
  "victory",
  "gather",
  "dig",
] as const;

export type SoundEffectId = (typeof SOUND_EFFECTS)[number];

/** Where a sound sits in the sprite, in seconds. */
export interface SoundCue {
  readonly start: number;
  readonly duration: number;
}

export interface SoundPack {
  readonly title: string;
  readonly author: string;
  readonly license: "CC0 1.0";
  readonly source: string;
}

/** Credited in the About screen, although CC0 asks for nothing. */
export const SOUND_PACKS = [
  {
    title: "Interface Sounds",
    author: "Kenney",
    license: "CC0 1.0",
    source: "https://opengameart.org/content/interface-sounds",
  },
  {
    title: "50 RPG Sound Effects",
    author: "Kenney",
    license: "CC0 1.0",
    source: "https://opengameart.org/content/50-rpg-sound-effects",
  },
  {
    title: "85 Short Music Jingles",
    author: "Kenney",
    license: "CC0 1.0",
    source: "https://opengameart.org/content/85-short-music-jingles",
  },
] as const satisfies readonly SoundPack[];

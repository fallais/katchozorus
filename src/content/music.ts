import type { Theme } from "./themes";

export interface MusicTrack {
  readonly id: string;
  readonly title: string;
  readonly artist: string;
  readonly license: "CC BY 4.0";
  /** Where the original is published, for the credits. */
  readonly source: string;
  /** True when the game plays a cut of the original, which the license asks the credits to say. */
  readonly excerpt: boolean;
}

const track = <const T extends MusicTrack>(definition: T): T => definition;

export const MUSIC_TRACKS = [
  track({
    id: "bumba-crossing",
    title: "Bumba Crossing",
    artist: "Kevin MacLeod",
    license: "CC BY 4.0",
    source: "https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1500031",
    excerpt: true,
  }),
  track({
    id: "tranquil-fields",
    title: "Tranquil Fields (Peaceful - Loop Ready)",
    artist: "Alexander Nakarada",
    license: "CC BY 4.0",
    source: "https://creatorchords.com/music/tranquil-fields-peaceful-loop-ready/",
    excerpt: false,
  }),
  track({
    id: "borealis",
    title: "Borealis",
    artist: "Scott Buckley",
    license: "CC BY 4.0",
    source: "https://www.scottbuckley.com.au/library/borealis/",
    excerpt: false,
  }),
  track({
    id: "invocation",
    title: "Invocation",
    artist: "Scott Buckley",
    license: "CC BY 4.0",
    source: "https://www.scottbuckley.com.au/library/invocation/",
    excerpt: false,
  }),
  track({
    id: "thunderbird",
    title: "Thunderbird",
    artist: "Kevin MacLeod",
    license: "CC BY 4.0",
    source: "https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1600017",
    excerpt: false,
  }),
  track({
    id: "healing",
    title: "Healing",
    artist: "Kevin MacLeod",
    license: "CC BY 4.0",
    source: "https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1200048",
    excerpt: false,
  }),
  track({
    id: "river-fire",
    title: "River Fire",
    artist: "Kevin MacLeod",
    license: "CC BY 4.0",
    source: "https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1700055",
    excerpt: false,
  }),
  track({
    id: "permafrost",
    title: "Permafrost",
    artist: "Scott Buckley",
    license: "CC BY 4.0",
    source: "https://www.scottbuckley.com.au/library/permafrost/",
    excerpt: false,
  }),
  track({
    id: "tranquil-fields-eastern",
    title: "Tranquil Fields (Eastern - Loop Ready)",
    artist: "Alexander Nakarada",
    license: "CC BY 4.0",
    source: "https://creatorchords.com/music/tranquil-fields-eastern-loop-ready/",
    excerpt: false,
  }),
  track({
    id: "battle-loop",
    title: "Battle Loop",
    artist: "Alexander Nakarada",
    license: "CC BY 4.0",
    source: "https://creatorchords.com/music/battle-loop/",
    excerpt: false,
  }),
] as const;

export type MusicTrackId = (typeof MUSIC_TRACKS)[number]["id"];

export const TITLE_MUSIC: MusicTrackId = "bumba-crossing";
/** Every battle shares one track, wild or set. */
export const BATTLE_MUSIC: MusicTrackId = "battle-loop";

/** Lands without a track yet stay silent rather than borrowing another land's music. */
const THEME_MUSIC: Readonly<Partial<Record<Theme, MusicTrackId>>> = {
  jungle: "tranquil-fields",
  marsh: "thunderbird",
  shore: "healing",
  badlands: "river-fire",
  plains: "invocation",
  highland: "borealis",
  desert: "tranquil-fields-eastern",
  tundra: "permafrost",
};

export function musicOfTheme(theme: Theme): MusicTrackId | null {
  return THEME_MUSIC[theme] ?? null;
}

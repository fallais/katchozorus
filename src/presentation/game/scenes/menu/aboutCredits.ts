import { MUSIC_TRACKS } from "@/content/music";
import { SOUND_PACKS } from "@/content/soundEffects";
import { FONT_LAYOUT } from "../../text/fontLayout";
import { MENU_LAYOUT } from "./menuLayout";

interface AboutMessages {
  readonly music: string;
  readonly sounds: string;
  readonly excerpt: string;
  readonly licence: string;
}

const PAGE = MENU_LAYOUT.page;

export const ABOUT_LAYOUT = {
  padding: 18,
  titleScale: 2,
  creditsY: PAGE.y + 70,
  hintY: PAGE.y + PAGE.height - 24,
} as const;

/** What fits between the credits' top and the hint line, leaving one blank line above the hint. */
export const ABOUT_CAPACITY = {
  lines: Math.floor((ABOUT_LAYOUT.hintY - ABOUT_LAYOUT.creditsY) / FONT_LAYOUT.lineHeight) - 1,
  chars: Math.floor((PAGE.width - 2 * ABOUT_LAYOUT.padding) / FONT_LAYOUT.cellWidth),
} as const;

/** The music credits, one track per line, as the CC BY licence below them asks, then the sound packs'. */
export function aboutCredits(text: AboutMessages): readonly string[] {
  const tracks = MUSIC_TRACKS.map(
    (track) =>
      `${track.title}${track.excerpt ? ` ${text.excerpt}` : ""} – ${track.artist}, ${track.license}`,
  );
  const titlesBy = new Map<string, string[]>();
  for (const pack of SOUND_PACKS) {
    const by = `${pack.author}, ${pack.license}`;
    titlesBy.set(by, [...(titlesBy.get(by) ?? []), pack.title]);
  }
  const packs = [...titlesBy].map(([by, titles]) => `${titles.join(", ")} – ${by}`);
  return [text.music, ...tracks, text.licence, "", text.sounds, ...packs];
}

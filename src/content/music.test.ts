import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BATTLE_MUSIC, MUSIC_TRACKS, musicOfTheme, TITLE_MUSIC } from "./music";
import { THEMES } from "./themes";

const shipped = readdirSync(join(process.cwd(), "public/assets/audio/music"))
  .filter((file) => file.endsWith(".webm"))
  .map((file) => file.replace(/\.webm$/, ""));

describe("music", () => {
  it("ships exactly one file per track", () => {
    expect([...shipped].sort()).toEqual(MUSIC_TRACKS.map((track) => track.id).sort());
  });

  it("only plays tracks that are listed for the credits", () => {
    const ids: readonly string[] = MUSIC_TRACKS.map((track) => track.id);
    const used = [TITLE_MUSIC, BATTLE_MUSIC, ...THEMES.map(musicOfTheme)].filter(
      (id) => id !== null,
    );
    for (const id of used) expect(ids).toContain(id);
  });
});

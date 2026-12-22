import type { MusicTrackId } from "../../src/content/music";

/** How a shipped track is cut from its published original. Times are in seconds. */
export interface MusicRecipe {
  readonly download: string;
  /** Pins the original so a changed upload is noticed instead of silently re-encoded. */
  readonly sha256: string;
  readonly start?: number;
  readonly end?: number;
  readonly fadeOut?: number;
  /** Decibels added after levelling, for tracks that sound louder than their measured loudness. */
  readonly trimDb?: number;
}

export const MUSIC_RECIPES: Readonly<Record<MusicTrackId, MusicRecipe>> = {
  // Turns energetic at 2:27, too lively for the menus.
  "bumba-crossing": {
    download: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Bumba%20Crossing.mp3",
    sha256: "0f8cf4b24440c3d162b03f727eb5c895e29a8815e4321545d7b9f10c4ac3d3e8",
    end: 147,
    fadeOut: 4.5,
  },
  // Sustained pads make it sound louder than the other tracks at the same measured loudness.
  "tranquil-fields": {
    trimDb: -3,
    download:
      "https://d19p7hqu4j8vx0.cloudfront.net/media/media/data/mp3s/Tranquil_Fields_Peaceful_-_Loop_Ready.mp3",
    sha256: "389cc7cb588f43603e5c466fd72d0157af6347a29fe6e98557593d321c4ac2ad",
  },
  // The original opens and closes on silence, which would leave a gap each time it loops.
  borealis: {
    download: "https://www.scottbuckley.com.au/library/wp-content/uploads/2019/09/sb_borealis.mp3",
    sha256: "1057bd271315aaf4267b9c09ef18ac7609a6f701b6d2bff07f40d029adaa85ea",
    start: 2.8,
    end: 390.4,
  },
  invocation: {
    download: "https://www.scottbuckley.com.au/wp-content/audio/sb_invocation.mp3",
    sha256: "51f8c7e773dac0ba292bbb2acf0e449f4b8c1b90f1eebe4bba2381384af236de",
    start: 0.44,
    end: 211.3,
  },
  // Fades out by itself, then ends on four seconds of silence that would hang before each loop.
  thunderbird: {
    download: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Thunderbird.mp3",
    sha256: "93deff776caddd2e2a0bf38cd68d8bffcc04623182c310342002adeba83fb693",
    end: 356,
  },
  // Both open and close on silence, which would leave a gap each time they loop.
  healing: {
    download: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Healing.mp3",
    sha256: "7392a8a0b9c088d640e5c28f72d9f54a74cfa9344d41040e2058b998e3fc6987",
    start: 2,
    end: 515.8,
  },
  "river-fire": {
    download: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/River%20Fire.mp3",
    sha256: "144bee0ef41d730a5dfcef7f2499321f14c39681274054e6183d5884fb4d6b95",
    start: 2.2,
    end: 396.5,
  },
  // Opens and closes on silence too.
  permafrost: {
    download: "https://www.scottbuckley.com.au/library/wp-content/uploads/2022/08/Permafrost.mp3",
    sha256: "9585b9825339e7bd421db06368695bab7bc726e98611c7e15cd7d4dfc0c539ab",
    start: 1.3,
    end: 445.8,
  },
  // Published as a seamless loop too; the same pads as the peaceful version, so the same trim.
  "tranquil-fields-eastern": {
    trimDb: -3,
    download:
      "https://d19p7hqu4j8vx0.cloudfront.net/media/media/data/mp3s/Tranquil_Fields_Eastern_-_Loop_Ready.mp3",
    sha256: "6544c90f083f5a2d2b8b247a99db99d7c1ad206698116328c25b6bafd224bf1a",
  },
  // Published as a seamless loop: no cut.
  "battle-loop": {
    download: "https://d19p7hqu4j8vx0.cloudfront.net/media/media/Battle_Loop.mp3",
    sha256: "1cd64552e48074ec675b716050db751ab14aa4151251bec9e009696065c0dd5d",
  },
};

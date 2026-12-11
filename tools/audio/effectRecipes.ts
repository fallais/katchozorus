import type { SoundEffectId } from "../../src/content/soundEffects";

export interface EffectArchive {
  readonly download: string;
  /** Pins the archive so a changed upload is noticed instead of silently re-encoded. */
  readonly sha256: string;
}

export const EFFECT_ARCHIVES = {
  interface: {
    download: "https://opengameart.org/sites/default/files/kenney_interfaceSounds.zip",
    sha256: "f2193d072726d6758a5f7871b2dcc54dcce0d5c35c6f0a62f92549b327c81232",
  },
  rpg: {
    download: "https://opengameart.org/sites/default/files/RPGsounds_Kenney.zip",
    sha256: "3ae398ad63e293f9c450bda22d5d81c3af69c74df66fc1400f33c012c0bbc231",
  },
  jingles: {
    download: "https://opengameart.org/sites/default/files/jingleSounds_Kenney.zip",
    sha256: "be324b6cf26e35c95c2a344569a2470512819d0246cc81328bef3499de3682e5",
  },
} as const satisfies Readonly<Record<string, EffectArchive>>;

export interface EffectRecipe {
  readonly archive: keyof typeof EFFECT_ARCHIVES;
  /** The file's path inside the archive. */
  readonly file: string;
  /** Every sound is levelled to this peak, so a click never startles and a jingle is heard. */
  readonly peakDb: number;
}

export const EFFECT_RECIPES: Readonly<Record<SoundEffectId, EffectRecipe>> = {
  move: { archive: "interface", file: "Audio/tick_002.ogg", peakDb: -16 },
  confirm: { archive: "interface", file: "Audio/select_002.ogg", peakDb: -12 },
  back: { archive: "interface", file: "Audio/back_002.ogg", peakDb: -12 },
  denied: { archive: "interface", file: "Audio/error_004.ogg", peakDb: -12 },
  hit: { archive: "rpg", file: "OGG/chop.ogg", peakDb: -6 },
  catch: { archive: "jingles", file: "OGG/jingles_PIZZA/jingles_PIZZA07.ogg", peakDb: -6 },
  levelUp: { archive: "jingles", file: "OGG/jingles_PIZZA/jingles_PIZZA03.ogg", peakDb: -6 },
  questDone: { archive: "jingles", file: "OGG/jingles_PIZZA/jingles_PIZZA12.ogg", peakDb: -6 },
  victory: { archive: "jingles", file: "OGG/jingles_PIZZA/jingles_PIZZA01.ogg", peakDb: -6 },
  gather: { archive: "rpg", file: "OGG/handleSmallLeather.ogg", peakDb: -10 },
  dig: { archive: "rpg", file: "OGG/dropLeather.ogg", peakDb: -10 },
};

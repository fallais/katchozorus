import type { CharacterLook } from "../../src/content/characters";
import { hex } from "./pixelImage";
import type { Outfit } from "./player";

const TAN = { skin: hex("#c08a5c"), skinShade: hex("#a0704a") } as const;

/** Each look is a tribe member's everyday dress: hides, bone and plant dyes. */
export const CHARACTER_OUTFITS: Readonly<Record<CharacterLook, Outfit>> = {
  hunter: {
    ...TAN,
    hair: hex("#2a1a10"),
    headwear: { kind: "headband", color: hex("#b8442c") },
    top: hex("#8a5a30"),
    topDark: hex("#6a4220"),
    front: hex("#a0704a"),
    belt: hex("#e8dcc0"),
    legs: hex("#5a4028"),
    legsDark: hex("#42301c"),
    boots: hex("#3a2414"),
    pack: { color: hex("#6b4c26"), flap: hex("#4a3418"), buckle: hex("#e8dcc0") },
    robe: false,
  },
  elder: {
    skin: hex("#d8a880"),
    skinShade: hex("#b88860"),
    hair: hex("#d8d4cc"),
    headwear: { kind: "bun" },
    top: hex("#b8783a"),
    topDark: hex("#8a5428"),
    front: hex("#ece4d0"),
    belt: hex("#5a3a20"),
    legs: hex("#b8783a"),
    legsDark: hex("#8a5428"),
    boots: hex("#4a3020"),
    pack: null,
    robe: true,
  },
  warden: {
    ...TAN,
    hair: hex("#3a2414"),
    headwear: { kind: "hood", color: hex("#4a6a3a") },
    top: hex("#4a6a3a"),
    topDark: hex("#344c28"),
    front: hex("#8a9a5a"),
    belt: hex("#4a3018"),
    legs: hex("#3a4a2c"),
    legsDark: hex("#2a3620"),
    boots: hex("#2e2014"),
    pack: null,
    robe: true,
  },
};

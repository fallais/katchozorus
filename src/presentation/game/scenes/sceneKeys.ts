export const SCENE_KEYS = {
  boot: "Boot",
  title: "Title",
  overworld: "Overworld",
} as const;

/** Upper bound on frame delta so a backgrounded tab does not teleport the player on return. */
export const MAX_FRAME_DELTA_MS = 50;
export const FADE_MS = 200;

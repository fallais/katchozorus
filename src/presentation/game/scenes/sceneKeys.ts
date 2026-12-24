export const SCENE_KEYS = {
  boot: "Boot",
  title: "Title",
  starter: "Starter",
  overworld: "Overworld",
  battle: "Battle",
  menu: "StartMenu",
  worldMap: "WorldMap",
  conversation: "Conversation",
  tune: "Tune",
  taskBoard: "TaskBoard",
} as const;

/** Upper bound on frame delta so a backgrounded tab does not teleport the player on return. */
export const MAX_FRAME_DELTA_MS = 50;
export const FADE_MS = 200;

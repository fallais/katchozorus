/** Kinds of land. Each sets a region's look and music, and is shared by every region of its kind. */
export const THEMES = [
  "jungle",
  "marsh",
  "shore",
  "badlands",
  "plains",
  "highland",
  "desert",
  "tundra",
] as const;

export type Theme = (typeof THEMES)[number];

/** Battle backgrounds, one per kind of land; shared by the asset generator and the game. */
export const BACKDROPS = ["jungle", "marsh", "shore", "badlands"] as const;

export type Backdrop = (typeof BACKDROPS)[number];

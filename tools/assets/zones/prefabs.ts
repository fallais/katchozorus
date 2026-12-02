import type { TileName } from "../tileset";

/** Characters used by prefab drawings; a space leaves the ground as it is. */
export const PREFAB_LEGEND: Readonly<Record<string, TileName>> = {
  "#": "palisade",
  "%": "red-palisade",
  "<": "thatch-left",
  "^": "thatch",
  ">": "thatch-right",
  W: "log-wall",
  o: "hut-window",
  D: "hut-door",
  F: "campfire",
  "=": "path",
  _: "red-trail",
};

/** A thatched hut five tiles wide; its door is two tiles in from the left on the bottom row. */
export const HUT = ["<^^^>", "<^^^>", "WoDoW"] as const;

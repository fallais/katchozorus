import { hex } from "./pixelImage";

export const INK = hex("#141a14");
export const WHITE = hex("#f8f8f0");

export const PALETTE = {
  grass: hex("#5fae3c"),
  grassDark: hex("#3f8a2c"),
  tall: hex("#4c9a32"),
  tallDark: hex("#2a5e22"),
  path: hex("#d8c48a"),
  pathDark: hex("#b39a5c"),
  water: hex("#3a78c8"),
  waterLight: hex("#8cc0f0"),
  trunk: hex("#6b4426"),
  treeDark: hex("#1f4d1f"),
  tree: hex("#2f7a2f"),
  treeLight: hex("#58a84c"),
  roof: hex("#b8423a"),
  roofDark: hex("#7e2a26"),
  wall: hex("#efe3c8"),
  wallDark: hex("#c7b48e"),
  glass: hex("#6fa8dc"),
  wood: hex("#9a6a3a"),
  fence: hex("#e8d9b0"),
  flowerYellow: hex("#f2e04a"),
  flowerPink: hex("#f27a9e"),
} as const;

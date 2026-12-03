import { join, resolve } from "node:path";

/** The vector world maps live beside the README's screenshots, for anyone browsing the repo. */
export const WORLD_SVG_DIRECTORY = resolve(process.cwd(), ".github/world");

export const worldSvgPath = (continentId: string): string =>
  join(WORLD_SVG_DIRECTORY, `${continentId}.svg`);

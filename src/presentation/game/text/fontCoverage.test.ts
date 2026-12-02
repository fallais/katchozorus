import { describe, expect, it } from "vitest";
import { CREATURE_TYPE_NAMES } from "@/content/creatureTypes";
import { ITEMS } from "@/content/items";
import { MOVES } from "@/content/moves";
import { SPECIES } from "@/content/species";
import { FONT_LAYOUT } from "./fontLayout";

const drawable = new Set([...FONT_LAYOUT.chars, "\n"]);

const contentTexts = (): readonly string[] => [
  ...SPECIES.flatMap((species) => [
    species.name,
    ...Object.values(species.dex).flatMap((value) => (typeof value === "string" ? [value] : [])),
  ]),
  ...MOVES.map((move) => move.name),
  ...ITEMS.flatMap((item) => [item.name, item.description]),
  ...Object.values(CREATURE_TYPE_NAMES),
];

describe("pixel font", () => {
  it("can draw every character used by game content", () => {
    const missing = new Set(
      contentTexts().flatMap((text) => [...text].filter((char) => !drawable.has(char))),
    );
    expect([...missing]).toEqual([]);
  });
});

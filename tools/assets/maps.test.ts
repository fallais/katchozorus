import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { buildTileset } from "./maps";
import { ZONES } from "./zones";

const maps = resolve(process.cwd(), "public/assets/maps");

describe("shipped maps", () => {
  it.each(ZONES.map((zone) => zone.id))(
    "%s embeds the current tileset (run `pnpm assets --overwrite-maps` after adding tiles)",
    (id) => {
      const shipped: unknown = JSON.parse(readFileSync(join(maps, `${id}.tmj`), "utf8"));
      expect(shipped).toHaveProperty("tilesets", [buildTileset()]);
    },
  );
});

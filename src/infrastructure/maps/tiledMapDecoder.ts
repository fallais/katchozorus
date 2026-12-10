import { z } from "zod";
import { OVERHEAD_LAYER_PROPERTY, type WorldMapDecoder } from "@/application/ports/WorldMapDecoder";
import { findCharacter } from "@/content/characters";
import { ENCOUNTER_TABLES } from "@/content/encounters";
import { findGatherNode } from "@/content/gatherNodes";
import { findQuest } from "@/content/quests";
import { findSetBattle } from "@/content/setBattles";
import { err, ok } from "@/domain/shared/result";
import { DIRECTIONS } from "@/domain/world/direction";
import type {
  Area,
  Interaction,
  MapCharacter,
  MapGatherSpot,
  MapSetBattle,
  Spawn,
  Terrain,
  Warp,
  WorldMap,
} from "@/domain/world/worldMap";

/** Tiled stores flip/rotation flags in the top four bits of each GID. */
const GID_MASK = 0x0fffffff;

const propertySchema = z.object({
  name: z.string(),
  value: z.union([z.string(), z.number(), z.boolean()]),
});
const properties = z.array(propertySchema).default([]);
const int = z.int().min(0);

const tileLayerSchema = z.object({
  type: z.literal("tilelayer"),
  name: z.string(),
  properties,
  width: int,
  height: int,
  data: z.array(int),
});

const objectSchema = z.object({
  id: int,
  name: z.string().default(""),
  type: z.string().default(""),
  x: z.number(),
  y: z.number(),
  width: z.number().min(0).default(0),
  height: z.number().min(0).default(0),
  properties,
});

const objectLayerSchema = z.object({
  type: z.literal("objectgroup"),
  name: z.string(),
  objects: z.array(objectSchema),
});

const tiledMapSchema = z.object({
  orientation: z.literal("orthogonal"),
  infinite: z.literal(false),
  width: z.int().min(1),
  height: z.int().min(1),
  tilewidth: z.int().min(1),
  tileheight: z.int().min(1),
  properties,
  layers: z.array(
    z.discriminatedUnion("type", [
      tileLayerSchema,
      objectLayerSchema,
      z.object({ type: z.literal("imagelayer") }),
    ]),
  ),
  tilesets: z.array(
    z.object({
      firstgid: z.int().min(1),
      tilecount: z.int().min(0),
      tiles: z.array(z.object({ id: int, properties })).default([]),
    }),
  ),
});

type TiledMap = z.infer<typeof tiledMapSchema>;
type TiledObject = z.infer<typeof objectSchema>;
type Properties = z.infer<typeof properties>;

const findProperty = (list: Properties, name: string) => list.find((p) => p.name === name)?.value;

function stringProperty(list: Properties, name: string): string | undefined {
  const value = findProperty(list, name);
  return typeof value === "string" && value.trim() !== "" ? value : undefined;
}

interface TileFlags {
  readonly collides: boolean;
  readonly encounter: boolean;
}

function tileFlagsByGid(map: TiledMap): ReadonlyMap<number, TileFlags> {
  const flags = new Map<number, TileFlags>();
  for (const tileset of map.tilesets) {
    for (const tile of tileset.tiles) {
      flags.set(tileset.firstgid + tile.id, {
        collides: findProperty(tile.properties, "collides") === true,
        encounter: findProperty(tile.properties, "encounter") === true,
      });
    }
  }
  return flags;
}

function buildTerrain(map: TiledMap, fail: (message: string) => void): Terrain[] {
  const flags = tileFlagsByGid(map);
  const size = map.width * map.height;
  const blocked = new Array<boolean>(size).fill(false);
  const encounter = new Array<boolean>(size).fill(false);

  for (const layer of map.layers) {
    if (
      layer.type !== "tilelayer" ||
      findProperty(layer.properties, OVERHEAD_LAYER_PROPERTY) === true
    )
      continue;
    if (layer.width !== map.width || layer.height !== map.height || layer.data.length !== size) {
      fail(`layer "${layer.name}" does not match the map size`);
      continue;
    }
    layer.data.forEach((rawGid, index) => {
      const tile = flags.get(rawGid & GID_MASK);
      if (tile?.collides) blocked[index] = true;
      if (tile?.encounter) encounter[index] = true;
    });
  }

  return blocked.map((isBlocked, index) => {
    if (isBlocked) return "blocked";
    return encounter[index] ? "encounter" : "walkable";
  });
}

interface Rectangle {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

const coversRect = (rect: Rectangle, x: number, y: number): boolean =>
  x >= rect.x && y >= rect.y && x < rect.x + rect.width && y < rect.y + rect.height;

const covers = (warp: Warp, x: number, y: number): boolean => coversRect(warp, x, y);

export const tiledMapDecoder: WorldMapDecoder = {
  decode(mapId, raw) {
    const parsed = tiledMapSchema.safeParse(raw);
    if (!parsed.success) {
      return err(
        parsed.error.issues.map((issue) => `${mapId}: ${issue.path.join(".")}: ${issue.message}`),
      );
    }
    const map = parsed.data;
    const errors: string[] = [];
    const fail = (message: string) => errors.push(`${mapId}: ${message}`);

    const toTile = (object: TiledObject) => ({
      x: Math.floor(object.x / map.tilewidth),
      y: Math.floor(object.y / map.tileheight),
    });
    const inBounds = ({ x, y }: { x: number; y: number }) =>
      x >= 0 && y >= 0 && x < map.width && y < map.height;

    const spawns = new Map<string, Spawn>();
    const warps: Warp[] = [];
    const interactions: Interaction[] = [];
    const characters: MapCharacter[] = [];
    const setBattles: MapSetBattle[] = [];
    const gatherSpots: MapGatherSpot[] = [];
    const areas: Area[] = [];

    for (const layer of map.layers) {
      if (layer.type !== "objectgroup") continue;
      for (const object of layer.objects) {
        const where = `object ${object.id}`;
        const position = toTile(object);
        if (!inBounds(position)) {
          fail(`${where} is outside the map`);
          continue;
        }
        switch (object.type) {
          case "spawn": {
            const facing = findProperty(object.properties, "facing");
            const direction = DIRECTIONS.find((d) => d === facing);
            if (object.name === "" || spawns.has(object.name))
              fail(`${where}: spawn needs a unique name`);
            else if (!direction) fail(`${where}: spawn needs a valid "facing"`);
            else spawns.set(object.name, { ...position, facing: direction });
            break;
          }
          case "warp": {
            const targetMapId = stringProperty(object.properties, "targetMap");
            const targetSpawn = stringProperty(object.properties, "targetSpawn");
            const width = Math.max(1, Math.round(object.width / map.tilewidth));
            const height = Math.max(1, Math.round(object.height / map.tileheight));
            if (!targetMapId || !targetSpawn)
              fail(`${where}: warp needs "targetMap" and "targetSpawn"`);
            else if (position.x + width > map.width || position.y + height > map.height) {
              fail(`${where}: warp extends outside the map`);
            } else warps.push({ ...position, width, height, targetMapId, targetSpawn });
            break;
          }
          case "sign":
          case "rest": {
            const textKey = stringProperty(object.properties, "textKey");
            if (!textKey) fail(`${where}: ${object.type} needs "textKey"`);
            else {
              const effect = object.type === "rest" ? "rest" : "read";
              interactions.push({ ...position, textKey, effect });
            }
            break;
          }
          case "character": {
            const characterId = stringProperty(object.properties, "character");
            const facing = DIRECTIONS.find((d) => d === findProperty(object.properties, "facing"));
            const appearsAfter = stringProperty(object.properties, "appearsAfter") ?? null;
            const leavesAfter = stringProperty(object.properties, "leavesAfter") ?? null;
            const unknownQuest = [appearsAfter, leavesAfter].find(
              (questId) => questId !== null && findQuest(questId) === undefined,
            );
            if (!characterId || findCharacter(characterId) === undefined) {
              fail(`${where}: character needs a known "character"`);
            } else if (!facing) fail(`${where}: character needs a valid "facing"`);
            else if (unknownQuest !== undefined) {
              fail(`${where}: character waits on unknown quest "${unknownQuest}"`);
            } else {
              characters.push({ ...position, id: characterId, facing, appearsAfter, leavesAfter });
            }
            break;
          }
          case "setBattle": {
            const id = stringProperty(object.properties, "setBattle");
            const facing = findProperty(object.properties, "facing");
            const width = Math.round(object.width / map.tilewidth);
            const height = Math.round(object.height / map.tileheight);
            if (!id || findSetBattle(id) === undefined) {
              fail(`${where}: setBattle needs a known "setBattle"`);
            } else if (setBattles.some((other) => other.id === id)) {
              fail(`${where}: set battle "${id}" is placed twice`);
            } else if (facing !== "left" && facing !== "right") {
              fail(`${where}: setBattle needs "facing" left or right`);
            } else if (width < 1 || height < 1) fail(`${where}: setBattle needs a size`);
            else if (position.x + width > map.width || position.y + height > map.height) {
              fail(`${where}: setBattle extends outside the map`);
            } else setBattles.push({ ...position, width, height, id, facing });
            break;
          }
          case "gather": {
            const nodeId = stringProperty(object.properties, "node");
            if (object.name.trim() === "") fail(`${where}: gather needs a name`);
            else if (gatherSpots.some((spot) => spot.id === object.name)) {
              fail(`${where}: gather spot "${object.name}" is placed twice`);
            } else if (!nodeId || findGatherNode(nodeId) === undefined) {
              fail(`${where}: gather needs a known "node"`);
            } else gatherSpots.push({ ...position, id: object.name, nodeId });
            break;
          }
          case "area": {
            const width = Math.round(object.width / map.tilewidth);
            const height = Math.round(object.height / map.tileheight);
            if (object.name.trim() === "") fail(`${where}: area needs a name`);
            else if (width < 1 || height < 1) fail(`${where}: area needs a size`);
            else areas.push({ ...position, width, height, name: object.name });
            break;
          }
          default:
            fail(`${where}: unknown object type "${object.type}"`);
        }
      }
    }

    const name = stringProperty(map.properties, "name");
    if (!name) fail(`map needs a "name" property`);

    const encounterTableId = stringProperty(map.properties, "encounterTable") ?? null;
    if (encounterTableId !== null && !Object.hasOwn(ENCOUNTER_TABLES, encounterTableId)) {
      fail(`unknown encounter table "${encounterTableId}"`);
    }

    const dark = findProperty(map.properties, "dark") ?? false;
    if (typeof dark !== "boolean") fail(`the "dark" property must be a boolean`);

    const terrain = buildTerrain(map, fail);
    for (const character of characters) {
      const { x, y, id } = character;
      if (terrain[y * map.width + x] === "blocked")
        fail(`character "${id}" stands on a blocked tile`);
      const onWarp = warps.some((warp) => covers(warp, x, y));
      if (onWarp) fail(`character "${id}" stands on a warp`);
    }
    for (const setBattle of setBattles) {
      for (let y = setBattle.y; y < setBattle.y + setBattle.height; y += 1) {
        for (let x = setBattle.x; x < setBattle.x + setBattle.width; x += 1) {
          const where = `set battle "${setBattle.id}" at ${x},${y}`;
          if (terrain[y * map.width + x] === "blocked") fail(`${where} stands on a blocked tile`);
          if (warps.some((warp) => covers(warp, x, y))) fail(`${where} stands on a warp`);
          if (characters.some((c) => c.x === x && c.y === y))
            fail(`${where} stands on a character`);
        }
      }
    }
    for (const spot of gatherSpots) {
      const { x, y, id } = spot;
      const where = `gather spot "${id}"`;
      if (terrain[y * map.width + x] === "blocked") fail(`${where} stands on a blocked tile`);
      if (warps.some((warp) => covers(warp, x, y))) fail(`${where} stands on a warp`);
      if (characters.some((c) => c.x === x && c.y === y)) fail(`${where} stands on a character`);
      if (interactions.some((i) => i.x === x && i.y === y)) fail(`${where} stands on a sign`);
      if ([...spawns.values()].some((s) => s.x === x && s.y === y)) {
        fail(`${where} stands on a spawn`);
      }
      if (setBattles.some((b) => coversRect(b, x, y))) fail(`${where} stands on a set battle`);
    }
    if (errors.length > 0 || !name) return err(errors);

    const worldMap: WorldMap = {
      id: mapId,
      name,
      width: map.width,
      height: map.height,
      terrain,
      spawns,
      warps,
      interactions,
      characters,
      setBattles,
      gatherSpots,
      areas,
      encounterTableId,
      dark: dark === true,
    };
    return ok(worldMap);
  },
};

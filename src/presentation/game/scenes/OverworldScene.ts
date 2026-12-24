import { Cameras, Scene, Scenes, type GameObjects, type Tilemaps } from "phaser";
import { OVERHEAD_LAYER_PROPERTY } from "@/application/ports/WorldMapDecoder";
import { catalog, getGatherNode, getSpecies } from "@/content/catalog";
import { BATTLE_MUSIC, musicOfTheme } from "@/content/music";
import { WORLD } from "@/content/world";
import type { BattleState } from "@/domain/battle/battle";
import { continentOf, regionOf } from "@/domain/world/continent";
import { opposite, type Direction } from "@/domain/world/direction";
import { levelRange } from "@/domain/world/encounter";
import type { PlayerLocation } from "@/domain/world/location";
import {
  facedCharacter,
  facedGatherSpot,
  facedInteraction,
  facedSetBattle,
} from "@/domain/world/movement";
import {
  areaAt,
  warpAt,
  type Area,
  type Interaction,
  type MapCharacter,
  type MapGatherSpot,
  type MapPresence,
  type Terrain,
  type TilePosition,
  type WorldMap,
} from "@/domain/world/worldMap";
import type { GameServices } from "../GameServices";
import type { SessionStore } from "../SessionStore";
import type { InputController } from "../input/InputController";
import { ASSETS, mapKey, themeOf } from "../assets";
import {
  FEET_IN_TILE,
  GridWalker,
  playerFrame,
  type ActorRig,
  type StepListener,
} from "../overworld/GridWalker";
import { Cast } from "../overworld/Cast";
import { Darkness } from "../overworld/Darkness";
import { GatherSpots } from "../overworld/GatherSpots";
import { legCoversFor, type LegCovers } from "../overworld/legCovers";
import { lightSourcesIn, type LightSource } from "../overworld/lights";
import { Minimap } from "../overworld/Minimap";
import { questMarker } from "../overworld/questMarkers";
import { addRestIcons } from "../overworld/restIcons";
import { WaitingCreatures } from "../overworld/WaitingCreatures";
import { TILESET } from "../sprites/sheetLayouts";
import {
  gatherSpotName,
  itemList,
  itemName,
  professionName,
  setBattleText,
  signText,
  t,
} from "../i18n/language";
import { FONT_LAYOUT } from "../text/fontLayout";
import { addText } from "../text/pixelFont";
import { DialogBox } from "../ui/DialogBox";
import { onViewResize } from "../ui/stage";
import type { WorldMapData } from "./WorldMapScene";
import { START_MENU, type StartMenuData } from "./menu/StartMenuScene";
import { addWindow } from "../ui/window";
import type { BattleData, BattleReturn } from "./BattleScene";
import type { ConversationData } from "./ConversationScene";
import type { TaskBoardData } from "./TaskBoardScene";
import { isTaskBoard } from "@/content/taskBoards";
import { FADE_MS, MAX_FRAME_DELTA_MS, SCENE_KEYS } from "./sceneKeys";

export type OverworldEntry =
  | { readonly kind: "spawn"; readonly spawn: string }
  | {
      readonly kind: "position";
      readonly x: number;
      readonly y: number;
      readonly facing: Direction;
    };

export interface OverworldData {
  readonly mapId: string;
  readonly entry: OverworldEntry;
}

export function enterAt(location: PlayerLocation): OverworldData {
  return { mapId: location.mapId, entry: { kind: "position", ...location } };
}

const LAYER_DEPTH = { ground: 0, overhead: 20 } as const;
const BANNER_DEPTH = 900;
const BANNER_DURATION_MS = 2000;
const BANNER_FADE_MS = 300;
const ENCOUNTER_FLASH_MS = 250;
const REST_FADE_MS = 400;
/** How often picked-over spots are checked for regrowth. */
const REGROWTH_CHECK_MS = 1000;
/** The player's light is centred on their middle rather than their feet. */
const PLAYER_LIGHT_ABOVE_FEET = TILESET.tileSize / 2;

export class OverworldScene extends Scene implements StepListener {
  private world!: WorldMap;
  private walker!: GridWalker;
  private dialog!: DialogBox;
  private transitioning = false;
  private banner: GameObjects.Container | null = null;
  private area: Area | undefined;
  private darkness: Darkness | null = null;
  private minimap: Minimap | null = null;
  private playerBody!: GameObjects.Sprite;
  private cast!: Cast;
  private creatures!: WaitingCreatures;
  private spots!: GatherSpots;
  private present: MapPresence = { characters: [], setBattles: new Set() };

  constructor(
    private readonly services: GameServices,
    private readonly controls: InputController,
    private readonly sessions: SessionStore,
  ) {
    super(SCENE_KEYS.overworld);
  }

  create(data: OverworldData): void {
    this.transitioning = false;
    this.banner = null;
    const key = mapKey(data.mapId);
    const decoded = this.services.worldMaps.decode(data.mapId, this.cache.tilemap.get(key)?.data);
    if (!decoded.ok) {
      throw new Error(`Cannot load map "${data.mapId}":\n${decoded.error.join("\n")}`);
    }
    this.world = decoded.value;
    this.playRegionMusic();
    const start = this.resolveEntry(data);
    this.area = areaAt(this.world, start.x, start.y);
    this.sessions.current.standIn(this.area?.name ?? null);

    const tilemap = this.make.tilemap({ key });
    const { legCovers, lights } = this.createLayers(tilemap);

    const rig: ActorRig = {
      shadow: this.add.image(0, 0, ASSETS.shadow.key),
      body: this.add.sprite(0, 0, ASSETS.player.key, playerFrame(start.facing)),
      legCover: this.add.image(0, 0, ASSETS.tileFrames.key),
    };
    this.playerBody = rig.body;
    this.cast = new Cast(this, this.world.characters);
    this.creatures = new WaitingCreatures(this, this.world.setBattles);
    this.showWhoIsHere();
    this.spots = new GatherSpots(this, this.world.gatherSpots);
    this.showGatherSpots();
    if (this.world.gatherSpots.length > 0) {
      this.time.addEvent({
        delay: REGROWTH_CHECK_MS,
        loop: true,
        callback: () => this.showGatherSpots(),
      });
    }
    addRestIcons(this, this.world.interactions);
    this.walker = new GridWalker(
      rig,
      this.world,
      legCovers,
      start,
      start.facing,
      this,
      () => this.present,
    );
    if (this.world.dark) {
      this.darkness = new Darkness(this, tilemap.widthInPixels, tilemap.heightInPixels, lights);
    } else {
      this.darkness = null;
      this.cameras.main.setBackgroundColor();
    }
    this.dialog = new DialogBox(this);
    this.recordLocation(start);
    this.minimap = this.createMinimap();
    this.minimap?.show(start);

    this.cameras.main.startFollow(rig.body, true);
    onViewResize(this, () => {
      this.fitCamera(tilemap);
      this.minimap?.place(this.scale.width);
    });
    this.showBanner(this.world.name, this.wildLevels());
    this.cameras.main.fadeIn(FADE_MS);
  }

  override update(_time: number, rawDelta: number): void {
    const delta = Math.min(rawDelta, MAX_FRAME_DELTA_MS);
    this.darkness?.update(delta, this.playerBody.x, this.playerBody.y - PLAYER_LIGHT_ABOVE_FEET);
    if (this.dialog.isOpen) {
      this.dialog.update(delta, this.controls);
      return;
    }

    this.walker.update(delta, this.controls, this.transitioning);
    if (this.transitioning || this.walker.isMoving) return;
    if (this.controls.justPressed("start")) {
      this.openMenu();
      return;
    }
    if (this.controls.justPressed("map")) {
      this.openWorldMap();
      return;
    }
    if (!this.controls.justPressed("a")) return;

    const character = facedCharacter(
      this.present.characters,
      this.walker.position,
      this.walker.facing,
    );
    if (character) {
      this.talkTo(character);
      return;
    }
    const setBattle = facedSetBattle(
      this.world,
      this.walker.position,
      this.walker.facing,
      this.present.setBattles,
    );
    if (setBattle) {
      this.challenge(setBattle.id);
      return;
    }
    const spot = facedGatherSpot(this.world, this.walker.position, this.walker.facing);
    if (spot) {
      this.gatherFrom(spot);
      return;
    }
    const interaction = facedInteraction(this.world, this.walker.position, this.walker.facing);
    if (!interaction) return;
    const board = this.boardBehind(interaction);
    this.dialog.open(
      this.interactionText(interaction.textKey),
      interaction.effect === "rest"
        ? () => this.rest()
        : board === null
          ? undefined
          : () => this.openTaskBoard(board),
    );
  }

  onStepFinished(position: TilePosition, terrain: Terrain): void {
    this.minimap?.show(position);
    this.recordLocation({ ...position, facing: this.walker.facing });
    this.announceArea(position);
    const warp = warpAt(this.world, position.x, position.y);
    if (warp) {
      this.fadeOutThen(() =>
        this.scene.restart({
          mapId: warp.targetMapId,
          entry: { kind: "spawn", spawn: warp.targetSpawn },
        } satisfies OverworldData),
      );
      return;
    }

    if (terrain !== "encounter" || this.world.encounterTableId === null) return;
    const battle = this.sessions.current.encounter(
      this.world.encounterTableId,
      this.area?.name ?? null,
    );
    if (battle) this.startBattle(battle);
  }

  /** Only regions get one: interiors are small, and in the dark there is nothing to map. */
  private createMinimap(): Minimap | null {
    if (this.world.dark) return null;
    const continent = continentOf(WORLD, this.world.id);
    const region = continent === undefined ? undefined : regionOf(continent, this.world.id);
    if (continent === undefined || region === undefined || region.mapId !== this.world.id) {
      return null;
    }
    const rests = this.world.interactions.filter((interaction) => interaction.effect === "rest");
    return new Minimap(this, continent.id, region, this.world.warps, rests);
  }

  private resolveEntry({ mapId, entry }: OverworldData): TilePosition & { facing: Direction } {
    if (entry.kind === "position") return entry;
    const spawn = this.world.spawns.get(entry.spawn);
    if (!spawn) throw new Error(`Map "${mapId}" has no spawn "${entry.spawn}"`);
    return spawn;
  }

  private recordLocation(position: TilePosition & { facing: Direction }): void {
    this.sessions.current.moveTo({
      mapId: this.world.id,
      x: position.x,
      y: position.y,
      facing: position.facing,
    });
  }

  private startBattle(battle: BattleState): void {
    this.transitioning = true;
    this.services.music.play(BATTLE_MUSIC);
    this.events.once(Scenes.Events.WAKE, (_systems: unknown, result: BattleReturn) =>
      this.returnFromBattle(result),
    );
    this.cameras.main.flash(ENCOUNTER_FLASH_MS, 255, 255, 255);
    this.time.delayedCall(ENCOUNTER_FLASH_MS, () =>
      this.fadeOutThen(() => {
        const data: BattleData = { battle, theme: themeOf(this.world.id) };
        this.scene.launch(SCENE_KEYS.battle, data);
        this.scene.sleep();
      }),
    );
  }

  private playRegionMusic(): void {
    this.services.music.play(musicOfTheme(themeOf(this.world.id)));
  }

  private returnFromBattle(result: BattleReturn): void {
    if (result.returnHome) {
      this.scene.restart(enterAt(this.sessions.current.data.player));
      return;
    }
    this.playRegionMusic();
    this.showWhoIsHere();
    this.transitioning = false;
    this.cameras.main.fadeIn(FADE_MS);
  }

  /** The creature has its say, one message at a time, and then the battle starts. */
  private challenge(setBattleId: string): void {
    this.hideBanner();
    this.say(setBattleText(setBattleId).challenge, () => this.fightSetBattle(setBattleId));
  }

  private fightSetBattle(setBattleId: string): void {
    const battle = this.sessions.current.startSetBattle(setBattleId);
    if (battle.ok) this.startBattle(battle.value);
    else if (battle.error === "teamWornOut") this.dialog.open(t().overworld.tooWornOutToFace);
    else this.showWhoIsHere();
  }

  private showGatherSpots(): void {
    const session = this.sessions.current;
    this.spots.refresh((spot) => session.isSpotReady(spot));
  }

  /** Takes what the spot offers, then says what was found and what the player learned. */
  private gatherFrom(spot: MapGatherSpot): void {
    this.hideBanner();
    const node = getGatherNode(spot.nodeId);
    const name = gatherSpotName(spot.nodeId);
    const gathered = this.sessions.current.gather(spot);
    this.showGatherSpots();
    this.showWhoIsHere();
    if (!gathered.ok) {
      if (gathered.error !== "regrowing") this.services.sounds.play("denied");
      const messages = t().overworld.gather;
      switch (gathered.error) {
        case "regrowing":
          this.dialog.open(messages.regrowing[node.profession]);
          return;
        case "skillTooLow":
          this.dialog.open(messages.skillTooLow(name, professionName(node.profession), node.level));
          return;
        case "bagFull":
          this.dialog.open(messages.bagFull(itemName(node.yield.itemId)));
          return;
      }
    }
    this.services.sounds.play(node.profession === "digging" ? "dig" : "gather");
    const { items, levelBefore, levelAfter, needsMaster, questAdvanced, fossil } = gathered.value;
    const lines = [t().overworld.gather.took(name, itemList(items))];
    if (fossil !== null) {
      const species = getSpecies(fossil.speciesId).name;
      lines.push(
        fossil.isNew
          ? t().overworld.gather.newFossil(species)
          : t().overworld.gather.knownFossil(species),
      );
    }
    if (levelAfter > levelBefore) {
      const profession = professionName(node.profession);
      lines.push(t().overworld.gather.levelUp(profession, levelAfter));
      if (needsMaster) lines.push(t().overworld.gather.needsMaster(profession));
    }
    this.say(lines, () => {
      if (questAdvanced) this.showBanner(t().quests.placeReached);
    });
  }

  /** Shows messages one after the other, then calls `done`. */
  private say(lines: readonly string[], done: () => void): void {
    const sayFrom = (index: number): void => {
      const line = lines[index];
      if (line === undefined) done();
      else this.dialog.open(line, () => sayFrom(index + 1));
    };
    sayFrom(0);
  }

  /** Brings the characters and waiting creatures in line with how far the story has gone. */
  private showWhoIsHere(): void {
    const session = this.sessions.current;
    this.present = {
      characters: session.presentCharacters(this.world.characters),
      setBattles: session.waitingSetBattles(),
    };
    this.cast.show(this.present.characters, (id) => questMarker(session.questTalk(id), id));
    this.creatures.show(this.present.setBattles);
  }

  private interactionText(key: string): string {
    const text = signText(key);
    if (text === undefined) throw new Error(`Map "${this.world.id}" uses unknown text "${key}"`);
    return text;
  }

  private talkTo(character: MapCharacter): void {
    this.hideBanner();
    this.cast.turn(character, opposite(this.walker.facing));
    this.events.once(Scenes.Events.RESUME, () => {
      this.cast.turn(character, character.facing);
      this.showWhoIsHere();
    });
    const data: ConversationData = { characterId: character.id };
    this.scene.launch(SCENE_KEYS.conversation, data);
    this.scene.pause();
  }

  private openMenu(): void {
    // Pausing would freeze the banner's fade halfway, so drop it instead.
    this.hideBanner();
    // Crafting, using items or reordering the team can settle a quest that asks to bring something.
    this.events.once(Scenes.Events.RESUME, () => this.showWhoIsHere());
    this.scene.launch(SCENE_KEYS.menu, START_MENU);
    this.scene.pause();
  }

  /** The day's tasks a sign also carries, when it is a camp's board and something lives nearby. */
  private boardBehind(interaction: Interaction): TaskBoardData | null {
    const { id: mapId, encounterTableId } = this.world;
    if (encounterTableId === null || !isTaskBoard(interaction.textKey)) return null;
    const tasks = this.sessions.current.dailyBoard(mapId, encounterTableId);
    return tasks.length === 0 ? null : { mapId, encounterTableId, returnTo: SCENE_KEYS.overworld };
  }

  private openTaskBoard(data: TaskBoardData): void {
    this.hideBanner();
    this.scene.launch(SCENE_KEYS.taskBoard, data);
    this.scene.pause();
  }

  private openWorldMap(): void {
    this.hideBanner();
    const data: WorldMapData = { returnTo: "overworld" };
    this.scene.launch(SCENE_KEYS.worldMap, data);
    this.scene.pause();
  }

  private rest(): void {
    this.transitioning = true;
    this.cameras.main.fadeOut(REST_FADE_MS);
    this.cameras.main.once(Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => {
      this.sessions.current.restParty();
      this.cameras.main.fadeIn(REST_FADE_MS);
      this.dialog.open(t().overworld.rested, () => {
        this.transitioning = false;
        this.openShelter();
      });
    });
  }

  /** Storage and linking are only offered at shelters, once the team has rested. */
  private openShelter(): void {
    this.events.once(Scenes.Events.RESUME, () => this.showWhoIsHere());
    const { x, y } = this.walker.position;
    const data: StartMenuData = {
      shelter: { mapId: this.world.id, x, y, facing: this.walker.facing },
    };
    this.scene.launch(SCENE_KEYS.menu, data);
    this.scene.pause();
  }

  private fadeOutThen(next: () => void): void {
    this.transitioning = true;
    this.cameras.main.fadeOut(FADE_MS);
    this.cameras.main.once(Cameras.Scene2D.Events.FADE_OUT_COMPLETE, next);
  }

  private createLayers(tilemap: Tilemaps.Tilemap): {
    readonly legCovers: LegCovers;
    readonly lights: readonly LightSource[];
  } {
    const tileset = tilemap.addTilesetImage(TILESET.name, ASSETS.tileset.key);
    if (!tileset) throw new Error(`Tileset "${TILESET.name}" missing from map`);
    const groundLayers: Tilemaps.Tile[][][] = [];
    for (const layer of tilemap.layers) {
      const overhead = isOverhead(layer);
      if (!overhead) groundLayers.push(layer.data);
      tilemap
        .createLayer(layer.name, tileset)
        ?.setDepth(overhead ? LAYER_DEPTH.overhead : LAYER_DEPTH.ground);
    }
    return {
      legCovers: legCoversFor(groundLayers, tileset.firstgid, tilemap.width, tilemap.height),
      lights: lightSourcesIn(
        tilemap.layers.map((layer) => layer.data),
        tileset.firstgid,
      ),
    };
  }

  /** Maps smaller than the view are centred; larger ones scroll, clamped to their edges. */
  private fitCamera(tilemap: Tilemaps.Tilemap): void {
    const { width, height } = this.scale;
    const axis = (mapSize: number, viewSize: number) =>
      mapSize >= viewSize
        ? { offset: 0, size: mapSize }
        : { offset: -Math.floor((viewSize - mapSize) / 2), size: viewSize };
    const x = axis(tilemap.widthInPixels, width);
    const y = axis(tilemap.heightInPixels, height);
    // Followed point is the feet; offset so the camera centres on the player's tile instead.
    const feetBelowTileCentre = FEET_IN_TILE.y - TILESET.tileSize / 2;

    this.cameras.main
      .setSize(width, height)
      .setBounds(x.offset, y.offset, x.size, y.size)
      .setFollowOffset(0, feetBelowTileCentre);
  }

  /** Like crossing into a named place in a big world: announce it once, on the way in. */
  private announceArea(position: TilePosition): void {
    const area = areaAt(this.world, position.x, position.y);
    if (area === this.area) return;
    this.area = area;
    this.sessions.current.standIn(area?.name ?? null);
    if (area === undefined) return;
    const advanced = this.sessions.current.enterArea(area.name);
    this.showBanner(area.name, advanced ? t().quests.placeReached : null);
  }

  /** The levels of the wild creatures living here, or `null` where none do. */
  private wildLevels(): string | null {
    const id = this.world.encounterTableId;
    const table = id === null ? undefined : catalog.encounterTable(id);
    const range = table === undefined ? null : levelRange(table);
    return range === null ? null : t().worldMap.levels(range.min, range.max);
  }

  private showBanner(title: string, detail: string | null = null): void {
    this.hideBanner();
    const lines = [addText(this, 18, 16, title)];
    if (detail !== null) lines.push(addText(this, 18, 16 + FONT_LAYOUT.lineHeight, detail));
    const width = Math.ceil(Math.max(...lines.map((line) => line.width))) + 24;
    const height = 32 + (lines.length - 1) * FONT_LAYOUT.lineHeight;
    const panel = addWindow(this, 6, 6, width, height);
    const banner = this.add
      .container(0, 0, [panel, ...lines])
      .setScrollFactor(0)
      .setDepth(BANNER_DEPTH);
    this.banner = banner;
    this.tweens.add({
      targets: banner,
      alpha: 0,
      delay: BANNER_DURATION_MS,
      duration: BANNER_FADE_MS,
      onComplete: () => this.hideBanner(),
    });
  }

  private hideBanner(): void {
    if (this.banner === null) return;
    this.tweens.killTweensOf(this.banner);
    this.banner.destroy();
    this.banner = null;
  }
}

/** Phaser keeps Tiled layer properties as untyped data, so narrow them before reading. */
function isOverhead(layer: Tilemaps.LayerData): boolean {
  const properties: unknown = layer.properties;
  return (
    Array.isArray(properties) &&
    properties.some(
      (property: unknown) =>
        typeof property === "object" &&
        property !== null &&
        "name" in property &&
        "value" in property &&
        property.name === OVERHEAD_LAYER_PROPERTY &&
        property.value === true,
    )
  );
}

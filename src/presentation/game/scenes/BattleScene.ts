import { Cameras, Scene, type GameObjects } from "phaser";
import { catalog, getItem, getMove, getSpecies } from "@/content/catalog";
import { ITEMS } from "@/content/items";
import type { Theme } from "@/content/themes";
import {
  activeCreature,
  affordableMoves,
  canFlee,
  canSwitchTo,
  itemUseError,
  teachMove,
  type BattleAction,
  type BattleEvent,
  type BattleSide,
  type BattleState,
} from "@/domain/battle/battle";
import { MAX_MOVES, statsOf, type Creature } from "@/domain/creature/creature";
import { xpForLevel } from "@/domain/creature/experience";
import { dexStatus } from "@/domain/save/dex";
import type { SoundPlayer } from "../sounds";
import type { SessionStore } from "../SessionStore";
import { ASSETS, backdropKey, creatureKey } from "../assets";
import { BATTLE_LAYOUT } from "../battle/battleLayout";
import { CreatureHud } from "../battle/CreatureHud";
import { SCREEN_HEIGHT, SCREEN_WIDTH } from "../display";
import type { InputController } from "../input/InputController";
import { creatureFrame, stageFrame } from "../sprites/creatureFrame";
import { itemName, itemText, moveEffectName, moveName, t, typeName } from "../i18n/language";
import { creatureName } from "../text/names";
import { addText } from "../text/pixelFont";
import { Menu } from "../ui/Menu";
import { offerMove } from "../ui/offerMove";
import { addMessageBox } from "../ui/MessageBox";
import { PartyList } from "../ui/PartyList";
import { isTending } from "@/domain/item/item";
import { SceneFlow } from "../ui/SceneFlow";
import type { Typewriter } from "../ui/Typewriter";
import { addWindow } from "../ui/window";
import { YES_NO_SIZE, YesNoPanel } from "../ui/YesNoPanel";
import { FADE_MS, MAX_FRAME_DELTA_MS, SCENE_KEYS } from "./sceneKeys";
import { centreStage } from "../ui/stage";
import { DexEntryScreen } from "./menu/DexEntryScreen";

export interface BattleData {
  readonly battle: BattleState;
  readonly theme: Theme;
}

export interface BattleReturn {
  readonly returnHome: boolean;
}

type TeamMode = "replace" | "switch" | { readonly itemId: string };

const BOX = BATTLE_LAYOUT.box;
const COMMANDS_X = BOX.x + BOX.width - BATTLE_LAYOUT.commands.width;
const COMMANDS = ["fight", "bag", "team", "run"] as const;
const DEPTH = { sprites: 10, huds: 20, box: 30, panels: 40, page: 50 } as const;
const BAG_SLOTS = 8;

const frameOf = (creature: Creature): number => creatureFrame(creature.speciesId, creature.level);

/**
 * Turn-based wild battle. The flow is written as async steps; `update` drives whichever step
 * is currently waiting (typing text, a menu, a tween), so input stays frame-synchronous.
 */
export class BattleScene extends Scene {
  private state!: BattleState;
  private shownIndex = 0;
  private flow!: SceneFlow;
  private sprites!: Record<BattleSide, GameObjects.Sprite>;
  private huds!: Record<BattleSide, CreatureHud>;
  private typewriter!: Typewriter;
  private commandPanel!: GameObjects.Container;
  private commandMenu!: Menu;
  private movePanel!: GameObjects.Container;
  private moveMenu!: Menu;
  private moveInfo!: GameObjects.BitmapText;
  private bagPanel!: GameObjects.Container;
  private bagMenu!: Menu;
  private team!: PartyList;
  private yesNo!: YesNoPanel;
  private dexEntry!: DexEntryScreen;

  constructor(
    private readonly controls: InputController,
    private readonly sessions: SessionStore,
    private readonly sounds: SoundPlayer,
  ) {
    super(SCENE_KEYS.battle);
  }

  create(data: BattleData): void {
    centreStage(this);
    this.flow = new SceneFlow(this, this.controls, this.sounds);
    this.state = data.battle;
    this.shownIndex = data.battle.activeIndex;

    this.add
      .image(SCREEN_WIDTH / 2, SCREEN_HEIGHT / 2, backdropKey(data.theme))
      .setOrigin(0.5, 0.5);
    this.createSprites();
    this.huds = {
      wild: new CreatureHud(this, BATTLE_LAYOUT.wild.hud.x, BATTLE_LAYOUT.wild.hud.y, "wild"),
      player: new CreatureHud(
        this,
        BATTLE_LAYOUT.player.hud.x,
        BATTLE_LAYOUT.player.hud.y,
        "player",
      ),
    };
    for (const hud of Object.values(this.huds))
      hud.container.setDepth(DEPTH.huds).setVisible(false);
    this.createMessageBox();
    this.createCommandPanel();
    this.createMovePanel();
    this.createBagPanel();
    this.createTeamPanel();
    this.createYesNoPanel();
    this.dexEntry = new DexEntryScreen(
      { scene: this, flow: this.flow, controls: this.controls },
      DEPTH.page,
    );

    this.cameras.main.fadeIn(FADE_MS);
    this.run().catch(reportError);
  }

  override update(_time: number, rawDelta: number): void {
    this.flow.update(Math.min(rawDelta, MAX_FRAME_DELTA_MS));
  }

  private async run(): Promise<void> {
    await this.intro();
    while (this.state.phase !== "ended") {
      const action =
        this.state.phase === "replace" ? await this.chooseReplacement() : await this.chooseAction();
      const result = this.sessions.current.playTurn(this.state, action);
      if (!result.ok) throw new Error(`Battle rejected "${action.kind}": ${result.error}`);
      const before = this.state;
      this.state = result.value.state;
      await this.play(result.value.events, before);
    }
    await this.conclude();
  }

  private async intro(): Promise<void> {
    const { wild, player } = this.sprites;
    const wildX = wild.x;
    // Start just past the right edge of the view, which may be wider than the stage.
    wild.setX((SCREEN_WIDTH + this.scale.width) / 2 + 80);
    player.setVisible(false);
    await this.flow.tween({ targets: wild, x: wildX, duration: 500, ease: "Cubic.Out" });
    const { dex } = this.sessions.current.data;
    this.huds.wild.show(this.state.wild, dexStatus(dex, this.state.wild.speciesId) === "caught");
    this.huds.wild.container.setVisible(true);
    const name = creatureName(this.state.wild);
    await this.say(
      this.state.setBattleId === null
        ? t().battle.wildAppears(name)
        : t().battle.standsItsGround(name),
    );
    await this.sendOut(activeCreature(this.state));
  }

  private async sendOut(creature: Creature): Promise<void> {
    const sprite = this.sprites.player;
    const x = BATTLE_LAYOUT.player.pad.x;
    sprite.setTexture(creatureKey(creature.speciesId), frameOf(creature));
    sprite
      .setPosition(-80, BATTLE_LAYOUT.player.pad.y + 6)
      .setAlpha(1)
      .setVisible(true);
    this.huds.player.show(creature);
    this.huds.player.container.setVisible(true);
    await Promise.all([
      this.flow.tween({ targets: sprite, x, duration: 400, ease: "Cubic.Out" }),
      this.say(t().battle.goOut(creatureName(creature))),
    ]);
  }

  private async recall(creature: Creature): Promise<void> {
    await this.say(t().battle.comeBack(creatureName(creature)));
    await this.flow.tween({
      targets: this.sprites.player,
      x: -80,
      duration: 300,
      ease: "Cubic.In",
    });
  }

  private async chooseAction(): Promise<BattleAction> {
    const active = activeCreature(this.state);
    for (;;) {
      this.typewriter.showInstantly(t().battle.whatWillDo(creatureName(active)));
      this.commandPanel.setVisible(true);
      const command = await this.flow.choose(this.commandMenu, false);
      this.commandPanel.setVisible(false);
      const action = await this.resolveCommand(command ?? 0, active);
      if (action) return action;
    }
  }

  private async resolveCommand(command: number, active: Creature): Promise<BattleAction | null> {
    switch (COMMANDS[command]) {
      case "fight":
        return this.chooseMove(active);
      case "bag":
        return this.chooseItem();
      case "team": {
        const index = await this.chooseTeamMember("switch");
        return index === null ? null : { kind: "switch", partyIndex: index };
      }
      default:
        if (canFlee(this.state)) return { kind: "run" };
        await this.say(t().battle.cannotFlee);
        return null;
    }
  }

  private async chooseMove(active: Creature): Promise<BattleAction | null> {
    if (affordableMoves(active, catalog).length === 0) {
      await this.say(t().battle.tooTiredForMoves(creatureName(active)));
      return { kind: "fight", moveId: catalog.exhaustedMoveId };
    }
    this.moveMenu.setItems(
      active.moves.map(moveName),
      active.moves.map((id) => getMove(id).staminaCost <= active.stamina),
    );
    const describe = () => {
      const move = getMove(active.moves[this.moveMenu.index] ?? "");
      const type = move.type === null ? t().battle.typeless : typeName(move.type);
      this.moveInfo.setText(
        t().battle.moveInfo(
          move.staminaCost,
          active.stamina,
          type,
          move.power,
          moveEffectName(move.id),
        ),
      );
    };
    describe();
    this.movePanel.setVisible(true);
    try {
      for (;;) {
        const index = await this.flow.choose(this.moveMenu, true, describe);
        if (index === null) return null;
        const moveId = active.moves[index];
        if (moveId !== undefined && this.moveMenu.isEnabled(index))
          return { kind: "fight", moveId };
        this.moveInfo.setText(t().battle.notEnoughStamina);
      }
    } finally {
      this.movePanel.setVisible(false);
    }
  }

  private async chooseItem(): Promise<BattleAction | null> {
    const owned = ITEMS.filter(
      (item) =>
        (item.effect.kind === "lure" || isTending(item.effect)) &&
        (this.state.inventory[item.id] ?? 0) > 0,
    );
    if (owned.length === 0) {
      await this.say(t().battle.bagEmpty);
      return null;
    }
    this.bagMenu.setItems(
      owned.map((item) => `${itemName(item.id)} x${this.state.inventory[item.id] ?? 0}`),
    );
    const describe = () =>
      this.typewriter.showInstantly(itemText(owned[this.bagMenu.index]?.id ?? "").description);

    for (;;) {
      describe();
      this.bagPanel.setVisible(true);
      const index = await this.flow.choose(this.bagMenu, true, describe);
      this.bagPanel.setVisible(false);
      const item = index === null ? undefined : owned[index];
      if (item === undefined) return null;
      if (item.effect.kind === "lure") return { kind: "item", itemId: item.id, targetIndex: null };
      const target = await this.chooseTeamMember({ itemId: item.id });
      if (target !== null) return { kind: "item", itemId: item.id, targetIndex: target };
    }
  }

  private async chooseReplacement(): Promise<BattleAction> {
    const index = await this.chooseTeamMember("replace");
    if (index === null) throw new Error("A replacement cannot be cancelled");
    return { kind: "switch", partyIndex: index };
  }

  private async chooseTeamMember(mode: TeamMode): Promise<number | null> {
    this.team.show(this.state.party, (creature) => this.maxHp(creature));
    this.team.menu.select(mode === "replace" ? 0 : this.state.activeIndex);
    const prompt =
      mode === "replace"
        ? t().battle.whoNext
        : mode === "switch"
          ? t().battle.whoStepsIn
          : t().battle.useOnWhom(itemName(mode.itemId));
    this.typewriter.showInstantly(prompt);
    this.team.container.setVisible(true);
    try {
      for (;;) {
        const index = await this.flow.choose(this.team.menu, mode !== "replace");
        if (index === null) return null;
        const problem = this.teamChoiceProblem(mode, index);
        if (problem === null) return index;
        this.typewriter.showInstantly(problem);
      }
    } finally {
      this.team.container.setVisible(false);
    }
  }

  private teamChoiceProblem(mode: TeamMode, index: number): string | null {
    const creature = this.state.party[index];
    if (creature === undefined) return t().battle.nobodyThere;
    if (typeof mode === "object") {
      return itemUseError(this.state, mode.itemId, index, catalog) === null
        ? null
        : t().common.noEffect;
    }
    if (canSwitchTo(this.state, index)) return null;
    return index === this.state.activeIndex
      ? t().battle.alreadyOut(creatureName(creature))
      : t().battle.tooWornOut(creatureName(creature));
  }

  private async play(events: readonly BattleEvent[], before: BattleState): Promise<void> {
    for (const event of events) {
      switch (event.kind) {
        case "switched": {
          const shown = before.party[this.shownIndex];
          if (shown !== undefined && shown.hp > 0) await this.recall(this.huds.player.current);
          this.shownIndex = event.partyIndex;
          const incoming = before.party[event.partyIndex];
          if (incoming === undefined) throw new Error(`No party member ${event.partyIndex}`);
          await this.sendOut(incoming);
          break;
        }
        case "moveUsed":
          if (event.exhausted) await this.say(t().battle.outOfStamina(this.nameOf(event.side)));
          if (event.side === "player") this.huds.player.setStamina(event.stamina);
          await this.say(t().battle.usedMove(this.nameOf(event.side), moveName(event.moveId)));
          await this.lunge(event.side);
          break;
        case "missed":
          await this.say(t().battle.missed);
          break;
        case "damaged":
          this.sounds.play("hit");
          await this.blink(this.sprites[event.side]);
          await this.drainHp(event.side, event.hp);
          if (event.critical) await this.say(t().battle.critical);
          if (event.effectiveness > 1) await this.say(t().battle.superEffective);
          else if (event.effectiveness < 1) await this.say(t().battle.notVeryEffective);
          break;
        case "recoiled":
          await this.blink(this.sprites[event.side]);
          await this.drainHp(event.side, event.hp);
          await this.say(t().battle.recoiled(this.nameOf(event.side)));
          break;
        case "drained":
          await this.drainHp(event.side, event.hp);
          await this.say(t().battle.drained(this.nameOf(event.side), event.amount));
          break;
        case "winded":
          if (event.side === "player") this.huds.player.setStamina(event.stamina);
          await this.say(t().battle.winded(this.nameOf(event.side)));
          break;
        case "collapsed":
          await this.flow.tween({
            targets: this.sprites[event.side],
            y: this.sprites[event.side].y + 40,
            alpha: 0,
            duration: 350,
          });
          if (event.side === "wild") this.sounds.play("victory");
          await this.say(t().battle.collapsed(this.nameOf(event.side)));
          break;
        case "staminaRecovered":
          if (event.side === "player") this.huds.player.setStamina(event.stamina);
          break;
        case "itemUsed":
          if (getItem(event.itemId).effect.kind === "lure") {
            await this.say(t().battle.threwLure(itemName(event.itemId)));
          } else {
            await this.say(t().battle.usedItem(itemName(event.itemId)));
          }
          break;
        case "healed":
          if (event.partyIndex === this.shownIndex) await this.drainHp("player", event.hp);
          await this.say(
            t().battle.recoveredHp(creatureName(this.partyMember(event.partyIndex)), event.amount),
          );
          break;
        case "revived":
          await this.say(
            t().battle.revived(creatureName(this.partyMember(event.partyIndex)), event.hp),
          );
          break;
        case "staminaRestored":
          if (event.partyIndex === this.shownIndex) this.huds.player.setStamina(event.stamina);
          await this.say(
            t().battle.regainedSp(creatureName(this.partyMember(event.partyIndex)), event.amount),
          );
          break;
        case "catchAttempt":
          await this.throwLure(event.wobbles, event.caught);
          break;
        case "fleeAttempt":
          await this.say(event.escaped ? t().battle.escaped : t().battle.noEscape);
          break;
        case "experience":
          await this.gainExperience(event);
          break;
        case "ended":
          break;
      }
    }
  }

  private async gainExperience(event: Extract<BattleEvent, { kind: "experience" }>): Promise<void> {
    const name = creatureName(event.after);
    const shown = event.partyIndex === this.shownIndex;
    await this.say(t().battle.gainedXp(name, event.amount));
    let xp = event.before.xp;
    for (const growth of event.growth) {
      switch (growth.kind) {
        case "levelUp":
          if (shown) {
            await this.fillXp(xp, xpForLevel(growth.level));
            this.huds.player.setLevel(growth.level);
          }
          xp = xpForLevel(growth.level);
          this.sounds.play("levelUp");
          await this.say(t().battle.levelUp(name, growth.level));
          break;
        case "stageChanged":
          if (shown) this.sprites.player.setFrame(stageFrame(growth.stage));
          await this.say(t().battle.grewInto(name, growth.stage));
          break;
        case "moveLearned":
          await this.say(t().battle.learned(name, moveName(growth.moveId)));
          break;
        case "moveOffered":
          await this.offerMove(event.partyIndex, growth.moveId);
          break;
      }
    }
    if (shown) {
      await this.fillXp(xp, event.after.xp);
      this.huds.player.show(this.partyMember(event.partyIndex));
    }
  }

  private offerMove(partyIndex: number, moveId: string): Promise<void> {
    return offerMove(
      {
        say: (text) => this.say(text),
        askYesNo: (question) => this.askYesNo(question),
        chooseForgotten: async (moves, prompt) => {
          this.moveMenu.setItems(moves.map(moveName));
          this.moveInfo.setText(prompt);
          this.movePanel.setVisible(true);
          const slot = await this.flow.choose(this.moveMenu, true);
          this.movePanel.setVisible(false);
          return slot;
        },
        knownMoves: () => this.partyMember(partyIndex).moves,
        teach: (slot) => {
          this.state = teachMove(this.state, partyIndex, slot, moveId);
        },
      },
      creatureName(this.partyMember(partyIndex)),
      moveId,
    );
  }

  private async askYesNo(question: string): Promise<boolean> {
    this.typewriter.showInstantly(question);
    return this.yesNo.ask(this.flow);
  }

  private async throwLure(wobbles: number, caught: boolean): Promise<void> {
    const target = this.sprites.wild;
    const restY = BATTLE_LAYOUT.wild.pad.y - 10;
    const lure = this.add
      .image(this.sprites.player.x, this.sprites.player.y - 60, ASSETS.lure.key)
      .setDepth(DEPTH.sprites + 1);
    const from = { x: lure.x, y: lure.y };
    const to = { x: target.x, y: target.y - 50 };
    const flight = { t: 0 };
    await this.flow.tween({
      targets: flight,
      t: 1,
      duration: 500,
      onUpdate: () => {
        lure.setPosition(
          Math.round(from.x + (to.x - from.x) * flight.t),
          Math.round(from.y + (to.y - from.y) * flight.t - Math.sin(Math.PI * flight.t) * 70),
        );
      },
    });
    await this.flow.tween({ targets: target, scale: 0, alpha: 0, duration: 200 });
    await this.flow.tween({ targets: lure, y: restY, duration: 300, ease: "Bounce.Out" });

    for (let i = 0; i < wobbles; i += 1) {
      await this.flow.wait(300);
      await this.flow.tween({ targets: lure, angle: 20, duration: 90, yoyo: true });
      await this.flow.tween({ targets: lure, angle: -20, duration: 90, yoyo: true });
    }
    await this.flow.wait(300);

    if (caught) {
      lure.setTint(0xfff0a0);
      this.sounds.play("catch");
      await this.say(t().battle.tamed(creatureName(this.state.wild)));
      return;
    }
    lure.destroy();
    await this.flow.tween({ targets: target, scale: 1, alpha: 1, duration: 200 });
    await this.say(
      wobbles === 0 ? t().battle.shookOff(creatureName(this.state.wild)) : t().battle.brokeFree,
    );
  }

  private async conclude(): Promise<void> {
    const wildName = creatureName(this.state.wild);
    const species = getSpecies(this.state.wild.speciesId);
    const firstOfItsKind = dexStatus(this.sessions.current.data.dex, species.id) !== "caught";
    const conclusion = this.sessions.current.finishBattle(this.state);
    switch (conclusion.caughtTo) {
      case "party":
        await this.say(t().battle.joinedTeam(wildName));
        break;
      case "storage":
        await this.say(t().battle.sentToStorage(wildName));
        break;
      case "released":
        await this.say(t().battle.released(wildName));
        break;
      case null:
        break;
    }
    if (conclusion.outcome === "caught" && firstOfItsKind) {
      await this.say(t().battle.newDexPage(species.name));
      await this.dexEntry.open(species, "caught");
    }
    if (conclusion.prize > 0) await this.say(t().battle.prize(t().number(conclusion.prize)));
    if (conclusion.outcome === "lost") {
      await this.say(t().battle.teamWornOut);
      const linked = this.sessions.current.data.linkedRest !== null;
      await this.say(linked ? t().battle.hurryToShelter : t().battle.hurryHome);
    }

    await new Promise<void>((resolve) => {
      this.cameras.main.fadeOut(FADE_MS);
      this.cameras.main.once(Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => resolve());
    });
    const result: BattleReturn = { returnHome: conclusion.outcome === "lost" };
    this.scene.wake(SCENE_KEYS.overworld, result);
    this.scene.stop();
  }

  private nameOf(side: BattleSide): string {
    return side === "wild"
      ? t().battle.wildName(creatureName(this.state.wild))
      : creatureName(this.huds.player.current);
  }

  private partyMember(index: number): Creature {
    const creature = this.state.party[index];
    if (creature === undefined) throw new Error(`No party member ${index}`);
    return creature;
  }

  private maxHp(creature: Creature): number {
    return statsOf(creature, getSpecies(creature.speciesId)).hp;
  }

  private async lunge(side: BattleSide): Promise<void> {
    const sprite = this.sprites[side];
    const direction = side === "player" ? 1 : -1;
    await this.flow.tween({
      targets: sprite,
      x: sprite.x + 16 * direction,
      duration: 90,
      yoyo: true,
    });
  }

  private async blink(sprite: GameObjects.Sprite): Promise<void> {
    await this.flow.tween({ targets: sprite, alpha: 0, duration: 60, yoyo: true, repeat: 2 });
    sprite.setAlpha(1);
  }

  private async drainHp(side: BattleSide, target: number): Promise<void> {
    const hud = this.huds[side];
    const counter = { hp: hud.current.hp };
    const duration = Math.min(800, 200 + Math.abs(target - counter.hp) * 20);
    await this.flow.tween({
      targets: counter,
      hp: target,
      duration,
      onUpdate: () => hud.setHp(Math.round(counter.hp)),
    });
    hud.setHp(target);
  }

  private async fillXp(from: number, to: number): Promise<void> {
    if (to <= from) return;
    const counter = { xp: from };
    await this.flow.tween({
      targets: counter,
      xp: to,
      duration: 600,
      onUpdate: () => this.huds.player.setXp(Math.round(counter.xp)),
    });
    this.huds.player.setXp(to);
  }

  private say(text: string): Promise<void> {
    return this.flow.say(this.typewriter, text);
  }

  private createSprites(): void {
    const { wild, player } = BATTLE_LAYOUT;
    const active = activeCreature(this.state);
    this.sprites = {
      wild: this.add
        .sprite(
          wild.pad.x,
          wild.pad.y + 6,
          creatureKey(this.state.wild.speciesId),
          frameOf(this.state.wild),
        )
        .setOrigin(0.5, 1),
      player: this.add
        .sprite(player.pad.x, player.pad.y + 6, creatureKey(active.speciesId), frameOf(active))
        .setOrigin(0.5, 1)
        .setFlipX(true),
    };
    for (const sprite of Object.values(this.sprites)) sprite.setDepth(DEPTH.sprites);
  }

  private createMessageBox(): void {
    const box = addMessageBox(this, BOX);
    box.container.setDepth(DEPTH.box);
    this.typewriter = box.typewriter;
  }

  private panel(
    x: number,
    y: number,
    width: number,
    height: number,
    parts: GameObjects.GameObject[],
  ) {
    return this.add
      .container(0, 0, [addWindow(this, x, y, width, height), ...parts])
      .setDepth(DEPTH.panels)
      .setVisible(false);
  }

  private createCommandPanel(): void {
    this.commandMenu = new Menu(this, {
      x: COMMANDS_X + 24,
      y: BOX.y + 22,
      columns: 2,
      columnWidth: 100,
      rowHeight: 30,
      capacity: COMMANDS.length,
    });
    this.commandMenu.setItems(COMMANDS.map((command) => t().battle.commands[command]));
    this.commandPanel = this.panel(COMMANDS_X, BOX.y, BATTLE_LAYOUT.commands.width, BOX.height, [
      ...this.commandMenu.objects,
    ]);
  }

  private createMovePanel(): void {
    const listWidth = BOX.width - BATTLE_LAYOUT.commands.width;
    this.moveMenu = new Menu(this, {
      x: BOX.x + 20,
      y: BOX.y + 22,
      columns: 2,
      columnWidth: 186,
      rowHeight: 30,
      capacity: MAX_MOVES,
    });
    this.moveInfo = addText(this, COMMANDS_X + 18, BOX.y + 16, "");
    this.movePanel = this.add
      .container(0, 0, [
        addWindow(this, BOX.x, BOX.y, listWidth, BOX.height),
        addWindow(this, COMMANDS_X, BOX.y, BATTLE_LAYOUT.commands.width, BOX.height),
        ...this.moveMenu.objects,
        this.moveInfo,
      ])
      .setDepth(DEPTH.panels)
      .setVisible(false);
  }

  private createBagPanel(): void {
    const x = 330;
    const y = 10;
    this.bagMenu = new Menu(this, {
      x: x + 20,
      y: y + 40,
      columns: 1,
      columnWidth: 0,
      rowHeight: 24,
      capacity: BAG_SLOTS,
    });
    this.bagPanel = this.panel(x, y, 304, 258, [
      addText(this, x + 20, y + 14, t().battle.bagTitle),
      ...this.bagMenu.objects,
    ]);
  }

  private createTeamPanel(): void {
    this.team = new PartyList(this, 6, 6, BOX.width);
    this.team.container.setDepth(DEPTH.panels).setVisible(false);
  }

  private createYesNoPanel(): void {
    const x = BOX.x + BOX.width - YES_NO_SIZE.width;
    const y = BOX.y - YES_NO_SIZE.height - 4;
    this.yesNo = new YesNoPanel(this, x, y);
    this.yesNo.container.setDepth(DEPTH.panels);
  }
}

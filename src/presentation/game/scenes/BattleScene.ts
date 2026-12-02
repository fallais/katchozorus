import { Cameras, Scene, type GameObjects, type Types } from "phaser";
import { catalog, getItem, getMove, getSpecies } from "@/content/catalog";
import { CREATURE_TYPE_NAMES } from "@/content/creatureTypes";
import { ITEMS } from "@/content/items";
import {
  activeCreature,
  affordableMoves,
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
import { stageAt, type GrowthStage } from "@/domain/creature/species";
import type { SessionStore } from "../SessionStore";
import { ASSETS, creatureKey } from "../assets";
import { BATTLE_LAYOUT } from "../battle/battleLayout";
import { CreatureHud } from "../battle/CreatureHud";
import { SCREEN_WIDTH } from "../display";
import type { InputController } from "../input/InputController";
import { CREATURE_SHEET } from "../sprites/sheetLayouts";
import { CONTINUE_GLYPH, FONT_LAYOUT } from "../text/fontLayout";
import { creatureName, itemName, moveName } from "../text/names";
import { addText } from "../text/pixelFont";
import { Bar, HP_COLOR } from "../ui/Bar";
import { Menu } from "../ui/Menu";
import { Typewriter } from "../ui/Typewriter";
import { addWindow } from "../ui/window";
import { FADE_MS, MAX_FRAME_DELTA_MS, SCENE_KEYS } from "./sceneKeys";

export interface BattleData {
  readonly battle: BattleState;
}

export interface BattleReturn {
  readonly returnHome: boolean;
}

type TeamMode = "replace" | "switch" | { readonly itemId: string };

const BOX = BATTLE_LAYOUT.box;
const COMMANDS_X = BOX.x + BOX.width - BATTLE_LAYOUT.commands.width;
const TEXT_X = BOX.x + 18;
const LINE_GAP = 18;
const MAX_CHARS = Math.floor((BOX.width - 36) / FONT_LAYOUT.cellWidth);
const COMMANDS = ["Fight", "Bag", "Team", "Run"] as const;
const DEPTH = { sprites: 10, huds: 20, box: 30, panels: 40 } as const;
const TEAM_ROW = 40;
const PARTY_SLOTS = 6;
const BAG_SLOTS = 8;

const stageFrame = (creature: Creature): number =>
  CREATURE_SHEET.stages.indexOf(stageAt(getSpecies(creature.speciesId), creature.level).stage);

const STAGE_NAMES: Readonly<Record<GrowthStage, string>> = {
  hatchling: "a hatchling",
  juvenile: "a juvenile",
  adult: "an adult",
};

/**
 * Turn-based wild battle. The flow is written as async steps; `update` drives whichever step
 * is currently waiting (typing text, a menu, a tween), so input stays frame-synchronous.
 */
export class BattleScene extends Scene {
  private state!: BattleState;
  private shownIndex = 0;
  private pending: ((delta: number) => boolean) | null = null;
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
  private teamPanel!: GameObjects.Container;
  private teamMenu!: Menu;
  private teamBars!: Bar[];
  private teamHp!: GameObjects.BitmapText[];
  private yesNoPanel!: GameObjects.Container;
  private yesNoMenu!: Menu;

  constructor(
    private readonly controls: InputController,
    private readonly sessions: SessionStore,
  ) {
    super(SCENE_KEYS.battle);
  }

  create(data: BattleData): void {
    this.pending = null;
    this.state = data.battle;
    this.shownIndex = data.battle.activeIndex;

    this.add.image(0, 0, ASSETS.battleMeadow.key).setOrigin(0, 0);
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

    this.cameras.main.fadeIn(FADE_MS);
    this.run().catch(reportError);
  }

  override update(_time: number, rawDelta: number): void {
    this.pending?.(Math.min(rawDelta, MAX_FRAME_DELTA_MS));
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
    wild.setX(SCREEN_WIDTH + 80);
    player.setVisible(false);
    await this.tween({ targets: wild, x: wildX, duration: 500, ease: "Cubic.Out" });
    this.huds.wild.show(this.state.wild);
    this.huds.wild.container.setVisible(true);
    await this.say(`A wild ${creatureName(this.state.wild)} leaps out of the grass!`);
    await this.sendOut(activeCreature(this.state));
  }

  private async sendOut(creature: Creature): Promise<void> {
    const sprite = this.sprites.player;
    const x = BATTLE_LAYOUT.player.pad.x;
    sprite.setTexture(creatureKey(creature.speciesId), stageFrame(creature));
    sprite
      .setPosition(-80, BATTLE_LAYOUT.player.pad.y + 6)
      .setAlpha(1)
      .setVisible(true);
    this.huds.player.show(creature);
    this.huds.player.container.setVisible(true);
    await Promise.all([
      this.tween({ targets: sprite, x, duration: 400, ease: "Cubic.Out" }),
      this.say(`Go, ${creatureName(creature)}!`),
    ]);
  }

  private async recall(creature: Creature): Promise<void> {
    await this.say(`Come back, ${creatureName(creature)}!`);
    await this.tween({ targets: this.sprites.player, x: -80, duration: 300, ease: "Cubic.In" });
  }

  private async chooseAction(): Promise<BattleAction> {
    const active = activeCreature(this.state);
    for (;;) {
      this.typewriter.showInstantly(`What will ${creatureName(active)} do?`);
      this.commandPanel.setVisible(true);
      const command = await this.choose(this.commandMenu, false);
      this.commandPanel.setVisible(false);
      const action = await this.resolveCommand(command ?? 0, active);
      if (action) return action;
    }
  }

  private async resolveCommand(command: number, active: Creature): Promise<BattleAction | null> {
    switch (COMMANDS[command]) {
      case "Fight":
        return this.chooseMove(active);
      case "Bag":
        return this.chooseItem();
      case "Team": {
        const index = await this.chooseTeamMember("switch");
        return index === null ? null : { kind: "switch", partyIndex: index };
      }
      default:
        return { kind: "run" };
    }
  }

  private async chooseMove(active: Creature): Promise<BattleAction | null> {
    if (affordableMoves(active, catalog).length === 0) {
      await this.say(`${creatureName(active)} is too tired for any of its moves!`);
      return { kind: "fight", moveId: catalog.exhaustedMoveId };
    }
    this.moveMenu.setItems(
      active.moves.map(moveName),
      active.moves.map((id) => getMove(id).staminaCost <= active.stamina),
    );
    const describe = () => {
      const move = getMove(active.moves[this.moveMenu.index] ?? "");
      const type = move.type === null ? "None" : CREATURE_TYPE_NAMES[move.type];
      this.moveInfo.setText(
        `SP ${move.staminaCost}/${active.stamina}\n${type}\nPower ${move.power}`,
      );
    };
    describe();
    this.movePanel.setVisible(true);
    try {
      for (;;) {
        const index = await this.choose(this.moveMenu, true, describe);
        if (index === null) return null;
        const moveId = active.moves[index];
        if (moveId !== undefined && this.moveMenu.isEnabled(index))
          return { kind: "fight", moveId };
        this.moveInfo.setText("Not enough\nstamina!");
      }
    } finally {
      this.movePanel.setVisible(false);
    }
  }

  private async chooseItem(): Promise<BattleAction | null> {
    const owned = ITEMS.filter((item) => (this.state.inventory[item.id] ?? 0) > 0);
    if (owned.length === 0) {
      await this.say("Your bag is empty.");
      return null;
    }
    this.bagMenu.setItems(
      owned.map((item) => `${item.name} x${this.state.inventory[item.id] ?? 0}`),
    );
    const describe = () =>
      this.typewriter.showInstantly(owned[this.bagMenu.index]?.description ?? "");

    for (;;) {
      describe();
      this.bagPanel.setVisible(true);
      const index = await this.choose(this.bagMenu, true, describe);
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
    const { party } = this.state;
    this.teamMenu.setItems(party.map((c) => `${creatureName(c).padEnd(16)}Lv${c.level}`));
    party.forEach((creature, i) => {
      const max = this.maxHp(creature);
      this.teamBars[i]?.set(creature.hp / max);
      this.teamBars[i]?.graphics.setVisible(true);
      this.teamHp[i]?.setText(`${creature.hp}/${max}`).setVisible(true);
    });
    for (let i = party.length; i < PARTY_SLOTS; i += 1) {
      this.teamBars[i]?.graphics.setVisible(false);
      this.teamHp[i]?.setVisible(false);
    }
    this.teamMenu.select(mode === "replace" ? 0 : this.state.activeIndex);
    const prompt =
      mode === "replace"
        ? "Who goes out next?"
        : mode === "switch"
          ? "Who should step in?"
          : `Use the ${itemName(mode.itemId)} on whom?`;
    this.typewriter.showInstantly(prompt);
    this.teamPanel.setVisible(true);
    try {
      for (;;) {
        const index = await this.choose(this.teamMenu, mode !== "replace");
        if (index === null) return null;
        const problem = this.teamChoiceProblem(mode, index);
        if (problem === null) return index;
        this.typewriter.showInstantly(problem);
      }
    } finally {
      this.teamPanel.setVisible(false);
    }
  }

  private teamChoiceProblem(mode: TeamMode, index: number): string | null {
    const creature = this.state.party[index];
    if (creature === undefined) return "Nobody is there.";
    if (typeof mode === "object") {
      return itemUseError(this.state, mode.itemId, index, catalog) === null
        ? null
        : "It won't have any effect.";
    }
    if (canSwitchTo(this.state, index)) return null;
    return index === this.state.activeIndex
      ? `${creatureName(creature)} is already out there!`
      : `${creatureName(creature)} is too worn out to fight.`;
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
          if (event.exhausted) await this.say(`${this.nameOf(event.side)} is out of stamina!`);
          if (event.side === "player") this.huds.player.setStamina(event.stamina);
          await this.say(`${this.nameOf(event.side)} used ${moveName(event.moveId)}!`);
          await this.lunge(event.side);
          break;
        case "missed":
          await this.say("The attack missed!");
          break;
        case "damaged":
          await this.blink(this.sprites[event.side]);
          await this.drainHp(event.side, event.hp);
          if (event.critical) await this.say("A lucky strike!");
          if (event.effectiveness > 1) await this.say("It hits a weak spot!");
          else if (event.effectiveness < 1) await this.say("It barely leaves a mark...");
          break;
        case "collapsed":
          await this.tween({
            targets: this.sprites[event.side],
            y: this.sprites[event.side].y + 40,
            alpha: 0,
            duration: 350,
          });
          await this.say(`${this.nameOf(event.side)} collapsed!`);
          break;
        case "staminaRecovered":
          if (event.side === "player") this.huds.player.setStamina(event.stamina);
          break;
        case "itemUsed":
          if (getItem(event.itemId).effect.kind === "lure") {
            await this.say(`You threw an ${itemName(event.itemId)}!`);
          } else {
            await this.say(`You used a ${itemName(event.itemId)}.`);
          }
          break;
        case "healed":
          if (event.partyIndex === this.shownIndex) await this.drainHp("player", event.hp);
          await this.say(
            `${creatureName(this.partyMember(event.partyIndex))} recovered ${event.amount} HP.`,
          );
          break;
        case "staminaRestored":
          if (event.partyIndex === this.shownIndex) this.huds.player.setStamina(event.stamina);
          await this.say(
            `${creatureName(this.partyMember(event.partyIndex))} regained ${event.amount} SP.`,
          );
          break;
        case "catchAttempt":
          await this.throwLure(event.wobbles, event.caught);
          break;
        case "fleeAttempt":
          await this.say(event.escaped ? "You slipped away safely!" : "No escape this time!");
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
    await this.say(`${name} gained ${event.amount} XP.`);
    let xp = event.before.xp;
    for (const growth of event.growth) {
      switch (growth.kind) {
        case "levelUp":
          if (shown) {
            await this.fillXp(xp, xpForLevel(growth.level));
            this.huds.player.setLevel(growth.level);
          }
          xp = xpForLevel(growth.level);
          await this.say(`${name} reached Lv${growth.level}!`);
          break;
        case "stageChanged":
          if (shown) this.sprites.player.setFrame(CREATURE_SHEET.stages.indexOf(growth.stage));
          await this.say(`${name} grew into ${STAGE_NAMES[growth.stage]}!`);
          break;
        case "moveLearned":
          await this.say(`${name} learned ${moveName(growth.moveId)}!`);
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

  private async offerMove(partyIndex: number, moveId: string): Promise<void> {
    const name = creatureName(this.partyMember(partyIndex));
    const move = moveName(moveId);
    await this.say(`${name} wants to learn ${move}, but it already knows ${MAX_MOVES} moves.`);
    for (;;) {
      if (!(await this.askYesNo(`Forget a move to make room for ${move}?`))) {
        await this.say(`${name} did not learn ${move}.`);
        return;
      }
      const moves = this.partyMember(partyIndex).moves;
      this.moveMenu.setItems(moves.map(moveName));
      this.moveInfo.setText(`Forget which\nmove for\n${move}?`);
      this.movePanel.setVisible(true);
      const slot = await this.choose(this.moveMenu, true);
      this.movePanel.setVisible(false);
      const forgotten = slot === null ? undefined : moves[slot];
      if (slot === null || forgotten === undefined) continue;
      this.state = teachMove(this.state, partyIndex, slot, moveId);
      await this.say(`${name} forgot ${moveName(forgotten)} and learned ${move}!`);
      return;
    }
  }

  private async askYesNo(question: string): Promise<boolean> {
    this.typewriter.showInstantly(question);
    this.yesNoMenu.select(0);
    this.yesNoPanel.setVisible(true);
    const answer = await this.choose(this.yesNoMenu, true);
    this.yesNoPanel.setVisible(false);
    return answer === 0;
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
    await this.tween({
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
    await this.tween({ targets: target, scale: 0, alpha: 0, duration: 200 });
    await this.tween({ targets: lure, y: restY, duration: 300, ease: "Bounce.Out" });

    for (let i = 0; i < wobbles; i += 1) {
      await this.wait(300);
      await this.tween({ targets: lure, angle: 20, duration: 90, yoyo: true });
      await this.tween({ targets: lure, angle: -20, duration: 90, yoyo: true });
    }
    await this.wait(300);

    if (caught) {
      lure.setTint(0xfff0a0);
      await this.say(`${creatureName(this.state.wild)} was tamed!`);
      return;
    }
    lure.destroy();
    await this.tween({ targets: target, scale: 1, alpha: 1, duration: 200 });
    await this.say(
      wobbles === 0
        ? `${creatureName(this.state.wild)} shook off the lure at once!`
        : "So close! It broke free.",
    );
  }

  private async conclude(): Promise<void> {
    const wildName = creatureName(this.state.wild);
    const conclusion = this.sessions.current.finishBattle(this.state);
    switch (conclusion.caughtTo) {
      case "party":
        await this.say(`${wildName} joined your team!`);
        break;
      case "storage":
        await this.say(`Your team is full, so ${wildName} was sent to storage.`);
        break;
      case "released":
        await this.say(`There is no room left, so ${wildName} returned to the wild.`);
        break;
      case null:
        break;
    }
    if (conclusion.outcome === "lost") {
      await this.say("Your team is worn out...");
      await this.say("You hurry home, where everyone gets some rest.");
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
      ? `Wild ${creatureName(this.state.wild)}`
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
    await this.tween({ targets: sprite, x: sprite.x + 16 * direction, duration: 90, yoyo: true });
  }

  private async blink(sprite: GameObjects.Sprite): Promise<void> {
    await this.tween({ targets: sprite, alpha: 0, duration: 60, yoyo: true, repeat: 2 });
    sprite.setAlpha(1);
  }

  private async drainHp(side: BattleSide, target: number): Promise<void> {
    const hud = this.huds[side];
    const counter = { hp: hud.current.hp };
    const duration = Math.min(800, 200 + Math.abs(target - counter.hp) * 20);
    await this.tween({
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
    await this.tween({
      targets: counter,
      xp: to,
      duration: 600,
      onUpdate: () => this.huds.player.setXp(Math.round(counter.xp)),
    });
    this.huds.player.setXp(to);
  }

  private say(text: string): Promise<void> {
    this.typewriter.start(text);
    return this.until((delta) => this.typewriter.update(delta, this.controls) === "done");
  }

  private choose(menu: Menu, cancelable: boolean, onMove?: () => void): Promise<number | null> {
    return new Promise((resolve) => {
      this.pending = () => {
        const event = menu.update(this.controls, cancelable);
        if (event === "moved") onMove?.();
        if (event !== "chosen" && event !== "cancelled") return false;
        this.pending = null;
        resolve(event === "chosen" ? menu.index : null);
        return true;
      };
    });
  }

  private until(step: (delta: number) => boolean): Promise<void> {
    return new Promise((resolve) => {
      this.pending = (delta) => {
        if (!step(delta)) return false;
        this.pending = null;
        resolve();
        return true;
      };
    });
  }

  private tween(config: Types.Tweens.TweenBuilderConfig): Promise<void> {
    return new Promise((resolve) => {
      this.tweens.add({ ...config, onComplete: () => resolve() });
    });
  }

  private wait(ms: number): Promise<void> {
    return new Promise((resolve) => {
      this.time.delayedCall(ms, resolve);
    });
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
          stageFrame(this.state.wild),
        )
        .setOrigin(0.5, 1),
      player: this.add
        .sprite(player.pad.x, player.pad.y + 6, creatureKey(active.speciesId), stageFrame(active))
        .setOrigin(0.5, 1)
        .setFlipX(true),
    };
    for (const sprite of Object.values(this.sprites)) sprite.setDepth(DEPTH.sprites);
  }

  private createMessageBox(): void {
    const lines = [0, 1, 2].map((i) => addText(this, TEXT_X, BOX.y + 16 + i * LINE_GAP, ""));
    const arrow = addText(this, BOX.x + BOX.width - 24, BOX.y + BOX.height - 20, CONTINUE_GLYPH);
    this.typewriter = new Typewriter(lines, arrow, MAX_CHARS);
    this.add
      .container(0, 0, [addWindow(this, BOX.x, BOX.y, BOX.width, BOX.height), ...lines, arrow])
      .setDepth(DEPTH.box);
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
    this.commandMenu.setItems([...COMMANDS]);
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
      addText(this, x + 20, y + 14, "BAG"),
      ...this.bagMenu.objects,
    ]);
  }

  private createTeamPanel(): void {
    const x = 6;
    const y = 6;
    this.teamMenu = new Menu(this, {
      x: x + 20,
      y: y + 20,
      columns: 1,
      columnWidth: 0,
      rowHeight: TEAM_ROW,
      capacity: PARTY_SLOTS,
    });
    this.teamBars = [];
    this.teamHp = [];
    for (let i = 0; i < PARTY_SLOTS; i += 1) {
      const rowY = y + 20 + i * TEAM_ROW;
      this.teamBars.push(new Bar(this, x + 300, rowY + 5, 180, 6, HP_COLOR));
      this.teamHp.push(addText(this, x + 500, rowY, ""));
    }
    this.teamPanel = this.panel(x, y, BOX.width, 258, [
      ...this.teamMenu.objects,
      ...this.teamBars.map((bar) => bar.graphics),
      ...this.teamHp,
    ]);
  }

  private createYesNoPanel(): void {
    const width = 110;
    const height = 70;
    const x = BOX.x + BOX.width - width;
    const y = BOX.y - height - 4;
    this.yesNoMenu = new Menu(this, {
      x: x + 22,
      y: y + 16,
      columns: 1,
      columnWidth: 0,
      rowHeight: 24,
      capacity: 2,
    });
    this.yesNoMenu.setItems(["Yes", "No"]);
    this.yesNoPanel = this.panel(x, y, width, height, [...this.yesNoMenu.objects]);
  }
}

import { Scene, type GameObjects } from "phaser";
import { getQuest } from "@/content/catalog";
import { STONE_READER_ID } from "@/content/fossils";
import { questDeliveries } from "@/domain/quest/quest";
import type { RewardGrowth } from "@/domain/save/rewards";
import type { InputController } from "../input/InputController";
import type { SoundPlayer } from "../sounds";
import type { SessionStore } from "../SessionStore";
import {
  characterText,
  fossilReading,
  itemName,
  moveName,
  professionName,
  questText,
  stoneReading,
  t,
} from "../i18n/language";
import { creatureName } from "../text/names";
import { addText } from "../text/pixelFont";
import { FONT_LAYOUT } from "../text/fontLayout";
import { Menu } from "../ui/Menu";
import { addMessageBox, type MessageBox } from "../ui/MessageBox";
import { offerMove } from "../ui/offerMove";
import { SceneFlow } from "../ui/SceneFlow";
import { ShopPanel } from "../ui/ShopPanel";
import { centreStage } from "../ui/stage";
import { addWindow } from "../ui/window";
import { YES_NO_SIZE, YesNoPanel } from "../ui/YesNoPanel";
import { MENU_LAYOUT } from "./menu/menuLayout";
import { MAX_FRAME_DELTA_MS, SCENE_KEYS } from "./sceneKeys";

export interface ConversationData {
  readonly characterId: string;
}

const BOX = MENU_LAYOUT.message;
const NAME_TAG = { height: 30, paddingX: 14, paddingTop: 8 } as const;
const MOVES = { width: 320, height: 76, padding: 18, columnWidth: 140, rowHeight: 24 } as const;

/**
 * Talking to a character, over the paused overworld: they hand out rewards for finished quests,
 * then offer the next one, or else remind the player what they are waiting for. Traders then offer
 * their wares.
 */
export class ConversationScene extends Scene {
  private flow!: SceneFlow;
  private message!: MessageBox;
  private yesNo!: YesNoPanel;
  private movePanel!: GameObjects.Container;
  private moveMenu!: Menu;

  constructor(
    private readonly controls: InputController,
    private readonly sessions: SessionStore,
    private readonly sounds: SoundPlayer,
  ) {
    super(SCENE_KEYS.conversation);
  }

  create(data: ConversationData): void {
    centreStage(this);
    this.flow = new SceneFlow(this, this.controls, this.sounds);
    this.message = addMessageBox(this, BOX);
    this.addNameTag(characterText(data.characterId).name);
    this.yesNo = new YesNoPanel(
      this,
      BOX.x + BOX.width - YES_NO_SIZE.width,
      BOX.y - YES_NO_SIZE.height - 4,
    );
    this.createMovePanel();
    this.run(data.characterId).catch(reportError);
  }

  override update(_time: number, rawDelta: number): void {
    this.flow.update(Math.min(rawDelta, MAX_FRAME_DELTA_MS));
  }

  private async run(characterId: string): Promise<void> {
    const session = this.sessions.current;
    const handedIn = session.questTalk(characterId).ready;
    for (const quest of handedIn) await this.handIn(quest.id);

    const readFossils = characterId === STONE_READER_ID ? await this.readFossils() : false;

    const { offers, pending } = session.questTalk(characterId);
    const offer = offers[0];
    const waiting = pending[0];
    if (offer !== undefined) await this.offer(offer.id);
    else if (handedIn.length === 0 && !readFossils) {
      await this.say(
        waiting === undefined ? characterText(characterId).idle : questText(waiting.id).reminder,
      );
    }
    const shop = session.shopOf(characterId);
    if (shop !== undefined && (await this.askYesNo(t().shop.browse))) {
      await new ShopPanel(this, this.flow, this.controls, this.message, shop).open(session);
      await this.say(t().shop.farewell);
    }

    this.scene.resume(SCENE_KEYS.overworld);
    this.scene.stop();
  }

  /** Reads the player's new finds to them; says whether there were any. */
  private async readFossils(): Promise<boolean> {
    const finds = this.sessions.current.readFossils();
    if (finds.length === 0) return false;
    const reading = stoneReading();
    await this.say(reading.before);
    for (const speciesId of finds) await this.say(fossilReading(speciesId));
    await this.say(reading.after);
    return true;
  }

  private async offer(questId: string): Promise<void> {
    const text = questText(questId);
    for (const line of text.offer) await this.say(line);
    if (!(await this.askYesNo(t().quests.acceptPrompt(text.title)))) {
      await this.say(t().quests.declined);
      return;
    }
    this.sessions.current.acceptQuest(questId);
    await this.say(text.accepted);
    await this.say(t().quests.accepted(text.title));
  }

  private async handIn(questId: string): Promise<void> {
    const text = questText(questId);
    const tamed = this.sessions.current.questOutcome(questId) === "caught";
    const lines =
      tamed && text.completeIfTamed !== undefined ? text.completeIfTamed : text.complete;
    for (const line of lines) await this.say(line);
    const granted = this.sessions.current.completeQuest(questId);
    const quest = getQuest(questId);
    const receiver = characterText(quest.turnInId).name;
    for (const { itemId, count } of questDeliveries(quest)) {
      await this.say(t().quests.handedOver(receiver, itemName(itemId), count));
    }
    this.sounds.play("questDone");
    await this.say(t().quests.completed(text.title));
    if (granted.money > 0) await this.say(t().quests.money(t().number(granted.money)));
    for (const [itemId, count] of Object.entries(granted.items)) {
      await this.say(t().quests.item(itemName(itemId), count));
    }
    if (granted.mastery !== null) {
      const { profession, upTo } = granted.mastery;
      await this.say(t().quests.mastery(professionName(profession), upTo));
    }
    const xp = quest.reward.xp;
    for (const growth of granted.growth) await this.grow(growth, xp);
  }

  private async grow(growth: RewardGrowth, xp: number): Promise<void> {
    const name = creatureName(growth.before);
    await this.say(t().battle.gainedXp(name, xp));
    for (const event of growth.events) {
      switch (event.kind) {
        case "levelUp":
          await this.say(t().battle.levelUp(name, event.level));
          break;
        case "stageChanged":
          await this.say(t().battle.grewInto(name, event.stage));
          break;
        case "moveLearned":
          await this.say(t().battle.learned(name, moveName(event.moveId)));
          break;
        case "moveOffered":
          await this.offerMove(growth.partyIndex, name, event.moveId);
          break;
      }
    }
  }

  private offerMove(partyIndex: number, name: string, moveId: string): Promise<void> {
    const session = this.sessions.current;
    return offerMove(
      {
        say: (text) => this.say(text),
        askYesNo: (question) => this.askYesNo(question),
        chooseForgotten: async (moves, prompt) => {
          this.message.typewriter.showInstantly(prompt);
          this.moveMenu.setItems(moves.map(moveName));
          this.moveMenu.select(0);
          this.movePanel.setVisible(true);
          const slot = await this.flow.choose(this.moveMenu, true);
          this.movePanel.setVisible(false);
          return slot;
        },
        knownMoves: () => session.data.party[partyIndex]?.moves ?? [],
        teach: (slot) => session.teachMove(partyIndex, slot, moveId),
      },
      name,
      moveId,
    );
  }

  private say(text: string): Promise<void> {
    return this.flow.say(this.message.typewriter, text);
  }

  private askYesNo(question: string): Promise<boolean> {
    this.message.typewriter.showInstantly(question);
    return this.yesNo.ask(this.flow);
  }

  private addNameTag(name: string): void {
    const width = name.length * FONT_LAYOUT.cellWidth + 2 * NAME_TAG.paddingX;
    const y = BOX.y - NAME_TAG.height + 4;
    this.add.container(0, 0, [
      addWindow(this, BOX.x, y, width, NAME_TAG.height),
      addText(this, BOX.x + NAME_TAG.paddingX, y + NAME_TAG.paddingTop, name),
    ]);
    // The tag tucks under the message box's top edge.
    this.children.bringToTop(this.message.container);
  }

  private createMovePanel(): void {
    const x = BOX.x;
    const y = BOX.y - MOVES.height - 4;
    this.moveMenu = new Menu(this, {
      x: x + MOVES.padding,
      y: y + MOVES.padding,
      columns: 2,
      columnWidth: MOVES.columnWidth,
      rowHeight: MOVES.rowHeight,
      capacity: 4,
    });
    this.movePanel = this.add
      .container(0, 0, [addWindow(this, x, y, MOVES.width, MOVES.height), ...this.moveMenu.objects])
      .setVisible(false);
  }
}

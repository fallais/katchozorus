import { Cameras, Scene, type GameObjects } from "phaser";
import type { GameSession } from "@/application/game/GameSession";
import type { SaveLoadError } from "@/application/ports/SaveRepository";
import { STARTER_SPECIES_IDS } from "@/content/species";
import type { Result } from "@/domain/shared/result";
import type { GameServices } from "../GameServices";
import type { InputController } from "../input/InputController";
import type { SessionStore } from "../SessionStore";
import { creatureKey } from "../assets";
import { SCREEN_WIDTH } from "../display";
import { stageFrame } from "../sprites/creatureFrame";
import { CREATURE_SHEET } from "../sprites/sheetLayouts";
import { formatPlaytime } from "../text/format";
import { addText } from "../text/pixelFont";
import { UI_COLORS } from "../ui/colors";
import { Menu } from "../ui/Menu";
import { addMessageBox, type MessageBox } from "../ui/MessageBox";
import { SceneFlow } from "../ui/SceneFlow";
import { addWindow } from "../ui/window";
import { YES_NO_SIZE, YesNoPanel } from "../ui/YesNoPanel";
import { enterAt } from "./OverworldScene";
import { FADE_MS, MAX_FRAME_DELTA_MS, SCENE_KEYS } from "./sceneKeys";

const LOGO_SCALE = 4;
const BLINK_MS = 500;
const ADULT_FRAME = stageFrame("adult");
const MESSAGE = { x: 6, y: 270, width: 628, height: 84 } as const;
const CHOICES = { x: 150, y: 236, width: 340, height: 118, rowHeight: 40 } as const;

type SavedGame = Result<GameSession | null, SaveLoadError>;

export class TitleScene extends Scene {
  private flow!: SceneFlow;
  private prompt!: GameObjects.BitmapText;
  private message!: MessageBox;
  private yesNo!: YesNoPanel;
  private choices!: Menu;
  private choicesPanel!: GameObjects.Container;
  private details!: GameObjects.BitmapText;
  private savedGame!: Promise<SavedGame>;
  private elapsed = 0;

  constructor(
    private readonly services: GameServices,
    private readonly controls: InputController,
    private readonly sessions: SessionStore,
  ) {
    super(SCENE_KEYS.title);
  }

  create(): void {
    this.elapsed = 0;
    this.flow = new SceneFlow(this, this.controls);
    this.savedGame = this.services.loadSavedGame();

    const logo = addText(this, 0, 28, "SAURIX", UI_COLORS.paper).setScale(LOGO_SCALE);
    logo.setX(Math.floor((SCREEN_WIDTH - logo.width) / 2));

    const size = CREATURE_SHEET.frameSize;
    const gap = Math.floor(
      (SCREEN_WIDTH - size * STARTER_SPECIES_IDS.length) / (STARTER_SPECIES_IDS.length + 1),
    );
    STARTER_SPECIES_IDS.forEach((id, index) => {
      this.add.image(gap + index * (size + gap), 104, creatureKey(id), ADULT_FRAME).setOrigin(0, 0);
    });

    this.prompt = addText(this, 0, 300, "PRESS START", UI_COLORS.paper);
    this.prompt.setX(Math.floor((SCREEN_WIDTH - this.prompt.width) / 2));

    this.message = addMessageBox(this, MESSAGE);
    this.message.container.setVisible(false);
    this.yesNo = new YesNoPanel(
      this,
      MESSAGE.x + MESSAGE.width - YES_NO_SIZE.width,
      MESSAGE.y - YES_NO_SIZE.height - 4,
    );
    this.createChoices();

    this.cameras.main.fadeIn(FADE_MS);
    this.run().catch(reportError);
  }

  override update(_time: number, rawDelta: number): void {
    this.elapsed += rawDelta;
    if (this.prompt.visible) {
      this.prompt.setAlpha(Math.floor(this.elapsed / BLINK_MS) % 2 === 0 ? 1 : 0);
    }
    this.flow.update(Math.min(rawDelta, MAX_FRAME_DELTA_MS));
  }

  private async run(): Promise<void> {
    await this.waitForStart();
    this.prompt.setVisible(false);
    const saved = await this.savedGame;

    if (!saved.ok) {
      await this.tell(
        saved.error.kind === "unreadable"
          ? "Your saved game could not be read, so a new game will begin. Saving will replace the damaged save."
          : "This browser is blocking storage for this site, so your progress cannot be saved.",
      );
      return this.leave(SCENE_KEYS.starter);
    }
    const session = saved.value;
    if (session === null) return this.leave(SCENE_KEYS.starter);

    for (;;) {
      const choice = await this.chooseContinueOrNew(session);
      if (choice === "continue") {
        this.sessions.set(session);
        return this.leave(SCENE_KEYS.overworld, enterAt(session.data.player));
      }
      if (await this.confirmNewGame()) return this.leave(SCENE_KEYS.starter);
    }
  }

  private waitForStart(): Promise<void> {
    let tapped = false;
    this.input.once("pointerdown", () => {
      tapped = true;
    });
    return this.flow.until(
      () => tapped || this.controls.justPressed("start") || this.controls.justPressed("a"),
    );
  }

  private async chooseContinueOrNew(session: GameSession): Promise<"continue" | "new"> {
    const { player, dex } = session.data;
    this.details.setText(
      `${player.name}   Dex ${dex.caught.length}   ${formatPlaytime(session.playtimeMs)}`,
    );
    this.choices.select(0);
    this.choicesPanel.setVisible(true);
    let index: number | null = null;
    while (index === null) index = await this.flow.choose(this.choices, false);
    this.choicesPanel.setVisible(false);
    return index === 0 ? "continue" : "new";
  }

  private async confirmNewGame(): Promise<boolean> {
    this.message.container.setVisible(true);
    this.message.typewriter.showInstantly(
      "Start a new game? Your saved game stays until you save the new one over it.",
    );
    const confirmed = await this.yesNo.ask(this.flow, false);
    this.message.container.setVisible(false);
    return confirmed;
  }

  private async tell(text: string): Promise<void> {
    this.message.container.setVisible(true);
    await this.flow.say(this.message.typewriter, text);
    this.message.container.setVisible(false);
  }

  private leave(sceneKey: string, data?: object): Promise<void> {
    return new Promise((resolve) => {
      this.cameras.main.fadeOut(FADE_MS);
      this.cameras.main.once(Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => {
        this.scene.start(sceneKey, data);
        resolve();
      });
    });
  }

  private createChoices(): void {
    const { x, y, width, height, rowHeight } = CHOICES;
    this.choices = new Menu(this, {
      x: x + 22,
      y: y + 20,
      columns: 1,
      columnWidth: 0,
      rowHeight: rowHeight + 18,
      capacity: 2,
    });
    this.choices.setItems(["Continue", "New Game"]);
    this.details = addText(this, x + 40, y + 40, "", UI_COLORS.muted);
    this.choicesPanel = this.add
      .container(0, 0, [
        addWindow(this, x, y, width, height),
        ...this.choices.objects,
        this.details,
      ])
      .setVisible(false);
  }
}

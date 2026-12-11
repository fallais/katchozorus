import { Cameras, Scene, type GameObjects } from "phaser";
import type { GameSession } from "@/application/game/GameSession";
import type { SaveLoadError } from "@/application/ports/SaveRepository";
import { TITLE_MUSIC } from "@/content/music";
import { STARTER_SPECIES_IDS } from "@/content/species";
import { LANGUAGES } from "@/domain/shared/language";
import type { Result } from "@/domain/shared/result";
import type { GameServices } from "../GameServices";
import type { InputController } from "../input/InputController";
import type { SessionStore } from "../SessionStore";
import type { SettingsStore } from "../SettingsStore";
import { creatureKey } from "../assets";
import { SCREEN_WIDTH } from "../display";
import { stageFrame } from "../sprites/creatureFrame";
import { CREATURE_SHEET } from "../sprites/sheetLayouts";
import { currentLanguage, setLanguage, t } from "../i18n/language";
import { FONT_LAYOUT } from "../text/fontLayout";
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
import { centreStage } from "../ui/stage";

const LOGO_SCALE = 4;
const PROMPT_SCALE = 2;
/** The prompt pulses rather than vanishing, so it can always be read. */
const PROMPT_BLINK = { shownMs: 800, dimmedMs: 400, dimmedAlpha: 0.35 } as const;
const ADULT_FRAME = stageFrame("adult");
const MESSAGE = { x: 6, y: 270, width: 628, height: 84 } as const;
const CHOICES = { x: 110, y: 240, width: 420, rowHeight: 28, padding: 18 } as const;
const TITLE_OPTIONS = ["continue", "newGame", "language"] as const;
type TitleOption = (typeof TITLE_OPTIONS)[number];

type SavedGame = Result<GameSession | null, SaveLoadError>;

export class TitleScene extends Scene {
  private flow!: SceneFlow;
  private prompt!: GameObjects.BitmapText;
  private message!: MessageBox;
  private yesNo!: YesNoPanel;
  private choices!: Menu;
  private choicesPanel!: GameObjects.Container;
  private choicesWindow!: GameObjects.Graphics;
  private details!: GameObjects.BitmapText;
  private savedGame!: Promise<SavedGame>;
  private elapsed = 0;

  constructor(
    private readonly services: GameServices,
    private readonly controls: InputController,
    private readonly sessions: SessionStore,
    private readonly preferences: SettingsStore,
  ) {
    super(SCENE_KEYS.title);
  }

  create(): void {
    centreStage(this);
    this.elapsed = 0;
    this.flow = new SceneFlow(this, this.controls, this.services.sounds);
    this.services.music.play(TITLE_MUSIC);
    this.savedGame = this.services.loadSavedGame();

    const logo = addText(this, 0, 28, "KATCHOZORUS", UI_COLORS.paper).setScale(LOGO_SCALE);
    logo.setX(Math.floor((SCREEN_WIDTH - logo.width) / 2));

    const size = CREATURE_SHEET.frameSize;
    const gap = Math.floor(
      (SCREEN_WIDTH - size * STARTER_SPECIES_IDS.length) / (STARTER_SPECIES_IDS.length + 1),
    );
    STARTER_SPECIES_IDS.forEach((id, index) => {
      this.add.image(gap + index * (size + gap), 104, creatureKey(id), ADULT_FRAME).setOrigin(0, 0);
    });

    this.prompt = addText(this, 0, 296, t().title.pressStart, UI_COLORS.paper).setScale(
      PROMPT_SCALE,
    );
    this.centre(this.prompt);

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
      const { shownMs, dimmedMs, dimmedAlpha } = PROMPT_BLINK;
      this.prompt.setAlpha(this.elapsed % (shownMs + dimmedMs) < shownMs ? 1 : dimmedAlpha);
    }
    this.flow.update(Math.min(rawDelta, MAX_FRAME_DELTA_MS));
  }

  private async run(): Promise<void> {
    await this.waitForStart();
    this.prompt.setVisible(false);
    if (this.services.takeSignInFailure()) await this.tell(t().account.linkFailed);
    const saved = await this.savedGame;
    if (!saved.ok) {
      await this.tell(
        saved.error.kind === "unreadable" ? t().title.unreadableSave : t().title.storageBlocked,
      );
    }
    const session = saved.ok ? saved.value : null;

    for (;;) {
      const choice = await this.chooseOption(session);
      if (choice === "continue" && session !== null) {
        this.sessions.set(session);
        return this.leave(SCENE_KEYS.overworld, enterAt(session.data.player));
      }
      if (choice === "newGame" && (session === null || (await this.confirmNewGame()))) {
        return this.leave(SCENE_KEYS.starter);
      }
      if (choice === "language") await this.switchLanguage();
    }
  }

  /** Cycles to the next language; the title redraws so the change shows at once. */
  private async switchLanguage(): Promise<void> {
    const next = LANGUAGES[(LANGUAGES.indexOf(currentLanguage()) + 1) % LANGUAGES.length];
    if (next === undefined) return;
    setLanguage(next);
    this.prompt.setText(t().title.pressStart);
    this.centre(this.prompt);
    await this.preferences.update({ language: next });
  }

  private waitForStart(): Promise<void> {
    let tapped = false;
    this.input.once("pointerdown", () => {
      tapped = true;
    });
    return this.flow.until(() => tapped || this.controls.confirmPressed());
  }

  private async chooseOption(session: GameSession | null): Promise<TitleOption> {
    const options: TitleOption[] = session === null ? [] : ["continue"];
    options.push("newGame", "language");
    const messages = t().title;
    this.choices.setItems(
      options.map((option) =>
        option === "language" ? messages.language(t().languageName) : messages[option],
      ),
    );
    this.details.setText(
      session === null
        ? ""
        : messages.saveSummary(
            session.data.player.name,
            session.data.dex.caught.length,
            formatPlaytime(session.playtimeMs),
          ),
    );
    this.choicesWindow.destroy();
    this.choicesWindow = addWindow(
      this,
      CHOICES.x,
      CHOICES.y,
      CHOICES.width,
      (options.length - 1) * CHOICES.rowHeight + CHOICES.padding * 2 + FONT_LAYOUT.cellHeight,
    );
    this.choicesPanel.addAt(this.choicesWindow, 0);
    this.choicesPanel.setVisible(true);
    let index: number | null = null;
    while (index === null) index = await this.flow.choose(this.choices, false);
    this.choicesPanel.setVisible(false);
    return options[index] ?? "newGame";
  }

  private async confirmNewGame(): Promise<boolean> {
    this.message.container.setVisible(true);
    this.message.typewriter.showInstantly(t().title.confirmNewGame);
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

  private centre(text: GameObjects.BitmapText): void {
    text.setX(Math.floor((SCREEN_WIDTH - text.width) / 2));
  }

  private createChoices(): void {
    const { x, y, width, rowHeight, padding } = CHOICES;
    this.choices = new Menu(this, {
      x: x + 22,
      y: y + padding,
      columns: 1,
      columnWidth: 0,
      rowHeight,
      capacity: TITLE_OPTIONS.length,
    });
    this.details = addText(this, x + width - 190, y + padding, "", UI_COLORS.muted);
    this.choicesWindow = addWindow(this, x, y, width, padding * 2);
    this.choicesPanel = this.add
      .container(0, 0, [this.choicesWindow, ...this.choices.objects, this.details])
      .setVisible(false);
  }
}

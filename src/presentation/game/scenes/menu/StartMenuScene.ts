import { Scene, type GameObjects } from "phaser";
import type { GameServices } from "../../GameServices";
import type { InputController } from "../../input/InputController";
import type { SessionStore } from "../../SessionStore";
import type { SettingsStore } from "../../SettingsStore";
import { t } from "../../i18n/language";
import { Menu } from "../../ui/Menu";
import { addMessageBox } from "../../ui/MessageBox";
import { PartyList } from "../../ui/PartyList";
import { SceneFlow } from "../../ui/SceneFlow";
import type { TextEntry } from "../../ui/TextEntry";
import { addWindow } from "../../ui/window";
import { YES_NO_SIZE, YesNoPanel } from "../../ui/YesNoPanel";
import { MAX_FRAME_DELTA_MS, SCENE_KEYS } from "../sceneKeys";
import type { WorldMapData } from "../WorldMapScene";
import { BagScreen } from "./BagScreen";
import { CraftsScreen } from "./CraftsScreen";
import { DexEntryScreen } from "./DexEntryScreen";
import { DexScreen } from "./DexScreen";
import { FossilsScreen } from "./FossilsScreen";
import type { MenuContext } from "./MenuContext";
import { MENU_DEPTH, MENU_LAYOUT } from "./menuLayout";
import { AboutScreen } from "./AboutScreen";
import { OptionsScreen } from "./OptionsScreen";
import { QuestsScreen } from "./QuestsScreen";
import { SaveScreen } from "./SaveScreen";
import { StorageScreen } from "./StorageScreen";
import { SummaryScreen } from "./SummaryScreen";
import { TeamScreen } from "./TeamScreen";
import { centreStage } from "../../ui/stage";
import { addText } from "../../text/pixelFont";
import { UI_COLORS } from "../../ui/colors";
import { splitPlaytime } from "../../text/format";

const ENTRIES = [
  "team",
  "storage",
  "quests",
  "dex",
  "fossils",
  "bag",
  "crafts",
  "map",
  "save",
  "options",
  "about",
  "close",
] as const;
type Entry = (typeof ENTRIES)[number];
const ROOT = { width: 160, rowHeight: 21, padding: 16 } as const;
const PLAYED = { gap: 4, height: 54, padding: 12, lineHeight: 18 } as const;

interface Screen {
  open(): Promise<void>;
}

/** Opened with Start from the overworld, which stays paused underneath until it closes. */
export class StartMenuScene extends Scene {
  private flow!: SceneFlow;
  private root!: Menu;
  private rootPanel!: GameObjects.Container;
  private played!: GameObjects.BitmapText;
  private message!: GameObjects.Container;
  private screens!: Readonly<Record<Exclude<Entry, "map" | "close">, Screen>>;

  constructor(
    private readonly services: GameServices,
    private readonly controls: InputController,
    private readonly sessions: SessionStore,
    private readonly preferences: SettingsStore,
    private readonly textEntry: TextEntry,
  ) {
    super(SCENE_KEYS.menu);
  }

  create(): void {
    centreStage(this);
    this.flow = new SceneFlow(this, this.controls, this.services.sounds);
    const message = addMessageBox(this, MENU_LAYOUT.message);
    message.container.setDepth(MENU_DEPTH.message).setVisible(false);
    this.message = message.container;

    const team = new PartyList(
      this,
      MENU_LAYOUT.main.x,
      MENU_LAYOUT.main.y,
      MENU_LAYOUT.main.width,
    );
    team.container.setDepth(MENU_DEPTH.screens).setVisible(false);
    const box = MENU_LAYOUT.message;
    const yesNo = new YesNoPanel(
      this,
      box.x + box.width - YES_NO_SIZE.width,
      box.y - YES_NO_SIZE.height - 4,
    );
    yesNo.container.setDepth(MENU_DEPTH.popups);

    const context: MenuContext = {
      scene: this,
      flow: this.flow,
      controls: this.controls,
      session: this.sessions.current,
      message,
      team,
      yesNo,
    };
    this.screens = {
      team: new TeamScreen(context, new SummaryScreen(context)),
      storage: new StorageScreen(context),
      quests: new QuestsScreen(context),
      dex: new DexScreen(context, new DexEntryScreen(context)),
      fossils: new FossilsScreen(context),
      bag: new BagScreen(context),
      crafts: new CraftsScreen(context),
      save: new SaveScreen(context),
      options: new OptionsScreen(context, this.preferences, this.services.account, this.textEntry),
      about: new AboutScreen(context, this.services.version),
    };
    this.createRoot();
    this.run().catch(reportError);
  }

  override update(_time: number, rawDelta: number): void {
    this.flow.update(Math.min(rawDelta, MAX_FRAME_DELTA_MS));
  }

  private async run(): Promise<void> {
    for (;;) {
      this.played.setText(t().menu.played.value(splitPlaytime(this.sessions.current.playtimeMs)));
      this.rootPanel.setVisible(true);
      const entry = await this.chooseEntry();
      if (entry === "close") break;
      if (entry === "map") {
        const data: WorldMapData = { returnTo: "menu" };
        this.scene.launch(SCENE_KEYS.worldMap, data);
        this.scene.stop();
        return;
      }
      this.rootPanel.setVisible(false);
      this.message.setVisible(true);
      await this.screens[entry].open();
      this.message.setVisible(false);
    }
    this.scene.resume(SCENE_KEYS.overworld);
    this.scene.stop();
  }

  private async chooseEntry(): Promise<Entry> {
    let chosen: Entry = "close";
    await this.flow.until(() => {
      const event = this.root.update(this.controls, true);
      if (event === "cancelled") return true;
      if (event !== "chosen") return false;
      chosen = ENTRIES[this.root.index] ?? "close";
      return true;
    });
    return chosen;
  }

  private createRoot(): void {
    const height = ENTRIES.length * ROOT.rowHeight + 2 * ROOT.padding - (ROOT.rowHeight - 16);
    const x = MENU_LAYOUT.main.x + MENU_LAYOUT.main.width - ROOT.width;
    const y = MENU_LAYOUT.main.y;
    this.root = new Menu(this, {
      x: x + ROOT.padding,
      y: y + ROOT.padding,
      columns: 1,
      columnWidth: 0,
      rowHeight: ROOT.rowHeight,
      capacity: ENTRIES.length,
    });
    this.root.setItems(ENTRIES.map((entry) => t().menu.entries[entry]));
    const playedY = y + height + PLAYED.gap;
    const textX = x + ROOT.padding;
    const textY = playedY + PLAYED.padding;
    this.played = addText(this, textX, textY + PLAYED.lineHeight, "");
    this.rootPanel = this.add
      .container(0, 0, [
        addWindow(this, x, y, ROOT.width, height),
        ...this.root.objects,
        addWindow(this, x, playedY, ROOT.width, PLAYED.height),
        addText(this, textX, textY, t().menu.played.title, UI_COLORS.muted),
        this.played,
      ])
      .setDepth(MENU_DEPTH.popups);
  }
}

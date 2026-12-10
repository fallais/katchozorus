import { Cameras, Scene, type GameObjects } from "phaser";
import { getSpecies } from "@/content/catalog";
import { NEW_GAME } from "@/content/newGame";
import { STARTER_SPECIES_IDS } from "@/content/species";
import { stageAt } from "@/domain/creature/species";
import type { GameServices } from "../GameServices";
import type { SessionStore } from "../SessionStore";
import { creatureKey } from "../assets";
import { SCREEN_WIDTH } from "../display";
import type { InputController } from "../input/InputController";
import { CREATURE_SHEET } from "../sprites/sheetLayouts";
import { CONTINUE_GLYPH, FONT_LAYOUT } from "../text/fontLayout";
import { controlHints } from "../i18n/controlHints";
import { speciesText, t, typeNames } from "../i18n/language";
import { addText } from "../text/pixelFont";
import { wrapText } from "../text/wrap";
import { UI_COLORS } from "../ui/colors";
import { Menu } from "../ui/Menu";
import { addWindow } from "../ui/window";
import { enterAt } from "./OverworldScene";
import { FADE_MS, SCENE_KEYS } from "./sceneKeys";
import { centreStage } from "../ui/stage";

const CARD = { y: 44, width: 176, height: 150, gap: 30 } as const;
const INFO = { x: 6, y: 206, width: SCREEN_WIDTH - 12, height: 148 } as const;
const INFO_CHARS = Math.floor((INFO.width - 36) / FONT_LAYOUT.cellWidth);
const DIMMED_ALPHA = 0.55;

type Mode = "pick" | "confirm" | "leaving";

/** Lets the player pick their first creature, then starts the game session. */
export class StarterScene extends Scene {
  private mode: Mode = "pick";
  private selected = 0;
  private sprites: GameObjects.Sprite[] = [];
  private marker!: GameObjects.BitmapText;
  private title!: GameObjects.BitmapText;
  private description!: GameObjects.BitmapText;
  private confirmPanel!: GameObjects.Container;
  private confirmMenu!: Menu;

  constructor(
    private readonly services: GameServices,
    private readonly controls: InputController,
    private readonly sessions: SessionStore,
  ) {
    super(SCENE_KEYS.starter);
  }

  create(): void {
    centreStage(this);
    this.mode = "pick";
    this.selected = 0;
    const heading = addText(this, 0, 16, t().starter.heading, UI_COLORS.paper);
    heading.setX(Math.floor((SCREEN_WIDTH - heading.width) / 2));

    const totalWidth =
      STARTER_SPECIES_IDS.length * CARD.width + (STARTER_SPECIES_IDS.length - 1) * CARD.gap;
    const left = Math.floor((SCREEN_WIDTH - totalWidth) / 2);
    this.sprites = STARTER_SPECIES_IDS.map((id, index) => {
      const x = left + index * (CARD.width + CARD.gap);
      addWindow(this, x, CARD.y, CARD.width, CARD.height);
      const species = getSpecies(id);
      const frame = CREATURE_SHEET.stages.indexOf(stageAt(species, NEW_GAME.starterLevel).stage);
      const name = addText(this, 0, CARD.y + CARD.height - 26, species.name);
      name.setX(x + Math.floor((CARD.width - name.width) / 2));
      return this.add
        .sprite(x + CARD.width / 2, CARD.y + CARD.height - 30, creatureKey(id), frame)
        .setOrigin(0.5, 1);
    });
    this.marker = addText(this, 0, CARD.y - 12, CONTINUE_GLYPH, UI_COLORS.paper);

    addWindow(this, INFO.x, INFO.y, INFO.width, INFO.height);
    this.title = addText(this, INFO.x + 18, INFO.y + 16, "");
    this.description = addText(this, INFO.x + 18, INFO.y + 40, "");
    const controls = addText(
      this,
      0,
      INFO.y + INFO.height - 26,
      controlHints([
        ["leftRight", t().common.hints.browse],
        ["a", t().common.hints.choose],
      ]),
      UI_COLORS.muted,
    );
    controls.setX(INFO.x + INFO.width - 18 - controls.width);

    const confirmX = INFO.x + INFO.width - 120;
    const confirmY = INFO.y - 74;
    this.confirmMenu = new Menu(this, {
      x: confirmX + 22,
      y: confirmY + 16,
      columns: 1,
      columnWidth: 0,
      rowHeight: 24,
      capacity: 2,
    });
    this.confirmMenu.setItems([t().common.yes, t().common.no]);
    this.confirmPanel = this.add
      .container(0, 0, [addWindow(this, confirmX, confirmY, 110, 70), ...this.confirmMenu.objects])
      .setVisible(false);

    this.highlight(0);
    this.cameras.main.fadeIn(FADE_MS);
  }

  override update(): void {
    if (this.mode === "pick") this.updatePick();
    else if (this.mode === "confirm") this.updateConfirm();
  }

  private updatePick(): void {
    const count = STARTER_SPECIES_IDS.length;
    if (this.controls.justPressed("left")) this.highlight((this.selected + count - 1) % count);
    else if (this.controls.justPressed("right")) this.highlight((this.selected + 1) % count);
    else if (this.controls.confirmPressed()) {
      this.mode = "confirm";
      this.confirmMenu.select(0);
      this.confirmPanel.setVisible(true);
      this.description.setText(t().starter.confirm(this.selectedSpecies().name));
    }
  }

  private updateConfirm(): void {
    const event = this.confirmMenu.update(this.controls, true);
    if (event !== "chosen" && event !== "cancelled") return;
    this.confirmPanel.setVisible(false);
    if (event === "chosen" && this.confirmMenu.index === 0) this.begin();
    else {
      this.mode = "pick";
      this.highlight(this.selected);
    }
  }

  private begin(): void {
    this.mode = "leaving";
    const session = this.services.startNewGame(this.selectedSpecies().id);
    this.sessions.set(session);
    this.cameras.main.fadeOut(FADE_MS);
    this.cameras.main.once(Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () =>
      this.scene.start(SCENE_KEYS.overworld, enterAt(session.data.player)),
    );
  }

  private selectedSpecies() {
    const id = STARTER_SPECIES_IDS[this.selected];
    if (id === undefined) throw new Error(`No starter at ${this.selected}`);
    return getSpecies(id);
  }

  private highlight(index: number): void {
    this.selected = index;
    this.sprites.forEach((sprite, i) => sprite.setAlpha(i === index ? 1 : DIMMED_ALPHA));
    const sprite = this.sprites[index];
    if (sprite) this.marker.setX(Math.round(sprite.x - this.marker.width / 2));

    const species = this.selectedSpecies();
    const types = typeNames(species.types);
    this.title.setText(`${species.name}   ${types}`);
    this.description.setText(
      wrapText(speciesText(species.id).description, INFO_CHARS).slice(0, 5).join("\n"),
    );
  }
}

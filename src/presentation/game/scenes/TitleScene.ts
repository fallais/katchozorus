import { Scene, type GameObjects } from "phaser";
import { STARTER_SPECIES_IDS } from "@/content/species";
import type { InputController } from "../input/InputController";
import { creatureKey } from "../assets";
import { SCREEN_WIDTH } from "../display";
import { CREATURE_SHEET } from "../sprites/sheetLayouts";
import { addText } from "../text/pixelFont";
import { UI_COLORS } from "../ui/colors";
import type { OverworldData } from "./OverworldScene";
import { FADE_MS, SCENE_KEYS } from "./sceneKeys";

const LOGO_SCALE = 4;
const BLINK_MS = 500;
const ADULT_FRAME = CREATURE_SHEET.stages.indexOf("adult");
const NEW_GAME: OverworldData = { mapId: "fernhollow", spawn: "start" };

export class TitleScene extends Scene {
  private prompt!: GameObjects.BitmapText;
  private elapsed = 0;
  private leaving = false;

  constructor(private readonly controls: InputController) {
    super(SCENE_KEYS.title);
  }

  create(): void {
    this.elapsed = 0;
    this.leaving = false;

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

    this.input.once("pointerdown", () => this.start());
    this.cameras.main.fadeIn(FADE_MS);
  }

  override update(_time: number, delta: number): void {
    this.elapsed += delta;
    this.prompt.setVisible(Math.floor(this.elapsed / BLINK_MS) % 2 === 0);
    if (this.controls.justPressed("start") || this.controls.justPressed("a")) this.start();
  }

  private start(): void {
    if (this.leaving) return;
    this.leaving = true;
    this.cameras.main.fadeOut(FADE_MS);
    this.cameras.main.once("camerafadeoutcomplete", () =>
      this.scene.start(SCENE_KEYS.overworld, NEW_GAME),
    );
  }
}

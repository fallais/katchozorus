import type { GameObjects } from "phaser";
import { controlHints } from "../../i18n/controlHints";
import { t } from "../../i18n/language";
import { addText } from "../../text/pixelFont";
import { UI_COLORS } from "../../ui/colors";
import { addWindow } from "../../ui/window";
import { ABOUT_LAYOUT, aboutCredits } from "./aboutCredits";
import type { MenuContext } from "./MenuContext";
import { MENU_DEPTH, MENU_LAYOUT } from "./menuLayout";

const PAGE = MENU_LAYOUT.page;

/** The game's version and the credits its licences ask for. */
export class AboutScreen {
  private readonly container: GameObjects.Container;
  private readonly credits: GameObjects.BitmapText;

  constructor(
    private readonly context: MenuContext,
    version: string,
  ) {
    const { scene } = context;
    const { padding, titleScale, creditsY, hintY } = ABOUT_LAYOUT;
    const x = PAGE.x + padding;
    const title = addText(scene, x, PAGE.y + padding, "KATCHOZORUS").setScale(titleScale);
    this.credits = addText(scene, x, creditsY, "");
    this.container = scene.add
      .container(0, 0, [
        addWindow(scene, PAGE.x, PAGE.y, PAGE.width, PAGE.height),
        title,
        addText(scene, x + title.displayWidth + 12, PAGE.y + padding + 10, `v${version}`),
        this.credits,
        addText(scene, x, hintY, controlHints([["b", t().common.back]]), UI_COLORS.muted),
      ])
      .setDepth(MENU_DEPTH.pages)
      .setVisible(false);
  }

  async open(): Promise<void> {
    const { flow, controls } = this.context;
    this.credits.setText(aboutCredits(t().menu.about).join("\n"));
    this.container.setVisible(true);
    await flow.until(() => controls.confirmPressed() || controls.justPressed("b"));
    this.container.setVisible(false);
  }
}

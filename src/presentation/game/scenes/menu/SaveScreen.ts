import type { GameObjects } from "phaser";
import { t } from "../../i18n/language";
import { formatPlaytime } from "../../text/format";
import { addText } from "../../text/pixelFont";
import { addWindow } from "../../ui/window";
import { prompt, say, type MenuContext } from "./MenuContext";
import { MENU_DEPTH, MENU_LAYOUT } from "./menuLayout";

const INFO = { width: 300, height: 120 } as const;
const MIN_SAVING_MS = 500;

/** Shows a summary of the progress, saves it, and says whether the online backup worked. */
export class SaveScreen {
  private readonly container: GameObjects.Container;
  private readonly info: GameObjects.BitmapText;

  constructor(private readonly context: MenuContext) {
    const { scene } = context;
    const main = MENU_LAYOUT.main;
    const x = main.x + Math.floor((main.width - INFO.width) / 2);
    const y = main.y + 40;
    this.info = addText(scene, x + 24, y + 22, "");
    this.container = scene.add
      .container(0, 0, [addWindow(scene, x, y, INFO.width, INFO.height), this.info])
      .setDepth(MENU_DEPTH.screens)
      .setVisible(false);
  }

  async open(): Promise<void> {
    const { flow, session, yesNo } = this.context;
    const { player, dex, party } = session.data;
    this.info.setText(
      t().menu.save.summary(
        player.name,
        dex.caught.length,
        party.length,
        formatPlaytime(session.playtimeMs),
      ),
    );
    this.container.setVisible(true);
    try {
      prompt(this.context, t().menu.save.question);
      if (!(await yesNo.ask(flow))) return;
      prompt(this.context, t().menu.save.saving);
      const [saved] = await Promise.all([session.save(), flow.wait(MIN_SAVING_MS)]);
      if (!saved.ok) {
        await say(this.context, t().menu.save.failed);
        return;
      }
      await say(this.context, t().menu.save.saved(player.name));
      const cloudNote = t().menu.save.cloud[saved.value.cloud];
      if (cloudNote !== null) await say(this.context, cloudNote);
    } finally {
      this.container.setVisible(false);
    }
  }
}

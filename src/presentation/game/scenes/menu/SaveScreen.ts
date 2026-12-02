import type { GameObjects } from "phaser";
import { formatPlaytime } from "../../text/format";
import { addText } from "../../text/pixelFont";
import { addWindow } from "../../ui/window";
import { prompt, say, type MenuContext } from "./MenuContext";
import { MENU_DEPTH, MENU_LAYOUT } from "./menuLayout";

const INFO = { width: 300, height: 120 } as const;
const MIN_SAVING_MS = 500;

/** Shows a summary of the progress and writes it to the save repository. */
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
      [
        `Player      ${player.name}`,
        `Dino-Dex    ${dex.caught.length}`,
        `Team        ${party.length}`,
        `Time        ${formatPlaytime(session.playtimeMs)}`,
      ].join("\n"),
    );
    this.container.setVisible(true);
    try {
      prompt(this.context, "Save your progress?");
      if (!(await yesNo.ask(flow))) return;
      prompt(this.context, "Saving...");
      const [saved] = await Promise.all([session.save(), flow.wait(MIN_SAVING_MS)]);
      await say(
        this.context,
        saved.ok
          ? `${player.name} saved the game.`
          : "The game could not be saved. Your browser may be blocking storage for this site.",
      );
    } finally {
      this.container.setVisible(false);
    }
  }
}

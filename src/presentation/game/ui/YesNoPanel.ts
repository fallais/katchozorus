import type { GameObjects, Scene } from "phaser";
import { t } from "../i18n/language";
import { Menu } from "./Menu";
import type { SceneFlow } from "./SceneFlow";
import { addWindow } from "./window";

export const YES_NO_SIZE = { width: 110, height: 70 } as const;

/** A small Yes/No choice. B answers No. */
export class YesNoPanel {
  readonly container: GameObjects.Container;
  private readonly menu: Menu;

  constructor(scene: Scene, x: number, y: number) {
    this.menu = new Menu(scene, {
      x: x + 22,
      y: y + 16,
      columns: 1,
      columnWidth: 0,
      rowHeight: 24,
      capacity: 2,
    });
    this.menu.setItems([t().common.yes, t().common.no]);
    this.container = scene.add
      .container(0, 0, [
        addWindow(scene, x, y, YES_NO_SIZE.width, YES_NO_SIZE.height),
        ...this.menu.objects,
      ])
      .setVisible(false);
  }

  async ask(flow: SceneFlow, defaultAnswer: boolean = true): Promise<boolean> {
    this.menu.select(defaultAnswer ? 0 : 1);
    this.container.setVisible(true);
    const answer = await flow.choose(this.menu, true);
    this.container.setVisible(false);
    return answer === 0;
  }
}

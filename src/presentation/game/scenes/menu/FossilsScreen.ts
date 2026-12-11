import type { GameObjects } from "phaser";
import { catalog } from "@/content/catalog";
import type { Species } from "@/domain/creature/species";
import { fossilListings } from "@/domain/save/fossils";
import { creatureKey, PLACEHOLDER_TEXTURE } from "../../assets";
import { fossilReading, t } from "../../i18n/language";
import { stageFrame } from "../../sprites/creatureFrame";
import { addText } from "../../text/pixelFont";
import { Menu } from "../../ui/Menu";
import { addWindow } from "../../ui/window";
import { prompt, say, type MenuContext } from "./MenuContext";
import { MENU_DEPTH, MENU_LAYOUT } from "./menuLayout";

const MAIN = MENU_LAYOUT.main;
const LIST = { x: MAIN.x + 18, y: MAIN.y + 44, rowHeight: 22, rows: 9 } as const;
const PREVIEW = { x: MAIN.x + 328, y: MAIN.y + 38, width: 282, height: 206 } as const;
const ADULT_FRAME = stageFrame("adult");

/** Every creature found kept in stone, oldest first, with what the stone-reader made of it. */
export class FossilsScreen {
  private readonly container: GameObjects.Container;
  private readonly list: Menu;
  private readonly total: GameObjects.BitmapText;
  private readonly sprite: GameObjects.Sprite;
  private readonly name: GameObjects.BitmapText;
  private readonly period: GameObjects.BitmapText;
  private finds: readonly Species[] = [];

  constructor(private readonly context: MenuContext) {
    const { scene } = context;
    this.list = new Menu(scene, {
      x: LIST.x,
      y: LIST.y,
      columns: 1,
      columnWidth: 0,
      rowHeight: LIST.rowHeight,
      capacity: LIST.rows,
      scrollMarkers: {
        x: PREVIEW.x - 24,
        top: LIST.y,
        bottom: LIST.y + (LIST.rows - 1) * LIST.rowHeight,
      },
    });
    this.total = addText(scene, 0, MAIN.y + 16, "");
    this.sprite = scene.add
      .sprite(PREVIEW.x + PREVIEW.width / 2, PREVIEW.y + 144, PLACEHOLDER_TEXTURE)
      .setOrigin(0.5, 1)
      .enableFilters();
    // Finds are drawn the colour of the rock that kept them.
    this.sprite.filters?.internal.addColorMatrix().colorMatrix.sepia();
    this.name = addText(scene, 0, PREVIEW.y + 158, "");
    this.period = addText(scene, 0, PREVIEW.y + 178, "");
    this.container = scene.add
      .container(0, 0, [
        addWindow(scene, MAIN.x, MAIN.y, MAIN.width, MAIN.height),
        addText(scene, LIST.x, MAIN.y + 16, t().menu.fossils.title),
        this.total,
        ...this.list.objects,
        addWindow(scene, PREVIEW.x, PREVIEW.y, PREVIEW.width, PREVIEW.height),
        this.sprite,
        this.name,
        this.period,
      ])
      .setDepth(MENU_DEPTH.screens)
      .setVisible(false);
  }

  async open(): Promise<void> {
    const { flow, session } = this.context;
    const { dex } = session.data;
    this.finds = fossilListings(catalog.allSpecies, dex);
    if (this.finds.length === 0) {
      await say(this.context, t().menu.fossils.empty);
      return;
    }
    this.total.setText(t().menu.fossils.total(this.finds.length));
    this.total.setX(MAIN.x + MAIN.width - 18 - this.total.width);
    this.list.setItems(this.finds.map((species) => species.name));
    this.list.select(0);
    this.preview();
    this.container.setVisible(true);
    try {
      while ((await flow.choose(this.list, true, () => this.preview())) !== null);
    } finally {
      this.container.setVisible(false);
    }
  }

  private preview(): void {
    const species = this.finds[this.list.index];
    if (species === undefined) return;
    this.sprite.setTexture(creatureKey(species.id), ADULT_FRAME);
    this.centre(this.name.setText(species.name));
    const { unit, part } = species.dex.period;
    this.centre(this.period.setText(t().geologicUnit(unit, part)));
    const read = this.context.session.data.dex.fossils[species.id] === "read";
    prompt(this.context, read ? fossilReading(species.id) : t().menu.fossils.unread(species.name));
  }

  private centre(text: GameObjects.BitmapText): void {
    text.setX(PREVIEW.x + Math.floor((PREVIEW.width - text.width) / 2));
  }
}

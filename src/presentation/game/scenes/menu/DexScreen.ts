import type { GameObjects } from "phaser";
import { CREATURE_TYPE_NAMES } from "@/content/creatureTypes";
import { catalog } from "@/content/catalog";
import { dexListings, dexTotals, type DexListing } from "@/domain/save/dex";
import { creatureKey, PLACEHOLDER_TEXTURE } from "../../assets";
import { stageFrame } from "../../sprites/creatureFrame";
import { formatDexNumber } from "../../text/format";
import { addText } from "../../text/pixelFont";
import { Menu } from "../../ui/Menu";
import { addWindow } from "../../ui/window";
import type { DexEntryScreen } from "./DexEntryScreen";
import { prompt, type MenuContext } from "./MenuContext";
import { MENU_DEPTH, MENU_LAYOUT } from "./menuLayout";

const MAIN = MENU_LAYOUT.main;
const LIST = { x: MAIN.x + 18, y: MAIN.y + 44, rowHeight: 22, rows: 9 } as const;
const PREVIEW = { x: MAIN.x + 328, y: MAIN.y + 38, width: 282, height: 206 } as const;
const UNKNOWN_NAME = "----------";
const ADULT_FRAME = stageFrame("adult");

/** Every species in dex order with a preview of the highlighted one. */
export class DexScreen {
  private readonly container: GameObjects.Container;
  private readonly list: Menu;
  private readonly totals: GameObjects.BitmapText;
  private readonly sprite: GameObjects.Sprite;
  private readonly name: GameObjects.BitmapText;
  private listings: readonly DexListing[] = [];

  constructor(
    private readonly context: MenuContext,
    private readonly entry: DexEntryScreen,
  ) {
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
    this.totals = addText(scene, 0, MAIN.y + 16, "");
    this.sprite = scene.add
      .sprite(PREVIEW.x + PREVIEW.width / 2, PREVIEW.y + 152, PLACEHOLDER_TEXTURE)
      .setOrigin(0.5, 1);
    this.name = addText(scene, 0, PREVIEW.y + 166, "");
    this.container = scene.add
      .container(0, 0, [
        addWindow(scene, MAIN.x, MAIN.y, MAIN.width, MAIN.height),
        addText(scene, LIST.x, MAIN.y + 16, "DINO-DEX"),
        this.totals,
        ...this.list.objects,
        addWindow(scene, PREVIEW.x, PREVIEW.y, PREVIEW.width, PREVIEW.height),
        this.sprite,
        this.name,
      ])
      .setDepth(MENU_DEPTH.screens)
      .setVisible(false);
  }

  async open(): Promise<void> {
    const { flow, session } = this.context;
    const { dex } = session.data;
    this.listings = dexListings(catalog.allSpecies, dex);
    const { seen, caught } = dexTotals(dex);
    this.totals.setText(`Seen ${seen}   Caught ${caught}`);
    this.totals.setX(MAIN.x + MAIN.width - 18 - this.totals.width);
    this.list.setItems(
      this.listings.map(
        ({ species, status }) =>
          `${formatDexNumber(species.dexNumber)} ${status === "unknown" ? UNKNOWN_NAME : species.name}`,
      ),
      this.listings.map(({ status }) => status !== "unknown"),
    );
    this.list.select(0);
    this.preview();
    this.container.setVisible(true);
    try {
      for (;;) {
        const index = await flow.choose(this.list, true, () => this.preview());
        if (index === null) return;
        const listing = this.listings[index];
        if (listing === undefined || listing.status === "unknown") continue;
        await this.entry.open(listing.species, listing.status);
      }
    } finally {
      this.container.setVisible(false);
    }
  }

  private preview(): void {
    const listing = this.listings[this.list.index];
    if (listing === undefined) return;
    const { species, status } = listing;
    const known = status !== "unknown";
    this.sprite.setVisible(known);
    if (known) this.sprite.setTexture(creatureKey(species.id), ADULT_FRAME);
    this.name.setText(known ? species.name : "???");
    this.name.setX(PREVIEW.x + Math.floor((PREVIEW.width - this.name.width) / 2));
    prompt(
      this.context,
      status === "caught"
        ? `${species.name}: ${species.types.map((type) => CREATURE_TYPE_NAMES[type]).join(" / ")}. Tamed!`
        : status === "seen"
          ? `${species.name} has been seen, but not tamed yet.`
          : "Not discovered yet.",
    );
  }
}

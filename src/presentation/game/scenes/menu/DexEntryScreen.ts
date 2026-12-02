import type { GameObjects } from "phaser";
import { CREATURE_TYPE_NAMES } from "@/content/creatureTypes";
import type { Species } from "@/domain/creature/species";
import type { DexStatus } from "@/domain/save/dex";
import { creatureKey, PLACEHOLDER_TEXTURE } from "../../assets";
import { FONT_LAYOUT } from "../../text/fontLayout";
import { formatDexNumber, formatInteger } from "../../text/format";
import { addText } from "../../text/pixelFont";
import { wrapText } from "../../text/wrap";
import { stageFrame } from "../../sprites/creatureFrame";
import { UI_COLORS } from "../../ui/colors";
import { addWindow } from "../../ui/window";
import type { MenuContext } from "./MenuContext";
import { MENU_DEPTH, MENU_LAYOUT } from "./menuLayout";

const PAGE = MENU_LAYOUT.page;
const PORTRAIT = { x: PAGE.x + 14, y: PAGE.y + 14, width: 172, height: 172 } as const;
const INFO_X = PORTRAIT.x + PORTRAIT.width + 20;
const TEXT_Y = PORTRAIT.y + PORTRAIT.height + 16;
const TEXT_CHARS = Math.floor((PAGE.width - 40) / FONT_LAYOUT.cellWidth);
const UNKNOWN = "???";
const ADULT_FRAME = stageFrame("adult");

/** One species' Dino-Dex page. Details stay hidden until the species has been tamed. */
export class DexEntryScreen {
  private readonly container: GameObjects.Container;
  private readonly sprite: GameObjects.Sprite;
  private readonly header: GameObjects.BitmapText;
  private readonly facts: GameObjects.BitmapText;
  private readonly text: GameObjects.BitmapText;

  constructor(private readonly context: MenuContext) {
    const { scene } = context;
    this.sprite = scene.add
      .sprite(
        PORTRAIT.x + PORTRAIT.width / 2,
        PORTRAIT.y + PORTRAIT.height - 16,
        PLACEHOLDER_TEXTURE,
      )
      .setOrigin(0.5, 1);
    this.header = addText(scene, INFO_X, PORTRAIT.y + 8, "");
    this.facts = addText(scene, INFO_X, PORTRAIT.y + 60, "");
    this.text = addText(scene, PORTRAIT.x + 6, TEXT_Y, "");
    this.container = scene.add
      .container(0, 0, [
        addWindow(scene, PAGE.x, PAGE.y, PAGE.width, PAGE.height),
        addWindow(scene, PORTRAIT.x, PORTRAIT.y, PORTRAIT.width, PORTRAIT.height),
        this.sprite,
        this.header,
        this.facts,
        this.text,
        addText(scene, PORTRAIT.x + 6, PAGE.y + PAGE.height - 24, "B Back", UI_COLORS.muted),
      ])
      .setDepth(MENU_DEPTH.pages)
      .setVisible(false);
  }

  async open(species: Species, status: Exclude<DexStatus, "unknown">): Promise<void> {
    const { flow, controls } = this.context;
    this.render(species, status === "caught");
    this.container.setVisible(true);
    await flow.until(() => controls.justPressed("a") || controls.justPressed("b"));
    this.container.setVisible(false);
  }

  private render(species: Species, caught: boolean): void {
    const { dex } = species;
    this.sprite.setTexture(creatureKey(species.id), ADULT_FRAME);
    this.header.setText(
      `No.${formatDexNumber(species.dexNumber)}  ${species.name}\n"${caught ? dex.meaning : UNKNOWN}"`,
    );
    const sizeLabel = dex.size.kind === "length" ? "Length" : "Wingspan";
    const size = caught ? `${dex.size.meters} m` : UNKNOWN;
    this.facts.setText(
      [
        `Type     ${species.types.map((type) => CREATURE_TYPE_NAMES[type]).join(" / ")}`,
        `Period   ${dex.period}`,
        `${sizeLabel.padEnd(9)}${size}`,
        `Weight   ${caught ? `${formatInteger(dex.weightKg)} kg` : UNKNOWN}`,
      ].join("\n"),
    );
    const text = caught
      ? [...wrapText(dex.description, TEXT_CHARS), "", ...wrapText(dex.funFact, TEXT_CHARS)]
      : ["Tame one to learn more about it."];
    this.text.setText(text.join("\n"));
  }
}

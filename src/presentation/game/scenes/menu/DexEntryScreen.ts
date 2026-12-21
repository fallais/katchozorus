import type { GameObjects } from "phaser";
import type { Species } from "@/domain/creature/species";
import type { DexStatus } from "@/domain/save/dex";
import { creatureKey, PLACEHOLDER_TEXTURE } from "../../assets";
import { FONT_LAYOUT } from "../../text/fontLayout";
import { controlHints } from "../../i18n/controlHints";
import { periodText, speciesText, t, typeNames } from "../../i18n/language";
import { formatDexNumber } from "../../text/format";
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
const FACT_CHARS = Math.floor((PAGE.x + PAGE.width - 18 - INFO_X) / FONT_LAYOUT.cellWidth);
const ADULT_FRAME = stageFrame("adult");

/** What the page needs from the scene showing it: the start menu, or a battle after a first catch. */
export type DexEntryContext = Pick<MenuContext, "scene" | "flow" | "controls">;

/** One species' Dino-Dex page. Details stay hidden until the species has been tamed. */
export class DexEntryScreen {
  private readonly container: GameObjects.Container;
  private readonly sprite: GameObjects.Sprite;
  private readonly header: GameObjects.BitmapText;
  private readonly facts: GameObjects.BitmapText;
  private readonly text: GameObjects.BitmapText;

  constructor(
    private readonly context: DexEntryContext,
    depth: number = MENU_DEPTH.pages,
  ) {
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
        addText(
          scene,
          PORTRAIT.x + 6,
          PAGE.y + PAGE.height - 24,
          controlHints([["b", t().common.back]]),
          UI_COLORS.muted,
        ),
      ])
      .setDepth(depth)
      .setVisible(false);
  }

  async open(species: Species, status: Exclude<DexStatus, "unknown">): Promise<void> {
    const { flow, controls } = this.context;
    this.render(species, status === "caught");
    this.container.setVisible(true);
    await flow.until(() => controls.confirmPressed() || controls.justPressed("b"));
    this.container.setVisible(false);
  }

  private render(species: Species, caught: boolean): void {
    const { dex } = species;
    const messages = t().menu.dex;
    const unknown = t().common.unknown;
    const text = speciesText(species.id);
    this.sprite.setTexture(creatureKey(species.id), ADULT_FRAME);
    this.header.setText(
      `${messages.number(formatDexNumber(species.dexNumber))}  ${species.name}\n"${caught ? text.meaning : unknown}"`,
    );
    this.facts.setText(
      [
        messages.facts(
          typeNames(species.types),
          dex.size.kind === "length" ? messages.length : messages.wingspan,
          caught ? messages.meters(t().number(dex.size.meters)) : unknown,
          caught ? messages.kilograms(t().number(dex.weightKg)) : unknown,
        ),
        "",
        `${messages.period}:`,
        ...wrapText(periodText(dex.period), FACT_CHARS),
      ].join("\n"),
    );
    const body = caught
      ? [...wrapText(text.description, TEXT_CHARS), "", ...wrapText(text.funFact, TEXT_CHARS)]
      : [messages.tameToLearn];
    this.text.setText(body.join("\n"));
  }
}

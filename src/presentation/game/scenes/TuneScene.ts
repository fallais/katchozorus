import { Scene, type GameObjects } from "phaser";
import { getItem } from "@/content/catalog";
import { musicOfTheme } from "@/content/music";
import { getTune, type TuneContent } from "@/content/tunes";
import {
  isAnsweredAt,
  isFinished,
  noteSeconds,
  PERFORMANCE_START,
  pressKey,
  tuneKeys,
  tuneTimeline,
  type Performance,
  type TuneKey,
} from "@/domain/music/tune";
import { themeOf } from "../assets";
import type { GameServices } from "../GameServices";
import type { InputController } from "../input/InputController";
import type { SessionStore } from "../SessionStore";
import { t, tuneText } from "../i18n/language";
import { FONT_LAYOUT } from "../text/fontLayout";
import { addText } from "../text/pixelFont";
import { UI_COLORS } from "../ui/colors";
import { addMessageBox, type MessageBox } from "../ui/MessageBox";
import { SceneFlow } from "../ui/SceneFlow";
import { centreStage } from "../ui/stage";
import { addWindow } from "../ui/window";
import { SCREEN_HEIGHT, SCREEN_WIDTH } from "../display";
import { MENU_LAYOUT } from "./menu/menuLayout";
import { MAX_FRAME_DELTA_MS, SCENE_KEYS } from "./sceneKeys";

export interface TuneData {
  /** The instrument taken out of the bag. */
  readonly itemId: string;
  /** The paused scene to hand back to once the pipe is put away. */
  readonly returnTo: string;
}

const PANEL = { x: 60, y: 30, width: 520, height: 226 } as const;
/** Where a phrase's notes are laid out: left to right in time, higher on screen for higher notes. */
const STAVE = { left: 110, right: 530, top: 106, bottom: 170 } as const;
const NOTE = { size: 12, nextSize: 16, arrowGap: 5, arrowSize: 5 } as const;
const PIPS = { y: PANEL.y + 40, size: 6, gap: 6 } as const;
const PIPE = { x: 170, y: 208, width: 300, height: 16, holeSize: 8, mouthWidth: 22 } as const;
const BONE = { light: 0xf2ead2, mid: 0xdccfa8, dark: 0xa89868, hole: 0x2a2418 } as const;
/** Far enough past the stage to cover the largest view the game grows to. */
const VEIL_MARGIN = 1280;
const VEIL_ALPHA = 0.6;
/** A breath between phrases, and before the tune is played back. */
const BREATH_MS = 700;
/**
 * Small fliers whistle back: a few quick calls far above the pipe, on notes of its own mode. Each
 * call is its notes' pitches, then the silence after it.
 */
const ANSWER = {
  firstCallMs: 900,
  noteMs: 90,
  calls: [
    { pitches: [93, 98], restMs: 650 },
    { pitches: [93, 98, 93], restMs: 900 },
    { pitches: [91, 98], restMs: 400 },
  ],
} as const;

type NoteState = "ahead" | "next" | "played";

/**
 * Playing an instrument from the bag, over the paused menu: the tune is traced phrase by phrase,
 * one key per note, then heard once in its own rhythm. In its home, something answers.
 */
export class TuneScene extends Scene {
  private flow!: SceneFlow;
  private message!: MessageBox;
  private tune!: TuneContent;
  private keys: readonly (readonly TuneKey[])[] = [];
  private pitches: readonly number[] = [];
  private notes!: GameObjects.Graphics;
  private pips!: GameObjects.Graphics;
  private holes!: GameObjects.Graphics;
  private shownPhrase = -1;

  constructor(
    private readonly services: GameServices,
    private readonly controls: InputController,
    private readonly sessions: SessionStore,
  ) {
    super(SCENE_KEYS.tune);
  }

  create(data: TuneData): void {
    centreStage(this);
    this.scene.bringToTop();
    const { effect } = getItem(data.itemId);
    if (effect.kind !== "instrument") throw new Error(`"${data.itemId}" is not an instrument`);
    this.tune = getTune(effect.tuneId);
    this.keys = tuneKeys(this.tune);
    this.pitches = [...new Set(this.tune.phrases.flat().map((note) => note.pitch))].sort(
      (a, b) => a - b,
    );
    this.shownPhrase = -1;

    this.flow = new SceneFlow(this, this.controls, this.services.sounds);
    this.add
      .graphics()
      .fillStyle(UI_COLORS.ink, VEIL_ALPHA)
      .fillRect(
        -VEIL_MARGIN,
        -VEIL_MARGIN,
        SCREEN_WIDTH + 2 * VEIL_MARGIN,
        SCREEN_HEIGHT + 2 * VEIL_MARGIN,
      );
    addWindow(this, PANEL.x, PANEL.y, PANEL.width, PANEL.height);
    const title = tuneText(this.tune.id).name;
    const heading = title.charAt(0).toLocaleUpperCase() + title.slice(1);
    addText(
      this,
      PANEL.x + Math.floor((PANEL.width - heading.length * FONT_LAYOUT.cellWidth) / 2),
      PANEL.y + 18,
      heading,
    );
    this.pips = this.add.graphics();
    this.notes = this.add.graphics();
    this.drawPipe();
    this.holes = this.add.graphics();
    this.lightHole(null);
    this.message = addMessageBox(this, MENU_LAYOUT.message);

    this.run(data).catch(reportError);
  }

  override update(_time: number, rawDelta: number): void {
    this.flow.update(Math.min(rawDelta, MAX_FRAME_DELTA_MS));
  }

  private async run(data: TuneData): Promise<void> {
    const session = this.sessions.current;
    const text = tuneText(this.tune.id);
    this.services.music.play(null);
    this.showPhrase(PERFORMANCE_START);
    await this.say(text.begin);

    if (await this.perform()) {
      const { mapId } = session.data.player;
      const answered = isAnsweredAt(this.tune, mapId, session.standingIn);
      const performed = session.perform(data.itemId);
      await this.say(t().tune.known);
      const heard = await this.playBack();
      if (heard && answered) await this.answer();
      this.lightHole(null);
      for (const line of answered ? text.answered : text.unanswered) await this.say(line);
      if (performed.ok && performed.value) {
        this.services.sounds.play("questDone");
        await this.say(t().quests.placeReached);
      }
    } else {
      this.lightHole(null);
      await this.say(t().tune.lowered);
    }

    this.services.music.play(musicOfTheme(themeOf(session.data.player.mapId)));
    this.scene.resume(data.returnTo);
    this.scene.stop();
  }

  /** The player traces the tune key by key; resolves `false` if they put the pipe away. */
  private async perform(): Promise<boolean> {
    let at: Performance = PERFORMANCE_START;
    this.message.typewriter.showInstantly(t().tune.keys);
    while (!isFinished(this.tune, at)) {
      this.showPhrase(at);
      const key = await this.nextKey();
      if (key === null) return false;
      const pressed = pressKey(this.tune, at, key);
      if (pressed.kind === "slip") {
        this.services.sounds.play("denied");
        this.lightHole(null);
      } else {
        this.services.instrument.sound(pressed.note.pitch, noteSeconds(this.tune, pressed.note));
        this.lightHole(pressed.note.pitch);
        if (pressed.phraseDone) {
          this.showPhrase({ phrase: at.phrase, note: at.note + 1 });
          if (!(await this.rest(noteSeconds(this.tune, pressed.note) * 1000 + BREATH_MS))) {
            return false;
          }
        }
      }
      at = pressed.next;
    }
    return true;
  }

  /** Waits for a tune key, or `null` when the player backs out. */
  private async nextKey(): Promise<TuneKey | null> {
    let key: TuneKey | null = null;
    await this.flow.until(() => {
      if (this.controls.justPressed("b")) return true;
      if (this.controls.justPressed("up")) key = "up";
      else if (this.controls.justPressed("down")) key = "down";
      else if (this.controls.justPressed("right") || this.controls.justPressed("a")) key = "hold";
      return key !== null;
    });
    return key;
  }

  /** The whole tune in its own rhythm; resolves `false` if the player stops listening. */
  private async playBack(): Promise<boolean> {
    this.message.typewriter.showInstantly(t().tune.listening);
    this.services.instrument.drone(this.tune.drone);
    try {
      for (const timed of tuneTimeline(this.tune)) {
        this.showPhrase({ phrase: timed.phrase, note: timed.note + 1 });
        this.services.instrument.sound(timed.pitch, timed.seconds);
        this.lightHole(timed.pitch);
        if (!(await this.rest(timed.seconds * 1000))) return false;
      }
      return await this.rest(BREATH_MS);
    } finally {
      this.services.instrument.drone(null);
    }
  }

  private async answer(): Promise<void> {
    this.lightHole(null);
    this.message.typewriter.showInstantly("");
    if (!(await this.rest(ANSWER.firstCallMs))) return;
    for (const call of ANSWER.calls) {
      for (const pitch of call.pitches) {
        this.services.instrument.sound(pitch, ANSWER.noteMs / 1000);
        if (!(await this.rest(ANSWER.noteMs))) return;
      }
      if (!(await this.rest(call.restMs))) return;
    }
  }

  /** Lets time pass; resolves `false` as soon as the player presses B. */
  private async rest(ms: number): Promise<boolean> {
    let left = ms;
    let stopped = false;
    await this.flow.until((delta) => {
      stopped = this.controls.justPressed("b");
      left -= delta;
      return stopped || left <= 0;
    });
    return !stopped;
  }

  private say(text: string): Promise<void> {
    return this.flow.say(this.message.typewriter, text);
  }

  /** Draws the phrase being played, with every note before `at` already sounded. */
  private showPhrase(at: Performance): void {
    const phrase = this.tune.phrases[at.phrase] ?? [];
    const keys = this.keys[at.phrase] ?? [];
    if (at.phrase !== this.shownPhrase) {
      this.shownPhrase = at.phrase;
      this.drawPips(at.phrase);
    }
    this.notes.clear();
    phrase.forEach((note, i) => {
      const state: NoteState = i < at.note ? "played" : i === at.note ? "next" : "ahead";
      const { x, y } = this.notePlace(phrase.length, i, note.pitch);
      const size = state === "next" ? NOTE.nextSize : NOTE.size;
      const half = size / 2;
      this.notes
        .fillStyle(UI_COLORS.ink)
        .fillRect(x - half, y - half, size, size)
        .fillStyle(
          state === "played"
            ? UI_COLORS.amber
            : state === "next"
              ? UI_COLORS.paperLight
              : UI_COLORS.shade,
        )
        .fillRect(x - half + 2, y - half + 2, size - 4, size - 4);
      this.drawArrow(
        keys[i] ?? "hold",
        x,
        y - NOTE.nextSize / 2 - NOTE.arrowGap - NOTE.arrowSize,
        state === "ahead" ? UI_COLORS.muted : UI_COLORS.ink,
      );
    });
  }

  /** The key a note asks for, as an arrowhead centred on a point above it. */
  private drawArrow(key: TuneKey, x: number, y: number, color: number): void {
    const size = NOTE.arrowSize;
    this.notes.fillStyle(color);
    if (key === "up") this.notes.fillTriangle(x - size, y + size, x + size, y + size, x, y - size);
    else if (key === "down") {
      this.notes.fillTriangle(x - size, y - size, x + size, y - size, x, y + size);
    } else this.notes.fillTriangle(x - size, y - size, x - size, y + size, x + size, y);
  }

  private notePlace(count: number, index: number, pitch: number): { x: number; y: number } {
    const lowest = this.pitches[0] ?? pitch;
    const highest = this.pitches.at(-1) ?? pitch;
    const span = Math.max(1, highest - lowest);
    const step = (STAVE.right - STAVE.left) / Math.max(1, count - 1);
    return {
      x: Math.round(STAVE.left + index * step),
      y: Math.round(STAVE.bottom - ((pitch - lowest) / span) * (STAVE.bottom - STAVE.top)),
    };
  }

  /** One pip per phrase, filled up to the one being played. */
  private drawPips(current: number): void {
    const count = this.tune.phrases.length;
    const width = count * PIPS.size + (count - 1) * PIPS.gap;
    const left = PANEL.x + Math.floor((PANEL.width - width) / 2);
    this.pips.clear();
    for (let i = 0; i < count; i += 1) {
      this.pips
        .fillStyle(i <= current ? UI_COLORS.ink : UI_COLORS.shade)
        .fillRect(left + i * (PIPS.size + PIPS.gap), PIPS.y, PIPS.size, PIPS.size);
    }
  }

  private drawPipe(): void {
    const { x, y, width, height, mouthWidth } = PIPE;
    this.add
      .graphics()
      .fillStyle(UI_COLORS.ink)
      .fillRect(x - 2, y - 2, width + 4, height + 4)
      .fillRect(x - 6, y - 4, 8, height + 8)
      .fillRect(x + width - 2, y - 4, 8, height + 8)
      .fillStyle(BONE.mid)
      .fillRect(x, y, width, height)
      .fillRect(x - 4, y - 2, 6, height + 4)
      .fillRect(x + width, y - 2, 4, height + 4)
      .fillStyle(BONE.light)
      .fillRect(x, y, width, 4)
      .fillStyle(BONE.dark)
      .fillRect(x, y + height - 3, width, 3)
      .fillRect(x + mouthWidth, y, 2, height);
  }

  /** Lights the hole a pitch speaks from, the lowest furthest from the mouth; `null` lights none. */
  private lightHole(pitch: number | null): void {
    const { x, y, width, height, holeSize, mouthWidth } = PIPE;
    const count = this.pitches.length;
    const run = width - mouthWidth - 3 * holeSize;
    const step = count > 1 ? run / (count - 1) : 0;
    this.holes.clear();
    this.pitches.forEach((each, i) => {
      const holeX = Math.round(x + mouthWidth + holeSize + (count - 1 - i) * step);
      this.holes
        .fillStyle(each === pitch ? UI_COLORS.amber : BONE.hole)
        .fillRect(holeX, y + (height - holeSize) / 2, holeSize, holeSize);
    });
  }
}

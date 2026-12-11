import type { GameObjects } from "phaser";
import type { Account, AccountError, AccountGateway } from "@/application/ports/AccountGateway";
import { nextVolumeStep, volumeOfStep } from "@/application/settings/volume";
import { ok, type Result } from "@/domain/shared/result";
import { currentLanguage, t } from "../../i18n/language";
import type { SettingsStore } from "../../SettingsStore";
import { FONT_LAYOUT } from "../../text/fontLayout";
import { Menu } from "../../ui/Menu";
import type { TextEntry } from "../../ui/TextEntry";
import { addWindow } from "../../ui/window";
import { prompt, say, type MenuContext } from "./MenuContext";
import { MENU_DEPTH, MENU_LAYOUT } from "./menuLayout";

const PANEL = { width: 300, rowHeight: 28, padding: 18 } as const;
const ROWS = ["music", "effects", "fullScreen", "account", "back"] as const;
type Row = (typeof ROWS)[number];
type AccountStatus = Result<Account | null, AccountError>;

/** Settings that belong to the device rather than the save: music, full screen and the online backup. */
export class OptionsScreen {
  private readonly menu: Menu;
  private readonly panel: GameObjects.Container;

  constructor(
    private readonly context: MenuContext,
    private readonly preferences: SettingsStore,
    private readonly account: AccountGateway | null,
    private readonly textEntry: TextEntry,
  ) {
    const { scene } = context;
    const main = MENU_LAYOUT.main;
    const height = (ROWS.length - 1) * PANEL.rowHeight + 2 * PANEL.padding + FONT_LAYOUT.cellHeight;
    const x = main.x + Math.floor((main.width - PANEL.width) / 2);
    const y = main.y + 40;
    this.menu = new Menu(scene, {
      x: x + PANEL.padding,
      y: y + PANEL.padding,
      columns: 1,
      columnWidth: 0,
      rowHeight: PANEL.rowHeight,
      capacity: ROWS.length,
    });
    this.panel = scene.add
      .container(0, 0, [addWindow(scene, x, y, PANEL.width, height), ...this.menu.objects])
      .setDepth(MENU_DEPTH.screens)
      .setVisible(false);
  }

  async open(): Promise<void> {
    const { flow } = this.context;
    this.menu.select(0);
    this.panel.setVisible(true);
    const account = this.account;
    try {
      prompt(this.context, t().menu.options.checking);
      let status: AccountStatus = account === null ? ok(null) : await account.current();
      const rows = ROWS.filter(
        (row) =>
          (row !== "fullScreen" || document.fullscreenEnabled) &&
          (row !== "account" || account !== null),
      );
      for (;;) {
        const signedIn = status.ok ? status.value : null;
        this.menu.setItems(rows.map((row) => this.label(row, signedIn)));
        prompt(this.context, this.describe(status));
        const index = await flow.choose(this.menu, true);
        const row: Row = index === null ? "back" : (rows[index] ?? "back");
        if (row === "back") return;
        if (row === "music") {
          await this.preferences.update({
            musicVolume: nextVolumeStep(this.preferences.current.musicVolume),
          });
        } else if (row === "effects") {
          await this.preferences.update({
            effectsVolume: nextVolumeStep(this.preferences.current.effectsVolume),
          });
        } else if (row === "fullScreen") await this.toggleFullScreen();
        else if (account !== null) {
          status =
            signedIn === null
              ? await this.signIn(account, status)
              : await this.signOut(account, status);
        }
      }
    } finally {
      this.panel.setVisible(false);
    }
  }

  private label(row: Row, signedIn: Account | null): string {
    const text = t();
    if (row === "music") {
      const percent = Math.round(volumeOfStep(this.preferences.current.musicVolume) * 100);
      return text.menu.options.music(percent);
    }
    if (row === "effects") {
      const percent = Math.round(volumeOfStep(this.preferences.current.effectsVolume) * 100);
      return text.menu.options.effects(percent);
    }
    if (row === "fullScreen")
      return text.menu.options.fullScreen(document.fullscreenElement !== null);
    if (row === "account") return signedIn === null ? text.account.signIn : text.account.signOut;
    return text.menu.options.back;
  }

  private describe(status: AccountStatus): string {
    const text = t().account;
    if (!status.ok) return text[status.error.kind];
    return status.value === null ? text.deviceOnly : text.signedIn(status.value.email);
  }

  private async toggleFullScreen(): Promise<void> {
    try {
      if (document.fullscreenElement === null) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    } catch {
      await say(this.context, t().menu.options.fullScreenFailed);
    }
  }

  /** Sends a sign-in link; the account only changes once the player opens it, which reloads the game. */
  private async signIn(account: AccountGateway, status: AccountStatus): Promise<AccountStatus> {
    const { flow, yesNo } = this.context;
    const text = t().account;
    prompt(this.context, t().menu.options.signInQuestion);
    if (!(await yesNo.ask(flow))) return status;
    const email = await this.textEntry.ask({
      label: text.email,
      submit: text.send,
      cancel: text.cancel,
    });
    if (email === null || email === "") return status;
    prompt(this.context, text.sending);
    const sent = await account.sendSignInLink(email, currentLanguage());
    await say(this.context, sent.ok ? text.linkSent(email) : text[sent.error.kind]);
    return status;
  }

  private async signOut(account: AccountGateway, status: AccountStatus): Promise<AccountStatus> {
    const { flow, yesNo } = this.context;
    prompt(this.context, t().menu.options.signOutQuestion);
    if (!(await yesNo.ask(flow, false))) return status;
    const result = await account.signOut();
    if (!result.ok) {
      await say(this.context, t().account[result.error.kind]);
      return status;
    }
    await say(this.context, t().menu.options.signedOut);
    return ok(null);
  }
}

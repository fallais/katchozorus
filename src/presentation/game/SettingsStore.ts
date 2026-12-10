import type { Settings } from "@/application/settings/Settings";
import { volumeOfStep } from "@/application/settings/volume";
import type { GameServices } from "./GameServices";

/** The player's settings for every scene, applied the moment they change and remembered. */
export class SettingsStore {
  constructor(
    private settings: Settings,
    private readonly services: GameServices,
  ) {
    services.music.setVolume(volumeOfStep(settings.musicVolume));
  }

  get current(): Settings {
    return this.settings;
  }

  async update(change: Partial<Settings>): Promise<void> {
    this.settings = { ...this.settings, ...change };
    this.services.music.setVolume(volumeOfStep(this.settings.musicVolume));
    // A failed write only means the choice is not remembered next time; it still applies now.
    await this.services.saveSettings(this.settings);
  }
}

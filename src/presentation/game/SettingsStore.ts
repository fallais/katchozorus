import type { Settings } from "@/application/settings/Settings";
import { volumeOfStep } from "@/application/settings/volume";
import type { GameServices } from "./GameServices";

/** The player's settings for every scene, applied the moment they change and remembered. */
export class SettingsStore {
  constructor(
    private settings: Settings,
    private readonly services: GameServices,
  ) {
    this.apply();
  }

  get current(): Settings {
    return this.settings;
  }

  async update(change: Partial<Settings>): Promise<void> {
    this.settings = { ...this.settings, ...change };
    this.apply();
    // A failed write only means the choice is not remembered next time; it still applies now.
    await this.services.saveSettings(this.settings);
  }

  private apply(): void {
    this.services.music.setVolume(volumeOfStep(this.settings.musicVolume));
    this.services.sounds.setVolume(volumeOfStep(this.settings.effectsVolume));
    this.services.instrument.setVolume(volumeOfStep(this.settings.effectsVolume));
  }
}

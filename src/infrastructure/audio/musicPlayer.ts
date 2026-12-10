import type { MusicPlayer } from "@/application/ports/MusicPlayer";

/** A track that is sounding. Fading it out also releases its decoded audio. */
export interface MusicVoice {
  fadeOut(): void;
}

/** Where decoded music is played; `Decoded` is the platform's audio buffer. */
export interface MusicOutput<Decoded> {
  /** Loops the track, fading in from silence when `fadeIn` is set, otherwise at once. */
  start(decoded: Decoded, fadeIn: boolean): MusicVoice;
  setVolume(volume: number): void;
}

export interface MusicPlayerDependencies<Decoded> {
  fetchTrack(trackId: string): Promise<ArrayBuffer>;
  /** Works before the platform lets audio play, so the first track is ready when it does. */
  decode(data: ArrayBuffer): Promise<Decoded>;
  /** Settles once the platform lets audio play, typically after the player's first input. */
  readonly output: Promise<MusicOutput<Decoded>>;
  report(trackId: string, error: unknown): void;
}

/**
 * Only the wanted track is downloaded and decoded, and only while the volume is up: decoded music
 * takes tens of megabytes, so a track that fades out is dropped and fetched again if it returns.
 * The first track answers the player's first input and starts at once; later ones fade in so that
 * crossing into another land does not jolt.
 */
export function createMusicPlayer<Decoded>(
  dependencies: MusicPlayerDependencies<Decoded>,
): MusicPlayer {
  let wanted: string | null = null;
  let volume = 1;
  let playing: { readonly trackId: string; readonly voice: MusicVoice } | null = null;
  let hasPlayed = false;
  const loading = new Set<string>();

  const target = (): string | null => (volume > 0 ? wanted : null);

  const load = async (trackId: string): Promise<void> => {
    loading.add(trackId);
    try {
      const data = await dependencies.fetchTrack(trackId);
      if (target() !== trackId) return;
      const decoded = await dependencies.decode(data);
      const output = await dependencies.output;
      if (target() !== trackId || playing !== null) return;
      playing = { trackId, voice: output.start(decoded, hasPlayed) };
      hasPlayed = true;
    } catch (error) {
      dependencies.report(trackId, error);
    } finally {
      loading.delete(trackId);
    }
  };

  const sync = (): void => {
    const trackId = target();
    if (playing !== null && playing.trackId !== trackId) {
      playing.voice.fadeOut();
      playing = null;
    }
    if (trackId === null || playing !== null || loading.has(trackId)) return;
    void load(trackId);
  };

  return {
    play(trackId) {
      if (trackId === wanted) return;
      wanted = trackId;
      sync();
    },

    setVolume(next) {
      volume = Math.min(1, Math.max(0, next));
      const applied = volume;
      dependencies.output.then(
        (output) => output.setVolume(applied),
        () => undefined,
      );
      sync();
    },
  };
}

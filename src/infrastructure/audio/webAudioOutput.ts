import type { SoundCue } from "@/content/soundEffects";
import type { MusicOutput, MusicVoice } from "./musicPlayer";
import type { SoundOutput } from "./soundEffects";

const FADE_IN_SECONDS = 2;
const FADE_OUT_SECONDS = 1.5;
const VOLUME_SMOOTHING_SECONDS = 0.05;
/** Full volume sits 6 dB below the files' level, which played too loud even on laptop speakers. */
const FULL_VOLUME_GAIN = 0.5;

/** Inputs browsers count as the user's permission to start audio. */
const UNLOCKING_EVENTS = ["pointerdown", "pointerup", "keydown", "touchend"] as const;

/** Opus always decodes at 48 kHz, so decoding at that rate never resamples. */
const DECODING_SAMPLE_RATE = 48_000;

/**
 * Decodes without an audio context, which browsers only let start after the player's first input:
 * a decoded buffer plays in any context, so the first track is ready the moment audio is allowed.
 */
export function webAudioDecoder(
  createContext: (options: OfflineAudioContextOptions) => OfflineAudioContext,
): (data: ArrayBuffer) => Promise<AudioBuffer> {
  let context: OfflineAudioContext | null = null;
  return async (data) => {
    context ??= createContext({ numberOfChannels: 2, length: 1, sampleRate: DECODING_SAMPLE_RATE });
    return context.decodeAudioData(data);
  };
}

function startVoice(
  context: AudioContext,
  master: GainNode,
  buffer: AudioBuffer,
  fadeIn: boolean,
): MusicVoice {
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  const fade = context.createGain();
  const now = context.currentTime;
  if (fadeIn) {
    fade.gain.setValueAtTime(0, now);
    fade.gain.linearRampToValueAtTime(1, now + FADE_IN_SECONDS);
  }
  source.connect(fade).connect(master);
  source.start(now);
  return {
    fadeOut() {
      const at = context.currentTime;
      fade.gain.cancelScheduledValues(at);
      fade.gain.setValueAtTime(fade.gain.value, at);
      fade.gain.linearRampToValueAtTime(0, at + FADE_OUT_SECONDS);
      source.onended = () => {
        source.disconnect();
        fade.disconnect();
      };
      source.stop(at + FADE_OUT_SECONDS);
    },
  };
}

function masterGain(context: AudioContext): {
  readonly node: GainNode;
  setVolume(volume: number): void;
} {
  const node = context.createGain();
  node.connect(context.destination);
  return {
    node,
    setVolume(volume) {
      // Loudness is heard on a log scale; squaring makes each volume step sound about even.
      const gain = FULL_VOLUME_GAIN * volume * volume;
      node.gain.setTargetAtTime(gain, context.currentTime, VOLUME_SMOOTHING_SECONDS);
    },
  };
}

export function webMusicOutput(context: AudioContext): MusicOutput<AudioBuffer> {
  const master = masterGain(context);
  return {
    start: (buffer, fadeIn) => startVoice(context, master.node, buffer, fadeIn),
    setVolume: master.setVolume,
  };
}

export function webSoundOutput(context: AudioContext): SoundOutput<AudioBuffer> {
  const master = masterGain(context);
  return {
    play(sprite: AudioBuffer, { start, duration }: SoundCue) {
      const source = context.createBufferSource();
      source.buffer = sprite;
      source.connect(master.node);
      source.onended = () => source.disconnect();
      source.start(context.currentTime, start, duration);
    },
    setVolume: master.setVolume,
  };
}

/**
 * Creates the audio context on the player's first input, since browsers refuse to start one
 * before, and keeps trying to resume it on later inputs until the browser lets it run. Audio
 * pauses while the page is hidden.
 */
export function unlockWebAudio(
  host: Window,
  createContext: () => AudioContext,
  report: (error: unknown) => void,
): Promise<AudioContext> {
  return new Promise((resolve, reject) => {
    let context: AudioContext | null = null;
    const listening = { capture: true, passive: true } as const;

    const stopListening = (): void => {
      for (const type of UNLOCKING_EVENTS) host.removeEventListener(type, unlock, listening);
    };

    const followPage = (running: AudioContext): void => {
      host.document.addEventListener("visibilitychange", () => {
        const change = host.document.hidden ? running.suspend() : running.resume();
        change.catch(report);
      });
    };

    function unlock(): void {
      if (context === null) {
        try {
          context = createContext();
        } catch (error) {
          stopListening();
          reject(error);
          return;
        }
        followPage(context);
        resolve(context);
      }
      const unlocked = context;
      if (unlocked.state === "running") {
        stopListening();
        return;
      }
      unlocked.resume().then(() => {
        if (unlocked.state === "running") stopListening();
      }, report);
    }

    for (const type of UNLOCKING_EVENTS) host.addEventListener(type, unlock, listening);
  });
}

import type { SoundCue } from "@/content/soundEffects";
import type { MusicOutput, MusicVoice } from "./musicPlayer";
import type { ToneOutput } from "./instrument";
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
 * A reed pipe in the manner of a duduk: mostly odd overtones, darkened by a low-pass filter, with
 * breath noise under the note, a slow attack and a small scoop up into the pitch.
 */
const REED = {
  voices: [
    { type: "square", level: 0.34 },
    { type: "sawtooth", level: 0.1 },
  ],
  /** The filter opens with the note's pitch, within these bounds, in hertz. */
  cutoff: { overFundamental: 4.5, min: 900, max: 7000, resonance: 1.2 },
  breath: { hertz: 2600, width: 0.9, level: 0.035 },
  attackSeconds: 0.11,
  releaseSeconds: 0.26,
  /** How fast a note gives way to the next one, as a time constant. */
  cutSeconds: 0.035,
  scoop: { from: 0.972, seconds: 0.09 },
  vibrato: { hertz: 4.8, depth: 0.007, delaySeconds: 0.3, swellSeconds: 0.5 },
  drone: { level: 0.3, fadeSeconds: 1.4 },
} as const satisfies Record<string, unknown> & {
  readonly voices: readonly { type: OscillatorType; level: number }[];
};
const NOISE_SECONDS = 1;

function breathNoise(context: AudioContext): AudioBuffer {
  const buffer = context.createBuffer(1, context.sampleRate * NOISE_SECONDS, context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;
  return buffer;
}

interface ReedVoice {
  /** Everything that sounds, already connected through the filter to `out`. */
  readonly out: GainNode;
  readonly sources: readonly AudioScheduledSourceNode[];
  readonly pitched: readonly OscillatorNode[];
}

/** Builds one reed voice at a frequency; the caller shapes `out` and starts the sources. */
function reedVoice(context: AudioContext, noise: AudioBuffer, frequency: number): ReedVoice {
  const out = context.createGain();
  const filter = context.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = Math.min(
    REED.cutoff.max,
    Math.max(REED.cutoff.min, frequency * REED.cutoff.overFundamental),
  );
  filter.Q.value = REED.cutoff.resonance;
  filter.connect(out);

  const pitched = REED.voices.map((voice) => {
    const oscillator = context.createOscillator();
    oscillator.type = voice.type;
    oscillator.frequency.value = frequency;
    const level = context.createGain();
    level.gain.value = voice.level;
    oscillator.connect(level).connect(filter);
    return oscillator;
  });

  const breath = context.createBufferSource();
  breath.buffer = noise;
  breath.loop = true;
  const band = context.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = REED.breath.hertz;
  band.Q.value = REED.breath.width;
  const breathLevel = context.createGain();
  breathLevel.gain.value = REED.breath.level;
  breath.connect(band).connect(breathLevel).connect(out);

  return { out, sources: [...pitched, breath], pitched };
}

export function webToneOutput(context: AudioContext): ToneOutput {
  const master = masterGain(context);
  const noise = breathNoise(context);
  let cutCurrent: (() => void) | null = null;
  let stopDrone: (() => void) | null = null;
  return {
    sound(frequency, seconds) {
      cutCurrent?.();
      const now = context.currentTime;
      const held = now + Math.max(seconds, REED.attackSeconds);
      const end = held + REED.releaseSeconds;
      const voice = reedVoice(context, noise, frequency);

      voice.out.gain.setValueAtTime(0, now);
      voice.out.gain.linearRampToValueAtTime(1, now + REED.attackSeconds);
      voice.out.gain.setValueAtTime(1, held);
      voice.out.gain.linearRampToValueAtTime(0, end);
      voice.out.connect(master.node);

      const vibrato = context.createOscillator();
      vibrato.frequency.value = REED.vibrato.hertz;
      const sway = context.createGain();
      sway.gain.setValueAtTime(0, now + REED.vibrato.delaySeconds);
      sway.gain.linearRampToValueAtTime(
        frequency * REED.vibrato.depth,
        now + REED.vibrato.delaySeconds + REED.vibrato.swellSeconds,
      );
      vibrato.connect(sway);
      for (const oscillator of voice.pitched) {
        oscillator.frequency.setValueAtTime(frequency * REED.scoop.from, now);
        oscillator.frequency.exponentialRampToValueAtTime(frequency, now + REED.scoop.seconds);
        sway.connect(oscillator.frequency);
      }

      const sources = [...voice.sources, vibrato];
      vibrato.onended = () => {
        voice.out.disconnect();
        sway.disconnect();
      };
      for (const source of sources) {
        source.start(now);
        source.stop(end);
      }
      cutCurrent = () => {
        const at = context.currentTime;
        voice.out.gain.cancelScheduledValues(at);
        voice.out.gain.setTargetAtTime(0, at, REED.cutSeconds);
        for (const source of sources) source.stop(at + 6 * REED.cutSeconds);
      };
    },
    drone(frequency) {
      stopDrone?.();
      stopDrone = null;
      if (frequency === null) return;
      const now = context.currentTime;
      const voice = reedVoice(context, noise, frequency);
      voice.out.gain.setValueAtTime(0, now);
      voice.out.gain.linearRampToValueAtTime(REED.drone.level, now + REED.drone.fadeSeconds);
      voice.out.connect(master.node);
      const [first] = voice.sources;
      if (first !== undefined) first.onended = () => voice.out.disconnect();
      for (const source of voice.sources) source.start(now);
      stopDrone = () => {
        const at = context.currentTime;
        voice.out.gain.cancelScheduledValues(at);
        voice.out.gain.setValueAtTime(voice.out.gain.value, at);
        voice.out.gain.linearRampToValueAtTime(0, at + REED.drone.fadeSeconds);
        for (const source of voice.sources) source.stop(at + REED.drone.fadeSeconds);
      };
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

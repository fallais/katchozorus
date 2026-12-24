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
 * A reed pipe in the manner of a duduk. Its wide double reed on a straight bore gives a dark tone
 * built on the odd overtones, with a hump of body near 1 kHz; notes are slurred into one another
 * rather than struck, the lip sways pitch and loudness together, and it is heard in a room.
 */
const REED = {
  /** Loudness of each overtone, from the fundamental up: the odd ones carry the sound. */
  overtones: [1, 0.1, 0.52, 0.05, 0.24, 0.03, 0.1, 0.02, 0.04],
  level: 0.42,
  /** The low-pass opens only for notes too high to pass it, in hertz. */
  cutoff: { hertz: 2100, overFundamental: 1.6, resonance: 0.7 },
  body: { hertz: 1050, width: 1.4, decibels: 5 },
  breath: { hertz: 1700, width: 0.7, level: 0.05 },
  attackSeconds: 0.14,
  releaseSeconds: 0.32,
  /** A note that arrives while another sounds slides to its pitch and dips, instead of starting. */
  slur: { glideSeconds: 0.07, dip: 0.72, tonguedDip: 0.3, dipSeconds: 0.03, riseSeconds: 0.06 },
  sway: { hertz: 5, pitch: 0.006, loudness: 0.1, delaySeconds: 0.25, swellSeconds: 0.5 },
  drone: { level: 0.28, fadeSeconds: 1.4 },
  room: { seconds: 2.2, decay: 3.2, wet: 0.3 },
} as const;
const NOISE_SECONDS = 1;

function whiteNoise(context: AudioContext, seconds: number): AudioBuffer {
  const buffer = context.createBuffer(
    1,
    Math.ceil(context.sampleRate * seconds),
    context.sampleRate,
  );
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;
  return buffer;
}

/** A room's echo, made from noise that dies away: enough to set the pipe somewhere. */
function roomEcho(context: AudioContext): AudioBuffer {
  const buffer = whiteNoise(context, REED.room.seconds);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) {
    samples[i] = (samples[i] ?? 0) * (1 - i / samples.length) ** REED.room.decay;
  }
  return buffer;
}

interface ReedVoice {
  /** Shaped by the caller: the voice's loudness over time. */
  readonly envelope: GainNode;
  readonly reed: OscillatorNode;
  /** How far the lip sways the pitch, in hertz. */
  readonly pitchSway: GainNode;
  readonly sources: readonly AudioScheduledSourceNode[];
}

interface ReedParts {
  readonly wave: PeriodicWave;
  readonly noise: AudioBuffer;
  /** Where voices go: dry to the master, and through the room. */
  readonly input: GainNode;
}

function reedParts(context: AudioContext, master: GainNode): ReedParts {
  const imaginary = new Float32Array([0, ...REED.overtones]);
  const wave = context.createPeriodicWave(new Float32Array(imaginary.length), imaginary);
  const input = context.createGain();
  input.connect(master);
  const room = context.createConvolver();
  room.buffer = roomEcho(context);
  const wet = context.createGain();
  wet.gain.value = REED.room.wet;
  input.connect(room).connect(wet).connect(master);
  return { wave, noise: whiteNoise(context, NOISE_SECONDS), input };
}

const cutoffFor = (frequency: number): number =>
  Math.max(REED.cutoff.hertz, frequency * REED.cutoff.overFundamental);

/** Builds one voice at a frequency, silent until the caller shapes its envelope and starts it. */
function reedVoice(context: AudioContext, parts: ReedParts, frequency: number): ReedVoice {
  const envelope = context.createGain();
  envelope.gain.value = 0;
  envelope.connect(parts.input);

  const lowPass = context.createBiquadFilter();
  lowPass.type = "lowpass";
  lowPass.frequency.value = cutoffFor(frequency);
  lowPass.Q.value = REED.cutoff.resonance;
  const body = context.createBiquadFilter();
  body.type = "peaking";
  body.frequency.value = REED.body.hertz;
  body.Q.value = REED.body.width;
  body.gain.value = REED.body.decibels;
  body.connect(lowPass).connect(envelope);

  const reed = context.createOscillator();
  reed.setPeriodicWave(parts.wave);
  reed.frequency.value = frequency;
  const level = context.createGain();
  level.gain.value = REED.level;
  reed.connect(level).connect(body);

  const breath = context.createBufferSource();
  breath.buffer = parts.noise;
  breath.loop = true;
  const band = context.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = REED.breath.hertz;
  band.Q.value = REED.breath.width;
  const breathLevel = context.createGain();
  breathLevel.gain.value = REED.breath.level;
  breath.connect(band).connect(breathLevel).connect(envelope);

  const lip = context.createOscillator();
  lip.frequency.value = REED.sway.hertz;
  const pitchSway = context.createGain();
  pitchSway.gain.value = 0;
  lip.connect(pitchSway).connect(reed.frequency);
  const loudnessSway = context.createGain();
  loudnessSway.gain.value = REED.sway.loudness * REED.level;
  lip.connect(loudnessSway).connect(level.gain);

  const sources = [reed, breath, lip];
  reed.onended = () => {
    envelope.disconnect();
    pitchSway.disconnect();
    loudnessSway.disconnect();
  };
  return { envelope, reed, pitchSway, sources };
}

/** Lets the lip's sway of the pitch come in a moment after a note settles. */
function swell(voice: ReedVoice, frequency: number, from: number): void {
  const { gain } = voice.pitchSway;
  gain.cancelScheduledValues(from);
  gain.setValueAtTime(0, from + REED.sway.delaySeconds);
  gain.linearRampToValueAtTime(
    frequency * REED.sway.pitch,
    from + REED.sway.delaySeconds + REED.sway.swellSeconds,
  );
}

export function webToneOutput(context: AudioContext): ToneOutput {
  const master = masterGain(context);
  const parts = reedParts(context, master.node);
  let sounding: { readonly voice: ReedVoice; frequency: number; endsAt: number } | null = null;
  let stopDrone: (() => void) | null = null;

  /** Holds the note, then lets it die away; the voice stops for good once it has. */
  const sustain = (voice: ReedVoice, from: number, seconds: number): number => {
    const held = from + Math.max(seconds, REED.attackSeconds);
    const end = held + REED.releaseSeconds;
    voice.envelope.gain.setValueAtTime(1, held);
    voice.envelope.gain.linearRampToValueAtTime(0, end);
    for (const source of voice.sources) source.stop(end);
    return end;
  };

  return {
    sound(frequency, seconds) {
      const now = context.currentTime;
      if (sounding !== null && now < sounding.endsAt - REED.releaseSeconds / 2) {
        const { voice } = sounding;
        const { slur } = REED;
        const pitch = voice.reed.frequency;
        pitch.cancelScheduledValues(now);
        pitch.setValueAtTime(sounding.frequency, now);
        pitch.exponentialRampToValueAtTime(frequency, now + slur.glideSeconds);
        const loudness = voice.envelope.gain;
        loudness.cancelScheduledValues(now);
        loudness.setValueAtTime(loudness.value, now);
        loudness.linearRampToValueAtTime(
          frequency === sounding.frequency ? slur.tonguedDip : slur.dip,
          now + slur.dipSeconds,
        );
        loudness.linearRampToValueAtTime(1, now + slur.dipSeconds + slur.riseSeconds);
        swell(voice, frequency, now);
        sounding.frequency = frequency;
        sounding.endsAt = sustain(voice, now, seconds);
        return;
      }
      const voice = reedVoice(context, parts, frequency);
      voice.envelope.gain.setValueAtTime(0, now);
      voice.envelope.gain.linearRampToValueAtTime(1, now + REED.attackSeconds);
      swell(voice, frequency, now);
      for (const source of voice.sources) source.start(now);
      sounding = { voice, frequency, endsAt: sustain(voice, now, seconds) };
    },
    drone(frequency) {
      stopDrone?.();
      stopDrone = null;
      if (frequency === null) return;
      const now = context.currentTime;
      const voice = reedVoice(context, parts, frequency);
      const { level, fadeSeconds } = REED.drone;
      voice.envelope.gain.setValueAtTime(0, now);
      voice.envelope.gain.linearRampToValueAtTime(level, now + fadeSeconds);
      for (const source of voice.sources) source.start(now);
      stopDrone = () => {
        const at = context.currentTime;
        voice.envelope.gain.cancelScheduledValues(at);
        voice.envelope.gain.setValueAtTime(voice.envelope.gain.value, at);
        voice.envelope.gain.linearRampToValueAtTime(0, at + fadeSeconds);
        for (const source of voice.sources) source.stop(at + fadeSeconds);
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

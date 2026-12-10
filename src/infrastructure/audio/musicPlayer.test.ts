import { describe, expect, it } from "vitest";
import { createMusicPlayer, type MusicOutput } from "./musicPlayer";

interface Deferred<T> {
  readonly promise: Promise<T>;
  resolve(value: T): void;
  reject(error: unknown): void;
}

function deferred<T>(): Deferred<T> {
  let resolve: (value: T) => void = () => undefined;
  let reject: (error: unknown) => void = () => undefined;
  const promise = new Promise<T>((done, fail) => {
    resolve = done;
    reject = fail;
  });
  return { promise, resolve, reject };
}

const settle = (): Promise<void> => new Promise((done) => setTimeout(done, 0));

function setup(options: { output?: Promise<MusicOutput<string>> } = {}) {
  const fetches = new Map<string, Deferred<ArrayBuffer>>();
  const events: string[] = [];
  const volumes: number[] = [];
  const reports: string[] = [];
  const output: MusicOutput<string> = {
    start(decoded, fadeIn) {
      events.push(`start ${decoded}${fadeIn ? " fading in" : ""}`);
      return { fadeOut: () => void events.push(`fade ${decoded}`) };
    },
    setVolume: (volume) => void volumes.push(volume),
  };
  const player = createMusicPlayer<string>({
    fetchTrack(trackId) {
      events.push(`fetch ${trackId}`);
      const pending = deferred<ArrayBuffer>();
      fetches.set(trackId, pending);
      return pending.promise;
    },
    decode: async (data) => {
      const decoded = new TextDecoder().decode(data);
      events.push(`decode ${decoded}`);
      return decoded;
    },
    output: options.output ?? Promise.resolve(output),
    report: (trackId) => void reports.push(trackId),
  });
  const arrive = async (trackId: string): Promise<void> => {
    fetches.get(trackId)?.resolve(new TextEncoder().encode(trackId).buffer);
    await settle();
  };
  return { player, events, volumes, reports, fetches, output, arrive };
}

describe("music player", () => {
  it("plays a track once it has downloaded", async () => {
    const { player, events, arrive } = setup();
    player.play("title");
    await arrive("title");
    expect(events).toEqual(["fetch title", "decode title", "start title"]);
  });

  it("decodes the first track before the platform lets audio play, then starts it at once", async () => {
    const unlocked = deferred<MusicOutput<string>>();
    const { player, events, output, arrive } = setup({ output: unlocked.promise });
    player.play("title");
    await arrive("title");
    expect(events).toEqual(["fetch title", "decode title"]);
    unlocked.resolve(output);
    await settle();
    expect(events.at(-1)).toBe("start title");
  });

  it("keeps the playing track when it is asked for again", async () => {
    const { player, events, arrive } = setup();
    player.play("jungle");
    await arrive("jungle");
    player.play("jungle");
    await settle();
    expect(events).toEqual(["fetch jungle", "decode jungle", "start jungle"]);
  });

  it("fades the old track out as soon as another is wanted", async () => {
    const { player, events, arrive } = setup();
    player.play("title");
    await arrive("title");
    player.play("jungle");
    expect(events).toEqual([
      "fetch title",
      "decode title",
      "start title",
      "fade title",
      "fetch jungle",
    ]);
    await arrive("jungle");
    expect(events.at(-1)).toBe("start jungle fading in");
  });

  it("drops a download that is no longer wanted when it arrives", async () => {
    const { player, events, arrive } = setup();
    player.play("jungle");
    player.play("highland");
    await arrive("jungle");
    await arrive("highland");
    expect(events).toEqual(["fetch jungle", "fetch highland", "decode highland", "start highland"]);
  });

  it("does not download twice when a track is wanted again while still loading", async () => {
    const { player, events, arrive } = setup();
    player.play("jungle");
    player.play(null);
    player.play("jungle");
    await arrive("jungle");
    expect(events).toEqual(["fetch jungle", "decode jungle", "start jungle"]);
  });

  it("stays silent and downloads nothing while the volume is off", async () => {
    const { player, events, volumes, arrive } = setup();
    player.setVolume(0);
    player.play("title");
    await settle();
    expect(events).toEqual([]);
    player.setVolume(0.6);
    await arrive("title");
    expect(events).toEqual(["fetch title", "decode title", "start title"]);
    expect(volumes).toEqual([0, 0.6]);
  });

  it("releases the playing track when the volume is turned off", async () => {
    const { player, events, arrive } = setup();
    player.play("title");
    await arrive("title");
    player.setVolume(0);
    expect(events.at(-1)).toBe("fade title");
  });

  it("clamps the volume between silent and full", async () => {
    const { player, volumes } = setup();
    player.setVolume(3);
    player.setVolume(-1);
    await settle();
    expect(volumes).toEqual([1, 0]);
  });

  it("reports a failed download and tries again the next time the track is wanted", async () => {
    const { player, events, reports, fetches, arrive } = setup();
    player.play("title");
    fetches.get("title")?.reject(new Error("offline"));
    await settle();
    expect(reports).toEqual(["title"]);
    player.play(null);
    player.play("title");
    await arrive("title");
    expect(events).toEqual(["fetch title", "fetch title", "decode title", "start title"]);
  });

  it("reports when the platform cannot play audio at all", async () => {
    const { player, reports, arrive } = setup({ output: Promise.reject(new Error("no audio")) });
    player.play("title");
    await arrive("title");
    expect(reports).toEqual(["title"]);
  });
});

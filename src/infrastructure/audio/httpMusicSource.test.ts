import { describe, expect, it } from "vitest";
import { createHttpMusicSource } from "./httpMusicSource";

describe("http music source", () => {
  it("fetches the track's file under the assets base URL", async () => {
    const requested: string[] = [];
    const source = createHttpMusicSource("/katchozorus/", (url) => {
      requested.push(url);
      return Promise.resolve(new Response(new Uint8Array([1, 2, 3])));
    });
    const data = await source("tranquil-fields");
    expect(requested).toEqual(["/katchozorus/assets/audio/music/tranquil-fields.webm"]);
    expect(new Uint8Array(data)).toEqual(new Uint8Array([1, 2, 3]));
  });

  it("fails on an HTTP error instead of decoding the error page", async () => {
    const source = createHttpMusicSource("/", () =>
      Promise.resolve(new Response("missing", { status: 404 })),
    );
    await expect(source("borealis")).rejects.toThrow("HTTP 404");
  });
});

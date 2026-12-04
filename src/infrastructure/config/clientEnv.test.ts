import { describe, expect, it } from "vitest";
import { readClientEnv } from "./clientEnv";

describe("client env", () => {
  it("defaults to the full game served from the domain root", () => {
    expect(readClientEnv({})).toEqual({ NEXT_PUBLIC_EDITION: "full", NEXT_PUBLIC_BASE_PATH: "" });
  });

  it("reads the demo edition under a base path", () => {
    expect(
      readClientEnv({ NEXT_PUBLIC_EDITION: "demo", NEXT_PUBLIC_BASE_PATH: "/katchozorus" }),
    ).toEqual({ NEXT_PUBLIC_EDITION: "demo", NEXT_PUBLIC_BASE_PATH: "/katchozorus" });
  });

  it("rejects an unknown edition", () => {
    expect(() => readClientEnv({ NEXT_PUBLIC_EDITION: "beta" })).toThrow(/NEXT_PUBLIC_EDITION/);
  });

  it.each(["katchozorus", "/katchozorus/", "/a b"])("rejects the base path %j", (path) => {
    expect(() => readClientEnv({ NEXT_PUBLIC_BASE_PATH: path })).toThrow(/NEXT_PUBLIC_BASE_PATH/);
  });
});

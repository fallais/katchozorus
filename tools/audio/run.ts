import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const sha256 = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");

/** Downloads once, then reuses the cached copy as long as it still matches its pinned hash. */
export async function fetchPinned(
  name: string,
  download: string,
  pinned: string,
  path: string,
): Promise<string> {
  if (existsSync(path) && sha256(readFileSync(path)) === pinned) return path;
  const response = await fetch(download);
  if (!response.ok) throw new Error(`${name}: download failed with HTTP ${response.status}`);
  const data = new Uint8Array(await response.arrayBuffer());
  const hash = sha256(data);
  if (hash !== pinned) {
    throw new Error(`${name}: the published file changed (sha256 ${hash}); check it, then pin it`);
  }
  writeFileSync(path, data);
  return path;
}

/** Runs a command and resolves with its standard output, failing with the end of its log. */
export function run(
  command: string,
  args: readonly string[],
): Promise<{ out: Buffer; log: string }> {
  return new Promise((done, fail) => {
    const child = spawn(command, args, { stdio: ["ignore", "pipe", "pipe"] });
    const out: Buffer[] = [];
    let log = "";
    child.stdout.on("data", (chunk: Buffer) => out.push(chunk));
    child.stderr.setEncoding("utf8");
    child.stderr.on("data", (chunk: string) => {
      log += chunk;
    });
    child.on("error", fail);
    child.on("close", (code) => {
      if (code === 0) done({ out: Buffer.concat(out), log });
      else fail(new Error(`${command} exited with code ${code}:\n${log.slice(-2000)}`));
    });
  });
}

export const ffmpeg = async (args: readonly string[]): Promise<string> =>
  (await run("ffmpeg", args)).log;

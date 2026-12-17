import { readClientEnv } from "@/infrastructure/config/clientEnv";

/** Where the game's public assets are served from, ending with a slash. */
export function assetsBaseUrl(): string {
  const env = readClientEnv({ NEXT_PUBLIC_BASE_PATH: process.env.NEXT_PUBLIC_BASE_PATH });
  return `${env.NEXT_PUBLIC_BASE_PATH}/`;
}

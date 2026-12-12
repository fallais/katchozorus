import { GameSession, type GameRules } from "@/application/game/GameSession";
import type { GameSaves } from "@/application/save/gameSaves";
import type { Catalog } from "@/domain/catalog";
import { createSeededRng, type Rng } from "@/domain/shared/random";
import { ok } from "@/domain/shared/result";
import { WORLD } from "@/content/world";

/** The bot never saves: its progress only lives as long as the run. */
const NO_SAVES: GameSaves = {
  load: () => Promise.resolve(ok(null)),
  save: () => Promise.resolve(ok({ cloud: "signedOut" })),
};

export interface BotSession {
  readonly session: GameSession;
  /** The same rolls the session uses, so one seed replays the whole run. */
  readonly rng: Rng;
}

export function startBotSession(
  catalog: Catalog,
  rules: GameRules,
  starterSpeciesId: string,
  seed: number,
): BotSession {
  const rng = createSeededRng(seed);
  let nextId = 0;
  const session = GameSession.startNew(
    {
      catalog,
      world: WORLD,
      rng,
      ids: { next: () => `bot-${(nextId += 1)}` },
      clock: { now: () => 0 },
      saves: NO_SAVES,
      rules,
    },
    { playerName: "Bot", starterSpeciesId },
  );
  return { session, rng };
}

import type { SetBattle } from "@/domain/battle/setBattle";
import type { Localized } from "@/domain/shared/language";
import type { SpeciesId } from "./species";

export interface SetBattleText {
  /** Shown when the player faces the creature, one message per entry, before the battle starts. */
  readonly challenge: readonly string[];
}

export interface SetBattleContent extends SetBattle {
  readonly speciesId: SpeciesId;
  readonly text: Localized<SetBattleText>;
}

export const SET_BATTLES = [
  {
    id: "rift-allosaurus",
    speciesId: "allosaurus",
    level: 26,
    questId: "before-the-spears",
    text: {
      en: {
        challenge: [
          "The beast stands across the path where the ash turns to smoke. Ribs show under its scales.",
          "Deep in the smoke behind it, something huge breathes slowly: the old bull.",
          "The Allosaurus lowers its head and roars. It will not step aside.",
        ],
      },
      fr: {
        challenge: [
          "La bête barre le chemin, là où la cendre devient fumée. Ses côtes saillent sous ses écailles.",
          "Loin dans la fumée derrière elle, quelque chose d'immense respire lentement : le vieux mâle.",
          "L'Allosaurus baisse la tête et rugit. Il ne s'écartera pas.",
        ],
      },
    },
  },
  {
    id: "trapped-liopleurodon",
    speciesId: "liopleurodon",
    level: 29,
    questId: "the-shadow-under-the-rafts",
    text: {
      en: {
        challenge: [
          "The water by the rockfall goes flat and quiet. Even the waves stop slapping the stones.",
          "A shadow longer than three rafts slides under the surface, turns, and comes back.",
          "The Liopleurodon heaves its head out of the shallows. It has nowhere left to go, and it knows it.",
        ],
      },
      fr: {
        challenge: [
          "Près de l'éboulement, l'eau devient lisse et silencieuse. Même les vagues cessent de battre les pierres.",
          "Une ombre plus longue que trois radeaux glisse sous la surface, fait demi-tour et revient.",
          "Le Liopleurodon sort la tête des hauts-fonds. Il n'a plus nulle part où aller, et il le sait.",
        ],
      },
    },
  },
] as const satisfies readonly SetBattleContent[];

export type SetBattleId = (typeof SET_BATTLES)[number]["id"];

const byId: ReadonlyMap<string, SetBattleContent> = new Map(
  SET_BATTLES.map((setBattle) => [setBattle.id, setBattle]),
);

export const findSetBattle = (id: string): SetBattleContent | undefined => byId.get(id);

import type { Tune } from "@/domain/music/tune";
import type { Localized } from "@/domain/shared/language";

export interface TuneText {
  /** With its article, as it reads inside a sentence. */
  readonly name: string;
  /** Narrated as the player lifts the instrument. */
  readonly begin: string;
  /** Narrated after the last note, in the place where the tune is answered. */
  readonly answered: readonly string[];
  /** Narrated after the last note anywhere else. */
  readonly unanswered: readonly string[];
}

export interface TuneContent extends Tune {
  readonly text: Localized<TuneText>;
}

const D3 = 50;
const D4 = 62;
const E_FLAT4 = 63;
const F_SHARP4 = 66;
const G4 = 67;
const A4 = 69;
const B_FLAT4 = 70;
const C5 = 72;

const note = (pitch: number, beats: number) => ({ pitch, beats });

export const TUNES = [
  {
    // An original air written for the game, in the manner of the slow pipe airs of the Armenian
    // highlands: a seven-note mode on D whose lowered second and raised third leave a wide step
    // between them, and lines that climb only to fall home.
    id: "dusk-air",
    tempo: 66,
    phrases: [
      [note(D4, 1), note(G4, 1), note(A4, 2), note(B_FLAT4, 1), note(A4, 1), note(G4, 2)],
      [
        note(A4, 1),
        note(B_FLAT4, 0.5),
        note(A4, 0.5),
        note(G4, 1),
        note(F_SHARP4, 1),
        note(E_FLAT4, 1),
        note(F_SHARP4, 1),
        note(G4, 2),
      ],
      [note(A4, 1), note(C5, 1), note(B_FLAT4, 2), note(A4, 1), note(G4, 1), note(F_SHARP4, 2)],
      [
        note(G4, 1),
        note(F_SHARP4, 0.5),
        note(E_FLAT4, 0.5),
        note(F_SHARP4, 1),
        note(E_FLAT4, 1),
        note(D4, 4),
      ],
    ],
    home: { mapId: "redbed-flats", area: "Water Holes" },
    drone: D3,
    text: {
      en: {
        name: "the Dusk Air",
        begin: "You lift the pipe. The bone is cool, and lighter than it looks.",
        answered: [
          "The last note goes out over the water. For a moment, nothing moves.",
          "Then a thin whistle from the reeds. Another, higher up. The little fliers that come to drink at dusk are answering, one after the other.",
          "They wheel twice over the water holes, calling, and settle again.",
        ],
        unanswered: [
          "The last note goes out over the land, and doesn't come back.",
          "It's an air that wants an answer. There's nobody here to give one.",
        ],
      },
      fr: {
        name: "l'Air du soir",
        begin: "Tu portes la flûte à tes lèvres. L'os est frais, et plus léger qu'il n'en a l'air.",
        answered: [
          "La dernière note s'en va sur l'eau. Un instant, rien ne bouge.",
          "Puis un sifflement ténu, dans les roseaux. Un autre, plus haut. Les petits volants qui viennent boire au crépuscule répondent, l'un après l'autre.",
          "Ils tournent deux fois au-dessus des points d'eau, en appelant, et se reposent.",
        ],
        unanswered: [
          "La dernière note s'en va sur la terre, et ne revient pas.",
          "C'est un air qui attend une réponse. Ici, il n'y a personne pour la donner.",
        ],
      },
    },
  },
] as const satisfies readonly TuneContent[];

export type TuneId = (typeof TUNES)[number]["id"];

const byId: ReadonlyMap<string, TuneContent> = new Map(TUNES.map((tune) => [tune.id, tune]));

export const findTune = (id: string): TuneContent | undefined => byId.get(id);

export function getTune(id: string): TuneContent {
  const tune = findTune(id);
  if (tune === undefined) throw new Error(`Unknown tune: ${id}`);
  return tune;
}

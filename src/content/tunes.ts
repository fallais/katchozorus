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

const note = (pitch: number, beats: number) => ({ pitch, beats });
/** Four quick notes and a long one: the turn that closes most bars of the air. */
const turn = (a: number, b: number, c: number, d: number, last: number) => [
  note(a, 0.25),
  note(b, 0.25),
  note(c, 0.25),
  note(d, 0.25),
  note(last, 1),
];
/** A note said four times: long, short, and two even ones. */
const call = (pitch: number) => [
  note(pitch, 0.75),
  note(pitch, 0.25),
  note(pitch, 0.5),
  note(pitch, 0.5),
];

export const TUNES = [
  {
    // The first strain of "Ampi takits" ("From under the cloud", also written "Ambee Dageets"), a
    // traditional Armenian song, after John Chambers's transcription of 2009: in D, with a lowered
    // second under a raised third. Each line says a note, turns round it, and starts a step lower.
    id: "dusk-air",
    tempo: 76,
    phrases: [
      [...call(B_FLAT4), ...turn(A4, G4, F_SHARP4, G4, A4)],
      [...call(A4), ...turn(G4, F_SHARP4, E_FLAT4, F_SHARP4, G4)],
      [...call(G4), ...turn(F_SHARP4, E_FLAT4, D4, E_FLAT4, F_SHARP4)],
      [
        note(G4, 0.25),
        note(F_SHARP4, 0.25),
        note(G4, 0.25),
        note(A4, 0.25),
        note(B_FLAT4, 0.25),
        note(A4, 0.25),
        note(G4, 0.25),
        note(F_SHARP4, 0.25),
        ...turn(A4, G4, F_SHARP4, E_FLAT4, D4),
      ],
    ],
    home: { mapId: "redbed-flats", area: "Water Holes" },
    drone: D3,
    text: {
      en: {
        name: "From Under the Cloud",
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
        name: "De sous le nuage",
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

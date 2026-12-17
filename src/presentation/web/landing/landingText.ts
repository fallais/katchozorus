import type { Localized } from "@/domain/shared/language";

export interface LandingFacts {
  /** Species the player can meet: wild, in a set battle, or dug out of the stone. */
  readonly species: number;
  readonly continents: number;
  readonly regions: number;
}

export interface Feature {
  readonly title: string;
  readonly body: string;
}

export interface Figure {
  readonly value: number;
  readonly label: string;
}

export interface LandingText {
  readonly signIn: string;
  readonly play: string;
  readonly title: string;
  readonly lead: string;
  readonly playNow: string;
  readonly backUp: string;
  readonly guestNote: string;
  /** The label of the arrow down to the rest of the page. */
  readonly more: string;
  readonly accountNote: string;
  readonly figures: (facts: LandingFacts) => readonly Figure[];
  readonly timeTitle: string;
  readonly timeLead: string;
  readonly screenshots: string;
  readonly shots: { readonly overworld: string; readonly cave: string; readonly battle: string };
  readonly features: (facts: LandingFacts) => readonly Feature[];
  readonly controls: string;
  readonly start: string;
}

export const LANDING_TEXT: Localized<LandingText> = {
  en: {
    signIn: "Sign in",
    play: "Play",
    title: "Walk among the animals the stone remembers.",
    lead: "A handheld-style creature-collecting RPG in your browser, where every creature is a real prehistoric animal.",
    playNow: "Play now",
    backUp: "Back up your game",
    guestNote: "No account needed: your game is saved in this browser.",
    more: "See more",
    accountNote: "Sign in with your email to keep a copy online.",
    figures: ({ species, continents, regions }) => [
      { value: species, label: "real species" },
      { value: continents, label: "lost continents" },
      { value: regions, label: "regions to explore" },
    ],
    timeTitle: "Half a billion years of animals",
    timeLead:
      "Every creature is an animal that lived, met in its own time: from the first hunters of the Cambrian seas to the mammoths of the last ice age.",
    screenshots: "In the game",
    shots: {
      overworld: "The player outside their cave, next to Fernhollow camp",
      cave: "The torchlit cave where the journey starts",
      battle: "A battle against a wild Pteranodon",
    },
    features: ({ species, continents, regions }) => [
      {
        title: "Real animals",
        body: `${species} real species to tame or dig out of the stone, from the Cambrian seas to the last dinosaurs, each with its true period, size and a fact from the fossils.`,
      },
      {
        title: "Lost worlds",
        body: `${continents} continents and ${regions} regions: the Jurassic of Laurasia, the Permian and Triassic of Pangaea, the Cretaceous of Laramidia.`,
      },
      {
        title: "A story to follow",
        body: "An Allosaurus has come down from the red cliffs. Follow it from village to village, and learn why the land is waking.",
      },
      {
        title: "Trades",
        body: "Gather herbs, mine flint and amber, dig up creatures kept in stone, and find the masters who teach past the first ranks.",
      },
    ],
    controls:
      "Plays with a keyboard or on-screen touch controls, on a phone, a tablet or a computer.",
    start: "Start in the cave",
  },
  fr: {
    signIn: "Se connecter",
    play: "Jouer",
    title: "Marche parmi les animaux dont la pierre se souvient.",
    lead: "Un RPG de collection de créatures façon console portable, dans ton navigateur, où chaque créature est un vrai animal préhistorique.",
    playNow: "Jouer maintenant",
    backUp: "Sauvegarder ta partie",
    guestNote: "Pas besoin de compte : ta partie est sauvegardée dans ce navigateur.",
    more: "Voir la suite",
    accountNote: "Connecte-toi avec ton e-mail pour en garder une copie en ligne.",
    figures: ({ species, continents, regions }) => [
      { value: species, label: "espèces réelles" },
      { value: continents, label: "continents disparus" },
      { value: regions, label: "régions à explorer" },
    ],
    timeTitle: "Un demi-milliard d'années d'animaux",
    timeLead:
      "Chaque créature est un animal qui a vécu, rencontré à son époque : des premiers chasseurs des mers du Cambrien aux mammouths de la dernière glaciation.",
    screenshots: "Dans le jeu",
    shots: {
      overworld: "Le joueur devant sa grotte, à côté du camp de Fernhollow",
      cave: "La grotte éclairée de torches où commence l'aventure",
      battle: "Un combat contre un Pteranodon sauvage",
    },
    features: ({ species, continents, regions }) => [
      {
        title: "De vrais animaux",
        body: `${species} espèces réelles à apprivoiser ou à extraire de la pierre, des mers du Cambrien aux derniers dinosaures, chacune avec sa vraie période, sa taille et un fait tiré des fossiles.`,
      },
      {
        title: "Des mondes disparus",
        body: `${continents} continents et ${regions} régions : le Jurassique de la Laurasia, le Permien et le Trias de la Pangée, le Crétacé de la Laramidia.`,
      },
      {
        title: "Une histoire à suivre",
        body: "Un Allosaurus est descendu des falaises rouges. Suis-le de village en village, et découvre pourquoi la terre se réveille.",
      },
      {
        title: "Des métiers",
        body: "Cueille des herbes, extrais du silex et de l'ambre, déterre des créatures gardées dans la pierre, et trouve les maîtres qui enseignent au-delà des premiers rangs.",
      },
    ],
    controls:
      "Se joue au clavier ou avec les commandes tactiles à l'écran, sur téléphone, tablette ou ordinateur.",
    start: "Commencer dans la grotte",
  },
};

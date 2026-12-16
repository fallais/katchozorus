import type { Localized } from "@/domain/shared/language";

export interface LoginText {
  readonly title: string;
  readonly intro: string;
  readonly checking: string;
  readonly unavailable: string;
  readonly signedInAs: (email: string) => string;
  readonly play: string;
  readonly playAsGuest: string;
  readonly home: string;
}

/** The sign-in page's own words; refusals and confirmations come from the game's account text. */
export const LOGIN_TEXT: Localized<LoginText> = {
  en: {
    title: "Back up your game",
    intro:
      "Your game is always saved in this browser. Sign in with your email to keep a copy online too: we send you a link, no password needed.",
    checking: "Checking your account...",
    unavailable:
      "Online backup isn't available in this edition. Your game stays saved in this browser.",
    signedInAs: (email) => `Signed in as ${email}. Your game is backed up online.`,
    play: "Play",
    playAsGuest: "Play without an account",
    home: "Back to the home page",
  },
  fr: {
    title: "Sauvegarder ta partie",
    intro:
      "Ta partie est toujours sauvegardée dans ce navigateur. Connecte-toi avec ton e-mail pour en garder aussi une copie en ligne : on t'envoie un lien, pas besoin de mot de passe.",
    checking: "Vérification de ton compte...",
    unavailable:
      "La sauvegarde en ligne n'est pas disponible dans cette édition. Ta partie reste sauvegardée dans ce navigateur.",
    signedInAs: (email) => `Connecté en tant que ${email}. Ta partie est sauvegardée en ligne.`,
    play: "Jouer",
    playAsGuest: "Jouer sans compte",
    home: "Retour à l'accueil",
  },
};

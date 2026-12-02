import {
  DEFAULT_LANGUAGE,
  isLanguage,
  type Language,
  type Localized,
} from "@/domain/shared/language";

export interface Email {
  readonly subject: string;
  readonly text: string;
  readonly html: string;
}

interface EmailText {
  readonly subject: string;
  readonly intro: string;
  readonly button: string;
  readonly expiry: (minutes: number) => string;
  readonly ignore: string;
}

const TEXT: Localized<EmailText> = {
  en: {
    subject: "Your Saurix sign-in link",
    intro: "Use this link to sign in to Saurix and back up your saved game:",
    button: "Sign in to Saurix",
    expiry: (minutes) => `The link works once and expires in ${minutes} minutes.`,
    ignore: "If you did not ask for it, you can ignore this email.",
  },
  fr: {
    subject: "Ton lien de connexion à Saurix",
    intro: "Utilise ce lien pour te connecter à Saurix et sauvegarder ta partie en ligne :",
    button: "Se connecter à Saurix",
    expiry: (minutes) => `Le lien ne fonctionne qu'une fois et expire dans ${minutes} minutes.`,
    ignore: "Si tu ne l'as pas demandé, tu peux ignorer cet e-mail.",
  },
};

const escapeHtml = (value: string): string =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

/** The sign-in request carries the player's game language; anything else falls back. */
export const emailLanguage = (requested: unknown): Language =>
  isLanguage(requested) ? requested : DEFAULT_LANGUAGE;

export function magicLinkEmail(url: string, language: Language, expiresInMinutes: number): Email {
  const text = TEXT[language];
  const expiry = text.expiry(expiresInMinutes);
  const link = escapeHtml(url);
  return {
    subject: text.subject,
    text: [text.intro, "", url, "", expiry, text.ignore].join("\n"),
    html: [
      `<p>${escapeHtml(text.intro)}</p>`,
      `<p><a href="${link}">${escapeHtml(text.button)}</a></p>`,
      `<p>${escapeHtml(expiry)}<br>${escapeHtml(text.ignore)}</p>`,
    ].join("\n"),
  };
}

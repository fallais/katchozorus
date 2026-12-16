import type { Language } from "@/domain/shared/language";
import type { Result } from "@/domain/shared/result";

export interface Account {
  readonly email: string;
}

export type AccountError = { readonly kind: "unreachable"; readonly detail: string };

export type SignInLinkError =
  | { readonly kind: "invalidEmail" }
  | { readonly kind: "disposableEmail" }
  | { readonly kind: "noMailServer" }
  | { readonly kind: "unverifiedEmail" }
  | { readonly kind: "tooManyRequests" }
  | AccountError;

/** Passwordless accounts: the player signs in from a link sent by email. */
export interface AccountGateway {
  current(): Promise<Result<Account | null, AccountError>>;
  sendSignInLink(email: string, language: Language): Promise<Result<void, SignInLinkError>>;
  signOut(): Promise<Result<void, AccountError>>;
}

import { LANGUAGE_BOOT_SCRIPT } from "@/infrastructure/settings/languageBootScript";

export function LanguageBoot() {
  return <script dangerouslySetInnerHTML={{ __html: LANGUAGE_BOOT_SCRIPT }} />;
}

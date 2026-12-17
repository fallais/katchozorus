import { assetsBaseUrl } from "@/composition/web/assetsBaseUrl";
import { LanguageSwitchRoot } from "@/composition/web/LanguageSwitchRoot";
import { ShoreHeroRoot } from "@/composition/web/ShoreHeroRoot";
import { siteFacts } from "@/composition/web/siteFacts";
import { LandingPage } from "@/presentation/web/landing/LandingPage";

export default function HomePage() {
  return (
    <LandingPage
      facts={siteFacts()}
      assetsBaseUrl={assetsBaseUrl()}
      languageSwitch={<LanguageSwitchRoot />}
      hero={<ShoreHeroRoot />}
    />
  );
}

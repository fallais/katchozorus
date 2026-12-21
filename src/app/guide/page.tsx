import type { Metadata } from "next";
import { assetsBaseUrl } from "@/composition/web/assetsBaseUrl";
import { lureGuide, starterLoop, typeGuide } from "@/composition/web/guide";
import { LanguageSwitchRoot } from "@/composition/web/LanguageSwitchRoot";
import { GuidePage } from "@/presentation/web/guide/GuidePage";

export const metadata: Metadata = { title: "Guide · Katchozorus" };

export default function GuideIndexPage() {
  return (
    <GuidePage
      types={typeGuide()}
      starterLoop={starterLoop()}
      lures={lureGuide()}
      assetsBaseUrl={assetsBaseUrl()}
      languageSwitch={<LanguageSwitchRoot />}
    />
  );
}

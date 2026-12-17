import type { Metadata } from "next";
import { assetsBaseUrl } from "@/composition/web/assetsBaseUrl";
import { regionResidents } from "@/composition/web/guide";
import { LanguageSwitchRoot } from "@/composition/web/LanguageSwitchRoot";
import { WorldPage } from "@/presentation/web/guide/WorldPage";

export const metadata: Metadata = { title: "World · Katchozorus" };

export default function WorldMapPage() {
  return (
    <WorldPage
      residents={regionResidents()}
      assetsBaseUrl={assetsBaseUrl()}
      languageSwitch={<LanguageSwitchRoot />}
    />
  );
}

import type { Metadata } from "next";
import { assetsBaseUrl } from "@/composition/web/assetsBaseUrl";
import { LanguageSwitchRoot } from "@/composition/web/LanguageSwitchRoot";
import { SpeciesIndex } from "@/presentation/web/guide/SpeciesIndex";

export const metadata: Metadata = { title: "Species · Katchozorus" };

export default function SpeciesIndexPage() {
  return <SpeciesIndex assetsBaseUrl={assetsBaseUrl()} languageSwitch={<LanguageSwitchRoot />} />;
}

"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_LANGUAGE } from "@/domain/shared/language";
import { ShoreHero } from "@/presentation/web/landing/ShoreHero";
import { assetsBaseUrl } from "./assetsBaseUrl";
import { pageLanguage, watchPageLanguage } from "./pageLanguage";

const BASE_URL = assetsBaseUrl();

export function ShoreHeroRoot() {
  const language =
    useSyncExternalStore(watchPageLanguage, pageLanguage, () => null) ?? DEFAULT_LANGUAGE;
  return <ShoreHero assetsBaseUrl={BASE_URL} language={language} />;
}

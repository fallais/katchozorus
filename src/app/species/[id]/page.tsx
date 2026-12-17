import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findSpecies } from "@/content/catalog";
import { SPECIES } from "@/content/species";
import { assetsBaseUrl } from "@/composition/web/assetsBaseUrl";
import { speciesWhereabouts } from "@/composition/web/guide";
import { LanguageSwitchRoot } from "@/composition/web/LanguageSwitchRoot";
import { SpeciesPage } from "@/presentation/web/guide/SpeciesPage";

const BY_NUMBER = [...SPECIES].sort((a, b) => a.dexNumber - b.dexNumber);

export function generateStaticParams() {
  return SPECIES.map((species) => ({ id: species.id }));
}

export async function generateMetadata({ params }: PageProps<"/species/[id]">): Promise<Metadata> {
  const species = findSpecies((await params).id);
  if (species === undefined) return {};
  return { title: `${species.name} · Katchozorus`, description: species.text.en.description };
}

export default async function SpeciesDetailPage({ params }: PageProps<"/species/[id]">) {
  const species = findSpecies((await params).id);
  if (species === undefined) notFound();
  const at = BY_NUMBER.findIndex((entry) => entry.id === species.id);
  return (
    <SpeciesPage
      species={species}
      whereabouts={speciesWhereabouts(species.id)}
      previous={BY_NUMBER[at - 1] ?? null}
      next={BY_NUMBER[at + 1] ?? null}
      assetsBaseUrl={assetsBaseUrl()}
      languageSwitch={<LanguageSwitchRoot />}
    />
  );
}

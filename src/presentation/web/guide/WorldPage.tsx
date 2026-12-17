import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Resident } from "@/application/guide/whereabouts";
import { getSpecies } from "@/content/catalog";
import { ENCOUNTER_TABLES } from "@/content/encounters";
import { WORLD } from "@/content/world";
import { levelRange, type EncounterTable } from "@/domain/world/encounter";
import { MESSAGES } from "@/presentation/game/i18n/language";
import { CreatureSprite } from "../site/CreatureSprite";
import { SiteFrame } from "../site/SiteFrame";
import { GUIDE_TEXT } from "./guideText";
import styles from "./guide.module.css";

const tableOf = (mapId: string): EncounterTable | undefined =>
  Object.hasOwn(ENCOUNTER_TABLES, mapId)
    ? ENCOUNTER_TABLES[mapId as keyof typeof ENCOUNTER_TABLES]
    : undefined;

/** The continents as the game's world map draws them, each region with the creatures living there. */
export function WorldPage({
  residents,
  assetsBaseUrl,
  languageSwitch,
}: {
  readonly residents: Readonly<Record<string, readonly Resident[]>>;
  readonly assetsBaseUrl: string;
  readonly languageSwitch: ReactNode;
}) {
  return (
    <SiteFrame section="world" languageSwitch={languageSwitch}>
      {(language) => {
        const text = GUIDE_TEXT[language];
        const messages = MESSAGES[language];
        return (
          <>
            <h1 className={styles.title}>{text.worldTitle}</h1>
            {WORLD.continents.map((continent) => (
              <section key={continent.id} className={styles.continent}>
                <h2 className={styles.ageTitle}>
                  {continent.name}
                  <span className={styles.dim}>
                    {continent.periods.map((unit) => messages.geologicUnit(unit, null)).join(" · ")}
                  </span>
                </h2>
                <div className={styles.map}>
                  <Image
                    src={`${assetsBaseUrl}assets/ui/world-maps/${continent.id}.png`}
                    alt=""
                    width={continent.width}
                    height={continent.height}
                    unoptimized
                  />
                  {continent.regions.map((region) => (
                    <a
                      key={region.mapId}
                      href={`#${language}-${region.mapId}`}
                      className={styles.mapRegion}
                      style={{
                        left: `${(region.x / continent.width) * 100}%`,
                        top: `${(region.y / continent.height) * 100}%`,
                        width: `${(region.width / continent.width) * 100}%`,
                        height: `${(region.height / continent.height) * 100}%`,
                      }}
                    >
                      <span>{region.name}</span>
                    </a>
                  ))}
                </div>
                <ul className={styles.regions}>
                  {continent.regions.map((region) => {
                    const table = tableOf(region.mapId);
                    const range = table === undefined ? null : levelRange(table);
                    const habitats = Object.keys(table?.habitats ?? {});
                    return (
                      <li
                        key={region.mapId}
                        id={`${language}-${region.mapId}`}
                        className={styles.region}
                      >
                        <h3>
                          {region.name}
                          {range === null ? null : (
                            <span className={styles.dim}>{text.levels(range.min, range.max)}</span>
                          )}
                        </h3>
                        {habitats.length > 0 ? (
                          <p className={styles.dim}>
                            {text.habitats} · {habitats.join(", ")}
                          </p>
                        ) : null}
                        <ul className={styles.residents}>
                          {(residents[region.mapId] ?? []).map((resident) => {
                            const species = getSpecies(resident.speciesId);
                            return (
                              <li key={resident.speciesId}>
                                <Link
                                  href={`/species/${resident.speciesId}`}
                                  title={`${species.name} · ${text.levels(resident.minLevel, resident.maxLevel)}`}
                                >
                                  <CreatureSprite
                                    assetsBaseUrl={assetsBaseUrl}
                                    speciesId={resident.speciesId}
                                    name={species.name}
                                  />
                                  <span>{species.name}</span>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </>
        );
      }}
    </SiteFrame>
  );
}

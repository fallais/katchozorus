import type { Localized } from "@/domain/shared/language";

export interface GuideText {
  readonly speciesTitle: string;
  readonly speciesCount: (count: number) => string;
  readonly allSpecies: string;
  readonly period: string;
  readonly weight: string;
  readonly where: string;
  readonly growth: string;
  readonly stats: string;
  readonly moves: string;
  readonly openGround: string;
  readonly setBattle: (quest: string) => string;
  readonly dug: (site: string) => string;
  readonly nowhere: string;
  readonly level: (level: number) => string;
  readonly levels: (min: number, max: number) => string;
  readonly statNames: {
    readonly hp: string;
    readonly attack: string;
    readonly defense: string;
    readonly speed: string;
    readonly stamina: string;
  };
  readonly worldTitle: string;
  readonly habitats: string;
}

export const GUIDE_TEXT: Localized<GuideText> = {
  en: {
    speciesTitle: "Species",
    speciesCount: (count) => `${count} real animals, oldest first.`,
    allSpecies: "All species",
    period: "Period",
    weight: "Weight",
    where: "Where to meet it",
    growth: "Growth",
    stats: "Adult stats",
    moves: "Moves",
    openGround: "Open ground",
    setBattle: (quest) => `Set battle · ${quest}`,
    dug: (site) => `Dug from ${site}`,
    nowhere: "Not met in the wild.",
    level: (level) => `Lv ${level}`,
    levels: (min, max) => (min === max ? `Lv ${min}` : `Lv ${min}–${max}`),
    statNames: {
      hp: "HP",
      attack: "Attack",
      defense: "Defense",
      speed: "Speed",
      stamina: "Stamina",
    },
    worldTitle: "World",
    habitats: "Habitats",
  },
  fr: {
    speciesTitle: "Espèces",
    speciesCount: (count) => `${count} animaux réels, des plus anciens aux plus récents.`,
    allSpecies: "Toutes les espèces",
    period: "Période",
    weight: "Poids",
    where: "Où le rencontrer",
    growth: "Croissance",
    stats: "Statistiques adultes",
    moves: "Capacités",
    openGround: "Terrain libre",
    setBattle: (quest) => `Combat · ${quest}`,
    dug: (site) => `Extrait de ${site}`,
    nowhere: "Ne se rencontre pas à l'état sauvage.",
    level: (level) => `Niv ${level}`,
    levels: (min, max) => (min === max ? `Niv ${min}` : `Niv ${min}–${max}`),
    statNames: {
      hp: "PV",
      attack: "Attaque",
      defense: "Défense",
      speed: "Vitesse",
      stamina: "Endurance",
    },
    worldTitle: "Monde",
    habitats: "Habitats",
  },
};

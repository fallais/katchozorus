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
  readonly guideTitle: string;
  readonly typesTitle: string;
  readonly typesIntro: readonly string[];
  readonly affinity: (percent: number) => string;
  readonly starters: (loop: readonly string[]) => string;
  readonly chartCaption: string;
  readonly chartLegend: string;
  readonly hitsHard: string;
  readonly barelyHurts: string;
  readonly hurtMostBy: string;
  readonly shrugsOff: string;
  readonly firstMet: string;
  readonly none: string;
  readonly luresTitle: string;
  readonly luresIntro: string;
  readonly wearDown: (times: number) => string;
  readonly oddsCaption: (species: string) => string;
  readonly healthLeft: readonly string[];
  readonly hardKinds: (species: string, lure: string, oneIn: number) => string;
  readonly amberOrBone: string;
  readonly betterBy: (stronger: string, weaker: string, percent: number) => string;
  readonly soldBy: (lure: string, price: number, everywhere: boolean) => string;
  readonly madeBy: (lure: string, profession: string, level: number, from: string) => string;
  readonly verdict: string;
  readonly allLures: string;
  readonly lureColumns: {
    readonly lure: string;
    readonly strength: string;
    readonly made: string;
    readonly sold: string;
  };
  readonly sale: {
    readonly always: (price: number) => string;
    readonly later: (price: number) => string;
    readonly never: string;
  };
  readonly craft: (profession: string, level: number) => string;
  readonly list: (items: readonly string[]) => string;
  readonly percent: (value: number) => string;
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
    guideTitle: "Guide",
    typesTitle: "Types",
    typesIntro: [
      "Every creature has one or two types, and so do most moves. A move does double damage to a type it is strong against, and half to a type it is weak against.",
      "Against two types, both count: double twice is four times, and double then half is normal damage.",
    ],
    affinity: (percent) => `A move of the creature's own type does ${percent}% more.`,
    starters: ([a, b, c]) =>
      `The three first partners make a loop: ${a} beats ${b}, ${b} beats ${c}, ${c} beats ${a}.`,
    chartCaption: "Attacking move on the left, defending creature on top.",
    chartLegend: "Blank: normal damage.",
    hitsHard: "Strong against",
    barelyHurts: "Weak against",
    hurtMostBy: "Hurt most by",
    shrugsOff: "Resists",
    firstMet: "First met",
    none: "nothing",
    luresTitle: "Lures",
    luresIntro:
      "Throw a lure in battle to tame a wild creature. Whether it works depends on the species, its health and the lure.",
    wearDown: (times) =>
      `At full health it is ${times} times harder to tame than at almost no health. Weaken it first: that matters more than the lure.`,
    oddsCaption: (species) => `Chance per throw on a wild ${species}, by health left.`,
    healthLeft: ["Full", "Half", "A quarter", "A sliver"],
    hardKinds: (species, lure, oneIn) =>
      `Some species are much harder: a ${species} at almost no health, with a ${lure}, works about once in ${oneIn} throws.`,
    amberOrBone: "Amber or bone?",
    betterBy: (stronger, weaker, percent) =>
      `The ${stronger} is ${percent}% stronger than the ${weaker}.`,
    soldBy: (lure, price, everywhere) =>
      `The ${lure} costs ${price} at ${everywhere ? "every trader" : "traders"}.`,
    madeBy: (lure, profession, level, from) =>
      `The ${lure} is not sold: it is crafted with ${profession} from level ${level}, with ${from}.`,
    verdict: "If you dig, use bone. Otherwise amber is fine.",
    allLures: "All lures. Strength multiplies the chance per throw.",
    lureColumns: { lure: "Lure", strength: "Strength", made: "Made with", sold: "Traders" },
    sale: {
      always: (price) => `${price}`,
      later: (price) => `${price}, later on`,
      never: "not sold",
    },
    craft: (profession, level) => `${profession} ${level}`,
    list: (items) =>
      items.length < 2
        ? items.join("")
        : `${items.slice(0, -1).join(", ")} and ${items.at(-1) ?? ""}`,
    percent: (value) => `${value}%`,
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
    guideTitle: "Guide",
    typesTitle: "Types",
    typesIntro: [
      "Chaque créature a un ou deux types, la plupart des capacités aussi. Une capacité fait le double de dégâts à un type contre lequel elle est forte, et la moitié à un type contre lequel elle est faible.",
      "Contre deux types, les deux comptent : deux fois le double font quatre fois, et le double puis la moitié reviennent à des dégâts normaux.",
    ],
    affinity: (percent) => `Une capacité du même type que la créature fait ${percent} % de plus.`,
    starters: ([a, b, c]) =>
      `Les trois premiers partenaires forment une boucle : ${a} bat ${b}, ${b} bat ${c}, ${c} bat ${a}.`,
    chartCaption: "Capacité qui attaque à gauche, créature qui défend en haut.",
    chartLegend: "Vide : dégâts normaux.",
    hitsHard: "Fort contre",
    barelyHurts: "Faible contre",
    hurtMostBy: "Craint surtout",
    shrugsOff: "Résiste à",
    firstMet: "Rencontrés en premier",
    none: "rien",
    luresTitle: "Leurres",
    luresIntro:
      "Lance un leurre en combat pour apprivoiser une créature sauvage. Ça dépend de l'espèce, de sa santé et du leurre.",
    wearDown: (times) =>
      `En pleine santé, elle est ${times} fois plus dure à apprivoiser qu'à bout de forces. Affaiblis-la d'abord : ça compte plus que le leurre.`,
    oddsCaption: (species) => `Chance par lancer sur un ${species} sauvage, selon sa santé.`,
    healthLeft: ["Pleine", "Moitié", "Un quart", "Presque rien"],
    hardKinds: (species, lure, oneIn) =>
      `Certaines espèces sont bien plus dures : un ${species} presque à terre, avec un ${lure}, prend environ une fois sur ${oneIn}.`,
    amberOrBone: "Ambre ou os ?",
    betterBy: (stronger, weaker, percent) =>
      `Le ${stronger} est ${percent} % plus fort que le ${weaker}.`,
    soldBy: (lure, price, everywhere) =>
      `Le ${lure} se vend ${price} chez ${everywhere ? "tous les marchands" : "les marchands"}.`,
    madeBy: (lure, profession, level, from) =>
      `Le ${lure} ne se vend pas : il se fabrique en ${profession.toLowerCase()} dès le niveau ${level}, avec ${from}.`,
    verdict: "Si tu fouilles, prends l'os. Sinon, l'ambre suffit.",
    allLures: "Tous les leurres. La force multiplie la chance par lancer.",
    lureColumns: { lure: "Leurre", strength: "Force", made: "Fabriqué en", sold: "Marchands" },
    sale: {
      always: (price) => `${price}`,
      later: (price) => `${price}, plus tard`,
      never: "pas vendu",
    },
    craft: (profession, level) => `${profession} ${level}`,
    list: (items) =>
      items.length < 2
        ? items.join("")
        : `${items.slice(0, -1).join(", ")} et ${items.at(-1) ?? ""}`,
    percent: (value) => `${value} %`,
  },
};

import type { GeologicPart, GeologicUnit } from "@/domain/creature/geologicTime";
import type { GrowthStage } from "@/domain/creature/species";
import type { Messages } from "./en";

/** Formats numbers the French way: 1 500 and 8,5. */
export function frenchNumber(value: number): string {
  const [whole = "0", fraction] = String(value).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return fraction === undefined ? grouped : `${grouped},${fraction}`;
}

const UNITS: Readonly<Record<GeologicUnit, string>> = {
  cambrian: "Cambrien",
  ordovician: "Ordovicien",
  silurian: "Silurien",
  devonian: "Dévonien",
  carboniferous: "Carbonifère",
  permian: "Permien",
  triassic: "Trias",
  jurassic: "Jurassique",
  cretaceous: "Crétacé",
  paleocene: "Paléocène",
  eocene: "Éocène",
  oligocene: "Oligocène",
  miocene: "Miocène",
  pliocene: "Pliocène",
  pleistocene: "Pléistocène",
};

const PARTS: Readonly<Record<GeologicPart, string>> = {
  early: "inférieur",
  middle: "moyen",
  late: "supérieur",
};

const STAGES: Readonly<Record<GrowthStage, string>> = {
  hatchling: "Bébé",
  juvenile: "Jeune",
  adult: "Adulte",
};

const STAGES_WITH_ARTICLE: Readonly<Record<GrowthStage, string>> = {
  hatchling: "un bébé",
  juvenile: "un jeune",
  adult: "un adulte",
};

export const fr: Messages = {
  languageName: "Français",
  number: frenchNumber,
  geologicUnit: (unit, part) => (part === null ? UNITS[unit] : `${UNITS[unit]} ${PARTS[part]}`),
  millionYearsAgo: (from, to) =>
    from === to ? `il y a ~${from} millions d'années` : `il y a ~${from}–${to} millions d'années`,
  stage: (stage) => STAGES[stage],
  common: {
    yes: "Oui",
    no: "Non",
    back: "Retour",
    level: (level) => `N${level}`,
    hp: "PV",
    sp: "EN",
    xp: "XP",
    noEffect: "Ça n'aura aucun effet.",
    unknown: "???",
  },
  title: {
    pressStart: "APPUIE SUR START",
    continue: "Continuer",
    newGame: "Nouvelle partie",
    language: (name) => `Langue : ${name}`,
    saveSummary: (player, dexCount, time) => `${player}   Dex ${dexCount}   ${time}`,
    unreadableSave:
      "Ta sauvegarde est illisible, une nouvelle partie va commencer. Sauvegarder remplacera le fichier abîmé.",
    storageBlocked:
      "Ce navigateur bloque le stockage pour ce site : ta progression ne pourra pas être sauvegardée.",
    confirmNewGame:
      "Commencer une nouvelle partie ? Ta sauvegarde reste intacte tant que tu n'enregistres pas par-dessus.",
  },
  starter: {
    heading: "Choisis le bébé qui deviendra ton partenaire.",
    controls: "◀▶ Parcourir   A Choisir",
    confirm: (species) => `Élever ${species} comme partenaire ?`,
  },
  overworld: {
    rested: "Ton équipe est en pleine forme !",
    signs: {
      "fernhollow.town":
        "FERNHOLLOW\nUn village paisible où des fossiles dorment sous chaque fougère.",
      "fernhollow.home": "Rien ne vaut la maison. Ton équipe se pelotonne pour une sieste...",
      "route-1.north": "ROUTE 1\nNord : Mossbank, par le marais. Sud : Fernhollow.",
      "route-2.marsh":
        "ROUTE 2\nAttention où tu marches : les roseaux cachent une boue profonde et des bestioles qui mordent.",
      "mossbank.town": "MOSSBANK\nTous les sentiers finissent par s'y croiser.",
      "mossbank.crossroads":
        "Ouest : Route 3, le rivage. Est : Route 4, les champs de cendres. Sud : Route 2.",
      "mossbank.house": "La porte est fermée à clé. Quelqu'un ronfle bruyamment à l'intérieur.",
      "mossbank.shelter":
        "Un refuge de garde, ouvert à tous les voyageurs. Ton équipe se repose près du feu...",
      "mossbank.rockslide":
        "Un éboulement ensevelit le sentier du nord. Personne ne passera par ici pour l'instant.",
      "route-3.shore":
        "ROUTE 3\nPrudence dans les hauts-fonds : certaines choses qui y nagent sont plus vieilles que la mer.",
      "route-3.rock":
        "De minuscules coquilles en spirale sont prises dans cette roche, comme un tourbillon figé.",
      "route-4.marker":
        "Des mots sont gravés dans la pierre : ROUTE 4. Le sol est chaud. Ne traîne pas.",
      "route-4.vent":
        "Une fumée brûlante s'échappe d'une fissure dans le sol. Impossible d'aller plus loin.",
    },
  },
  battle: {
    commands: { fight: "Attaque", bag: "Sac", team: "Équipe", run: "Fuite" },
    wildAppears: (name) => `Un ${name} sauvage te barre la route !`,
    wildName: (name) => `${name} sauvage`,
    goOut: (name) => `À toi, ${name} !`,
    comeBack: (name) => `Reviens, ${name} !`,
    whatWillDo: (name) => `Que doit faire ${name} ?`,
    tooTiredForMoves: (name) => `${name} est trop fatigué pour ses capacités !`,
    moveInfo: (cost, stamina, type, power) => `EN ${cost}/${stamina}\n${type}\nPuissance ${power}`,
    typeless: "Aucun",
    notEnoughStamina: "Pas assez\nd'endurance !",
    bagEmpty: "Ton sac est vide.",
    bagTitle: "SAC",
    whoNext: "Qui envoyer ensuite ?",
    whoStepsIn: "Qui doit prendre le relais ?",
    useOnWhom: (item) => `Utiliser ${item} sur qui ?`,
    nobodyThere: "Il n'y a personne ici.",
    alreadyOut: (name) => `${name} est déjà au combat !`,
    tooWornOut: (name) => `${name} est trop épuisé pour se battre.`,
    outOfStamina: (name) => `${name} n'a plus d'endurance !`,
    usedMove: (name, move) => `${name} utilise ${move} !`,
    missed: "L'attaque échoue !",
    critical: "Un coup de chance !",
    superEffective: "Ça touche un point faible !",
    notVeryEffective: "Ça laisse à peine une marque...",
    collapsed: (name) => `${name} s'effondre !`,
    threwLure: (item) => `Tu lances ${item} !`,
    usedItem: (item) => `Tu utilises ${item}.`,
    recoveredHp: (name, amount) => `${name} récupère ${amount} PV.`,
    regainedSp: (name, amount) => `${name} récupère ${amount} EN.`,
    escaped: "Tu t'éclipses sans encombre !",
    noEscape: "Impossible de fuir cette fois !",
    gainedXp: (name, amount) => `${name} gagne ${amount} XP.`,
    levelUp: (name, level) => `${name} passe au niveau ${level} !`,
    grewInto: (name, stage) => `${name} est devenu ${STAGES_WITH_ARTICLE[stage]} !`,
    learned: (name, move) => `${name} apprend ${move} !`,
    wantsToLearn: (name, move, max) =>
      `${name} veut apprendre ${move}, mais connaît déjà ${max} capacités.`,
    forgetPrompt: (move) => `Oublier une capacité pour apprendre ${move} ?`,
    didNotLearn: (name, move) => `${name} n'a pas appris ${move}.`,
    forgetWhich: (move) => `Oublier quoi\npour apprendre\n${move} ?`,
    forgotAndLearned: (name, forgotten, move) => `${name} oublie ${forgotten} et apprend ${move} !`,
    tamed: (name) => `${name} est apprivoisé !`,
    shookOff: (name) => `${name} se débarrasse aussitôt du leurre !`,
    brokeFree: "Presque ! Il s'est libéré.",
    joinedTeam: (name) => `${name} rejoint ton équipe !`,
    sentToStorage: (name) => `Ton équipe est complète : ${name} est envoyé à la réserve.`,
    released: (name) => `Il n'y a plus de place : ${name} retourne à la nature.`,
    teamWornOut: "Ton équipe est épuisée...",
    hurryHome: "Tu rentres vite à la maison, où tout le monde se repose.",
  },
  menu: {
    entries: { team: "Équipe", dex: "Dino-Dex", bag: "Sac", save: "Sauver", close: "Fermer" },
    team: {
      choose: "Choisis un membre de l'équipe.",
      options: { summary: "Résumé", move: "Déplacer", back: "Retour" },
      whatAbout: (name) => `Que faire avec ${name} ?`,
      moveWhere: (name) => `Déplacer ${name} où ?`,
    },
    summary: {
      stageAndSpecies: (stage, species) => `${species} ${stage.toLowerCase()}`,
      stats: (hp, stamina, attack, defense, speed) =>
        [
          `PV        ${hp}`,
          `Endurance ${stamina}`,
          `Attaque   ${attack}`,
          `Défense   ${defense}`,
          `Vitesse   ${speed}`,
        ].join("\n"),
      growth: (xp, toNext) => `Exp       ${xp}\nNiv. suiv ${toNext}`,
      moves: "CAPACITÉS",
      move: (name, type, power, cost) =>
        `${name.padEnd(20)}${type.padEnd(12)}Pui ${String(power).padEnd(5)}EN ${cost}`,
      controls: "▲▼ Équipe   B Retour",
    },
    dex: {
      title: "DINO-DEX",
      totals: (seen, caught) => `Vus ${seen}   Apprivoisés ${caught}`,
      caught: (name, types) => `${name} : ${types}. Apprivoisé !`,
      seen: (name) => `${name} a été aperçu, mais pas encore apprivoisé.`,
      unknown: "Pas encore découvert.",
      number: (number) => `N°${number}`,
      facts: (types, sizeLabel, size, weight) =>
        [`Type      ${types}`, `${sizeLabel.padEnd(10)}${size}`, `Poids     ${weight}`].join("\n"),
      period: "Période",
      length: "Longueur",
      wingspan: "Envergure",
      meters: (value) => `${value} m`,
      kilograms: (value) => `${value} kg`,
      tameToLearn: "Apprivoises-en un pour en savoir plus.",
      controls: "B Retour",
    },
    bag: {
      money: "Argent",
      empty: "Ton sac est vide.",
      lureHint: "Garde-le pour quand une créature sauvage se montrera.",
      useOnWhom: (item) => `Utiliser ${item} sur qui ?`,
      recovered: (name, amount, stat) => `${name} récupère ${amount} ${stat}.`,
      collapsed: (name) => `${name} est trop épuisé. Repose-toi à la maison.`,
    },
    save: {
      summary: (player, dex, team, time) =>
        [
          `Joueur      ${player}`,
          `Dino-Dex    ${dex}`,
          `Équipe      ${team}`,
          `Temps       ${time}`,
        ].join("\n"),
      question: "Sauvegarder ta progression ?",
      saving: "Sauvegarde...",
      saved: (player) => `${player} a sauvegardé la partie.`,
      failed:
        "La partie n'a pas pu être sauvegardée. Ton navigateur bloque peut-être le stockage pour ce site.",
      cloud: {
        synced: "Elle est aussi sauvegardée sur ton compte.",
        signedOut: null,
        unreachable:
          "La sauvegarde en ligne a échoué. Elle sera retentée à ta prochaine sauvegarde.",
        newerElsewhere:
          "Ton compte contient une sauvegarde plus récente d'un autre appareil : la copie en ligne est conservée.",
        rejected: "Le serveur a refusé la sauvegarde en ligne de cette partie.",
      },
    },
  },
  account: {
    deviceOnly: "Ta partie n'est sauvegardée que sur cet appareil.",
    signIn: "Sauvegarder en ligne",
    email: "Adresse e-mail",
    send: "Envoyer le lien",
    cancel: "Annuler",
    sending: "Envoi...",
    linkSent: (email) =>
      `Un lien de connexion est en route vers ${email}. Ouvre-le sur cet appareil.`,
    signedIn: (email) => `Sauvegardé en ligne : ${email}`,
    signOut: "Se déconnecter",
    invalidEmail: "Cette adresse e-mail ne semble pas valide.",
    tooManyRequests: "Trop de tentatives. Attends une minute, puis réessaie.",
    unreachable: "Le serveur est injoignable pour le moment.",
    linkFailed: "Ce lien de connexion a expiré ou a déjà servi. Demandes-en un nouveau.",
  },
};

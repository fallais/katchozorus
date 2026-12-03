import type { CreatureObjective, Quest, VisitObjective } from "@/domain/quest/quest";
import type { Localized } from "@/domain/shared/language";
import type { CharacterId } from "./characters";
import type { ItemId } from "./items";
import type { SpeciesId } from "./species";

export interface QuestText {
  readonly title: string;
  /** What the giver says to offer it, one message per entry. */
  readonly offer: readonly string[];
  readonly accepted: string;
  /** Shown in the quest log. */
  readonly summary: string;
  /** What the character waiting for the player says while the quest is under way. */
  readonly reminder: string;
  /** What the character the quest is handed in to says, one message per entry. */
  readonly complete: readonly string[];
}

type ContentObjective =
  (CreatureObjective & { readonly speciesId: SpeciesId | null }) | VisitObjective;

export interface QuestContent extends Quest {
  readonly giverId: CharacterId;
  readonly turnInId: CharacterId;
  readonly objectives: readonly ContentObjective[];
  readonly reward: Quest["reward"] & { readonly items: Partial<Readonly<Record<ItemId, number>>> };
  readonly text: Localized<QuestText>;
}

/**
 * The story so far: giant three-toed tracks near Fernhollow lead from the jungle into the fen,
 * where the warden names the beast that has come down from the red cliffs.
 */
export const QUESTS: readonly QuestContent[] = [
  {
    id: "before-dawn",
    giverId: "tavo",
    turnInId: "ysa",
    requires: [],
    level: 2,
    objectives: [],
    reward: { xp: 40, money: 50, items: {} },
    text: {
      en: {
        title: "Before Dawn",
        offer: [
          "There you are! The elder left before dawn and still isn't back.",
          "She found tracks by the drying racks. Three toes, each one longer than my arm. She followed them north.",
          "I can't leave the camp unguarded. Will you go after her? She'll be near the river ford.",
        ],
        accepted: "Take the trail north from the camp gate. Keep your partner close.",
        summary:
          "The elder followed strange tracks north before dawn. Find her near the river ford in Verdant Hollow.",
        reminder: "The ford is north of the camp, where the trail crosses the river. Hurry.",
        complete: [
          "Hush. Don't step on them. Look at the mud.",
          "Three toes, deep claws, and a stride as long as a hut. It crossed the river here last night, came close to the camp, then turned away.",
          "I have tracked beasts for forty summers. I have never seen feet like these.",
        ],
      },
      fr: {
        title: "Avant l'aube",
        offer: [
          "Te voilà ! L'ancienne est partie avant l'aube et n'est toujours pas revenue.",
          "Elle a trouvé des traces près des séchoirs. Trois doigts, chacun plus long que mon bras. Elle les a suivies vers le nord.",
          "Je ne peux pas laisser le camp sans garde. Tu veux bien partir à sa recherche ? Elle doit être près du gué.",
        ],
        accepted:
          "Prends le sentier au nord de l'entrée du camp. Garde ton partenaire près de toi.",
        summary:
          "L'ancienne a suivi d'étranges traces vers le nord avant l'aube. Retrouve-la près du gué, à Verdant Hollow.",
        reminder: "Le gué est au nord du camp, là où le sentier traverse la rivière. Fais vite.",
        complete: [
          "Chut. Ne marche pas dessus. Regarde la boue.",
          "Trois doigts, des griffes profondes et une foulée aussi longue qu'une hutte. Il a traversé la rivière ici cette nuit, s'est approché du camp, puis a fait demi-tour.",
          "Je piste les bêtes depuis quarante étés. Je n'ai jamais vu de pieds pareils.",
        ],
      },
    },
  },
  {
    id: "small-teeth",
    giverId: "ysa",
    turnInId: "ysa",
    requires: ["before-dawn"],
    level: 3,
    objectives: [{ kind: "defeat", speciesId: "compsognathus", mapId: "verdant-hollow", count: 4 }],
    reward: { xp: 90, money: 0, items: { "fern-salve": 2 } },
    text: {
      en: {
        title: "Small Teeth",
        offer: [
          "Listen. The jungle is too loud this morning.",
          "The Compsognathus packs are restless. They have been raiding our drying racks, and they never dared before.",
          "Drive them back before they grow bold. Beat four of them in the ferns, then come back to me.",
        ],
        accepted: "Watch their teeth. Small does not mean harmless.",
        summary:
          "Compsognathus packs are raiding Fernhollow's drying racks. Beat four of them in Verdant Hollow, then return to Elder Ysa at the ford.",
        reminder: "The packs hide in the fern thickets. Four of them, no fewer.",
        complete: [
          "You did well. But did you see how they ran?",
          "They were not hunting. They were fleeing. Whatever left these tracks frightens even them.",
        ],
      },
      fr: {
        title: "Petites dents",
        offer: [
          "Écoute. La jungle est trop bruyante ce matin.",
          "Les bandes de Compsognathus sont nerveuses. Elles pillent nos séchoirs, elles qui n'avaient jamais osé.",
          "Repousse-les avant qu'elles ne s'enhardissent. Bats-en quatre dans les fougères, puis reviens me voir.",
        ],
        accepted: "Méfie-toi de leurs dents. Petit ne veut pas dire inoffensif.",
        summary:
          "Des bandes de Compsognathus pillent les séchoirs de Fernhollow. Bats-en quatre à Verdant Hollow, puis retourne voir l'ancienne Ysa au gué.",
        reminder: "Les bandes se cachent dans les fourrés de fougères. Quatre, pas moins.",
        complete: [
          "Bien joué. Mais tu as vu comme ils fuyaient ?",
          "Ils ne chassaient pas. Ils s'enfuyaient. Ce qui a laissé ces traces les terrifie, eux aussi.",
        ],
      },
    },
  },
  {
    id: "second-partner",
    giverId: "ysa",
    turnInId: "ysa",
    requires: ["small-teeth"],
    level: 4,
    objectives: [{ kind: "catch", speciesId: null, mapId: "verdant-hollow", count: 1 }],
    reward: { xp: 90, money: 0, items: { "amber-lure": 3 } },
    text: {
      en: {
        title: "A Second Partner",
        offer: [
          "Whatever walks on those feet, one partner will not be enough to face it.",
          "Find a wild creature, weaken it in battle, then tame it. Not by force: a creature that trusts you fights beside you.",
          "Bring a new friend into your team, and show me.",
        ],
        accepted: "Gently. Tired, not hurt. That is when they listen.",
        summary:
          "Elder Ysa wants you to grow your team. Tame a wild creature in Verdant Hollow, then return to her at the ford.",
        reminder: "Weaken it first, then tame it. A tired creature listens.",
        complete: [
          "There. Look at how it watches you already.",
          "Your strength is the trust of your team. Never forget that.",
        ],
      },
      fr: {
        title: "Un second partenaire",
        offer: [
          "Quelle que soit la bête qui marche sur ces pieds, un seul partenaire ne suffira pas pour lui faire face.",
          "Trouve une créature sauvage, affaiblis-la au combat, puis apprivoise-la. Pas par la force : une créature qui te fait confiance se bat à tes côtés.",
          "Accueille un nouvel ami dans ton équipe, et montre-le-moi.",
        ],
        accepted: "Doucement. Fatiguée, pas blessée. C'est là qu'elles écoutent.",
        summary:
          "L'ancienne Ysa veut que tu agrandisses ton équipe. Apprivoise une créature sauvage à Verdant Hollow, puis retourne la voir au gué.",
        reminder: "Affaiblis-la d'abord, puis apprivoise-la. Une créature fatiguée écoute.",
        complete: [
          "Voilà. Regarde comme elle te suit déjà des yeux.",
          "Ta force, c'est la confiance de ton équipe. Ne l'oublie jamais.",
        ],
      },
    },
  },
  {
    id: "word-for-the-warden",
    giverId: "ysa",
    turnInId: "ossa",
    requires: ["second-partner"],
    level: 5,
    objectives: [],
    reward: { xp: 150, money: 150, items: {} },
    text: {
      en: {
        title: "Word for the Warden",
        offer: [
          "The tracks lead north, into the fen.",
          "Warden Ossa keeps watch at Mossbank, the stilt camp in the heart of Mirefen. Every trail in the fen passes under her eyes.",
          "Tell her what we found here. If anyone has seen this beast, it is her.",
        ],
        accepted: "Go north through the jungle to reach Mirefen. Mind the deep water.",
        summary:
          "Take word of the giant tracks to Warden Ossa at Mossbank camp, in the heart of Mirefen.",
        reminder: "Mossbank is in the heart of Mirefen, north of Verdant Hollow.",
        complete: [
          "Three toes, a stride as long as a hut... near Fernhollow? Then it's true.",
          "The herds left the fen three nights ago, all at once, without a sound. Something came down from the red cliffs of Redcrag, and they felt it before we did.",
          "An Allosaurus. No hunter that size has walked these lands since my grandmother's time.",
        ],
      },
      fr: {
        title: "Message pour la gardienne",
        offer: [
          "Les traces mènent au nord, vers le marais.",
          "La gardienne Ossa veille sur Mossbank, le camp sur pilotis au cœur de Mirefen. Aucun sentier du marais n'échappe à son regard.",
          "Raconte-lui ce que nous avons trouvé. Si quelqu'un a vu cette bête, c'est elle.",
        ],
        accepted:
          "Traverse la jungle vers le nord pour rejoindre Mirefen. Attention à l'eau profonde.",
        summary:
          "Apporte la nouvelle des traces géantes à la gardienne Ossa, au camp de Mossbank, au cœur de Mirefen.",
        reminder: "Mossbank est au cœur de Mirefen, au nord de Verdant Hollow.",
        complete: [
          "Trois doigts, une foulée aussi longue qu'une hutte... près de Fernhollow ? Alors c'est vrai.",
          "Les troupeaux ont quitté le marais il y a trois nuits, tous en même temps, sans un bruit. Quelque chose est descendu des falaises rouges de Redcrag, et ils l'ont senti avant nous.",
          "Un Allosaurus. Aucun chasseur de cette taille n'a foulé ces terres depuis le temps de ma grand-mère.",
        ],
      },
    },
  },
];

const byId: ReadonlyMap<string, QuestContent> = new Map(QUESTS.map((quest) => [quest.id, quest]));

export const findQuest = (id: string): QuestContent | undefined => byId.get(id);

import type { QuestContent } from "./questContent";

/**
 * A side road at Warmwell: Yeli, who sits up with the spring at night, feels the old creatures'
 * skin and looks in their mouths, and finds that they are a very old kind of kin.
 */
export const DRY_HEART_QUESTS: readonly QuestContent[] = [
  {
    id: "smooth-skin",
    giverId: "yeli",
    turnInId: "yeli",
    requires: ["the-last-springs"],
    level: 56,
    objectives: [{ kind: "catch", speciesId: "estemmenosuchus", mapId: "dry-heart", count: 1 }],
    reward: { xp: 5400, money: 1100, items: { "stonewood-lure": 1 } },
    text: {
      en: {
        title: "Smooth Skin",
        offer: [
          "Last night one of the crowned ones, an Estemmenosuchus, let me put my hand on its side while it drank.",
          "There weren't any scales. None. It was smooth, and damp, like my arm after running.",
          "Sabu just laughed and said of course. Tame one, so you can feel for yourself, and tell me I'm not making it up.",
        ],
        accepted: "They come down to the Last Spring to wallow. Go slowly. They butt.",
        summary:
          "Yeli, the youngest at Warmwell, felt an Estemmenosuchus's side at the spring and found no scales on it. Tame an Estemmenosuchus in The Dry Heart and bring it to Yeli at Warmwell.",
        reminder: "A crowned one. Feel its side.",
        complete: [
          "See? No scales at all. Smooth, and wet with its own water.",
          "A lizard is dry, and it's cold until the sun warms it. This feels more like a goat.",
          "Sabu says the old ones out here aren't lizards at all. She says they're our kin, a very long way back. I thought she was teasing me.",
        ],
      },
      fr: {
        title: "Peau lisse",
        offer: [
          "Cette nuit, une des bêtes couronnées, un Estemmenosuchus, m'a laissé poser la main sur son flanc pendant qu'elle buvait.",
          "Il n'y avait pas d'écailles. Aucune. C'était lisse, et humide, comme mon bras après avoir couru.",
          "Sabu a juste ri en disant bien sûr. Apprivoises-en une, pour sentir toi-même, et dis-moi que je n'invente rien.",
        ],
        accepted:
          "Elles descendent se vautrer à la Last Spring. Vas-y doucement. Elles donnent des coups de tête.",
        summary:
          "Yeli, qui veille la source de Warmwell la nuit, a touché le flanc d'un Estemmenosuchus et n'y a trouvé aucune écaille. Apprivoise un Estemmenosuchus dans The Dry Heart et amène-le à Yeli, à Warmwell.",
        reminder: "Une couronnée. Touche son flanc.",
        complete: [
          "Tu vois ? Pas une écaille. Lisse, et mouillée de sa propre eau.",
          "Un lézard, c'est sec, et c'est froid tant que le soleil ne l'a pas chauffé. Ça, on dirait plutôt une chèvre.",
          "Sabu dit que les vieilles bêtes d'ici ne sont pas du tout des lézards. Elle dit que ce sont nos parents, de très loin. Je croyais qu'elle se moquait de moi.",
        ],
      },
    },
  },
  {
    id: "two-kinds-of-teeth",
    giverId: "yeli",
    turnInId: "yeli",
    requires: ["smooth-skin", "sails-at-dawn"],
    level: 57,
    objectives: [{ kind: "dig", speciesId: "dimetrodon", count: 1 }],
    reward: { xp: 5800, money: 1200, items: { "forkfern-tea": 2 } },
    text: {
      en: {
        title: "Two Kinds of Teeth",
        offer: [
          "I asked Sabu how you can tell kin, if they don't look alike. She showed me her teeth. Sharp ones at the front for biting, pointed ones at the corners, flat ones at the back for grinding. Three kinds, she says.",
          "A lizard has one kind all the way round. The same little peg, over and over. So I want to look in a sail-back's mouth, and a live one won't hold still with its jaws open.",
          "Tesh at Stonefire says the ash cliffs at the Gate are full of the old ones' bones. Dig me a Dimetrodon out of the ash, skull and all, and bring it here.",
        ],
        accepted:
          "Back east to the Gate, where the ash lies in cliffs. Mind the teeth, even in stone.",
        summary:
          "Sabu told Yeli that you can tell kin by their teeth: a lizard has one kind, people have three. Dig a Dimetrodon out of the ash beds at Cinder Gate and bring it to Yeli at Warmwell.",
        reminder: "A sail-back's skull, from the ash at the Gate.",
        complete: [
          "Let me see... there. Long stabbing ones at the front. And further back, flat ones with an edge, like a knife.",
          "Not three kinds, like Sabu's. But not one kind, like a lizard's, either. Two.",
          "Halfway, then. Halfway to us. Sabu says that's what its name means: two kinds of teeth. She knew all along. She just wanted me to look.",
        ],
      },
      fr: {
        title: "Deux sortes de dents",
        offer: [
          "J'ai demandé à Sabu comment on reconnaît des parents, s'ils ne se ressemblent pas. Elle m'a montré ses dents. Des tranchantes devant pour mordre, des pointues aux coins, des plates au fond pour broyer. Trois sortes, dit-elle.",
          "Un lézard n'en a qu'une sorte, tout autour. La même petite cheville, encore et encore. Alors je veux regarder dans la gueule d'un dos-à-voile, et un vivant ne restera pas tranquille la gueule ouverte.",
          "Tesh, à Stonefire, dit que les falaises de cendres de la Porte sont pleines d'os des vieilles bêtes. Dégage-moi un Dimetrodon de la cendre, crâne compris, et rapporte-le ici.",
        ],
        accepted:
          "Retourne à l'est jusqu'à la Porte, là où la cendre forme des falaises. Attention aux dents, même en pierre.",
        summary:
          "Sabu a dit à Yeli qu'on reconnaît des parents à leurs dents : un lézard en a une sorte, les gens en ont trois. Dégage un Dimetrodon des lits de cendres de Cinder Gate et rapporte-le à Yeli, à Warmwell.",
        reminder: "Un crâne de dos-à-voile, de la cendre de la Porte.",
        complete: [
          "Fais voir... là. Des longues pour percer, devant. Et plus loin, des plates avec un tranchant, comme un couteau.",
          "Pas trois sortes, comme Sabu. Mais pas une seule non plus, comme un lézard. Deux.",
          "À mi-chemin, alors. À mi-chemin de nous. Sabu dit que c'est ce que veut dire son nom : deux sortes de dents. Elle le savait depuis le début. Elle voulait juste que je regarde.",
        ],
      },
    },
  },
];

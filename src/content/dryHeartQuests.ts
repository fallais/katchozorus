import type { QuestContent } from "./questContent";

/**
 * Side roads at Warmwell: Yeli, who sits up with the spring at night, feels the old creatures'
 * skin and looks in their mouths, and finds that they are a very old kind of kin, then meets the
 * head-butters and the one that wears stones in its hide. Sabu finds a second kind of sail-back
 * on the Sail Rocks, a plant-eater, and what hunts it at dawn.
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
  {
    id: "the-other-sail",
    giverId: "sabu",
    turnInId: "sabu",
    requires: ["sails-at-dawn"],
    level: 56,
    objectives: [
      {
        kind: "catch",
        speciesId: "edaphosaurus",
        mapId: "dry-heart",
        count: 1,
      },
    ],
    reward: {
      xp: 6000,
      money: 1250,
      items: {
        "forkfern-tea": 2,
      },
    },
    text: {
      en: {
        title: "The Other Sail",
        offer: [
          "Since you brought me that sail-back, I've been watching the Sail Rocks at dawn. There are two kinds out there. All these years, and I'd never noticed.",
          "One has a sail of plain spines. The other's spines have little crossbars all the way up, like the rungs of a ladder, and its head is too small for a hunter's.",
          "Tame me one of the laddered ones. I want them side by side.",
        ],
        accepted:
          "The Sail Rocks, at first light. They both turn their sails to the sun; look at the spines.",
        summary:
          "Sabu noticed that some of the sail-backs on the Sail Rocks have crossbars on their spines and small heads. Tame an Edaphosaurus in the Dry Heart and bring it to Sabu.",
        reminder: "A sail-back with crossbars on its spines, from the Sail Rocks.",
        complete: [
          "Open its mouth for me... Blunt pegs. Rows of them, on the roof of its mouth as well. Not a single blade.",
          "It eats the tough leaves by the rocks and grinds them flat. Same sail as the hunter, same sunrise, and a whole other life.",
          "I used to tell the children a sail meant teeth. I'll have to stop.",
        ],
      },
      fr: {
        title: "L'autre voile",
        offer: [
          "Depuis que tu m'as amené ce dos-à-voile, je surveille les Sail Rocks à l'aube. Il y en a deux sortes, là-bas. Toutes ces années, et je ne l'avais jamais remarqué.",
          "L'un a une voile d'épines toutes simples. Chez l'autre, chaque épine porte de petites barres en travers jusqu'en haut, comme les barreaux d'une échelle, et sa tête est trop petite pour un chasseur.",
          "Apprivoise-moi un de ceux à l'échelle. Je veux les voir côte à côte.",
        ],
        accepted:
          "Les Sail Rocks, au premier jour. Ils tournent tous les deux leur voile vers le soleil ; regarde les épines.",
        summary:
          "Sabu a remarqué que certains dos-à-voile des Sail Rocks ont des barres sur les épines et une petite tête. Apprivoise un Edaphosaurus dans The Dry Heart et amène-le à Sabu.",
        reminder: "Un dos-à-voile aux épines barrées, des Sail Rocks.",
        complete: [
          "Ouvre-lui la gueule... Des chevilles émoussées. Des rangées entières, jusque sur le palais. Pas une seule lame.",
          "Il mange les feuilles dures près des rochers et les broie à plat. Même voile que le chasseur, même lever de soleil, et une tout autre vie.",
          "Je disais aux enfants qu'une voile voulait dire des dents. Il va falloir que j'arrête.",
        ],
      },
    },
  },
  {
    id: "teeth-longer-than-fingers",
    giverId: "sabu",
    turnInId: "sabu",
    requires: ["the-other-sail"],
    level: 57,
    objectives: [
      {
        kind: "defeat",
        speciesId: "gorgonops",
        mapId: "dry-heart",
        count: 2,
      },
    ],
    reward: {
      xp: 6400,
      money: 1350,
      items: {
        "forkfern-balm": 2,
      },
    },
    text: {
      en: {
        title: "Teeth Longer Than Fingers",
        offer: [
          "The laddered sail-backs are leaving the Sail Rocks. Something has been taking them at dawn, while they stand still to warm up.",
          "I found one this morning. Two wounds in the neck, deep and narrow, a hand apart. Whatever did it has teeth longer than my fingers.",
          "Drive the biters away from the rocks. Two of them should teach the rest.",
        ],
        accepted:
          "They lie up in the shade of the rocks until the sail-backs come out. Go before dawn.",
        summary:
          "Something with very long fangs is taking the plant-eating sail-backs on the Sail Rocks. Beat two Gorgonops in the Dry Heart, then return to Sabu.",
        reminder: "The long-toothed ones, at the Sail Rocks. Two of them.",
        complete: [
          "Two fangs in the top jaw, long as knives, and a mouth that opens wider than any hunter's has a right to.",
          "They don't chew and they don't tear. One deep bite, and they wait. Sabre-teeth, my mother called them, though she'd only ever seen the skulls.",
          "The sail-backs are back on the rocks. Thank you. Out here, the ones that stand still to get warm are always the first to be eaten.",
        ],
      },
      fr: {
        title: "Des dents plus longues que des doigts",
        offer: [
          "Les dos-à-voile à l'échelle quittent les Sail Rocks. Quelque chose les prend à l'aube, quand ils restent immobiles pour se réchauffer.",
          "J'en ai trouvé un ce matin. Deux blessures dans le cou, profondes et étroites, à une main l'une de l'autre. Ce qui a fait ça a des dents plus longues que mes doigts.",
          "Chasse les mordeurs des rochers. Deux d'entre eux devraient servir de leçon aux autres.",
        ],
        accepted:
          "Ils se couchent à l'ombre des rochers jusqu'à ce que les dos-à-voile sortent. Pars avant l'aube.",
        summary:
          "Quelque chose aux crocs très longs prend les dos-à-voile mangeurs de plantes des Sail Rocks. Bats deux Gorgonops dans The Dry Heart, puis retourne voir Sabu.",
        reminder: "Ceux aux longues dents, aux Sail Rocks. Deux d'entre eux.",
        complete: [
          "Deux crocs en haut, longs comme des couteaux, et une gueule qui s'ouvre plus grand qu'aucun chasseur n'en a le droit.",
          "Ils ne mâchent pas et ne déchirent pas. Une morsure profonde, et ils attendent. Des dents de sabre, disait ma mère, alors qu'elle n'en avait jamais vu que les crânes.",
          "Les dos-à-voile sont revenus sur les rochers. Merci. Ici, ceux qui restent immobiles pour se réchauffer sont toujours les premiers mangés.",
        ],
      },
    },
  },
  {
    id: "heads-together",
    giverId: "yeli",
    turnInId: "yeli",
    requires: ["two-kinds-of-teeth"],
    level: 57,
    objectives: [
      {
        kind: "catch",
        speciesId: "moschops",
        mapId: "dry-heart",
        count: 1,
      },
    ],
    reward: {
      xp: 5800,
      money: 1200,
      items: {
        "forkfern-tea": 2,
      },
    },
    text: {
      en: {
        title: "Heads Together",
        offer: [
          "Last night at the Last Spring, two of the big barrel-chested ones met at the water and put their heads together. Not gently. Like two logs dropped on each other.",
          "Then they did it again. And again, until one walked off. Neither of them bled.",
          "How does a head take that? Tame one and bring it to me. I'll feel its skull, if it lets me.",
        ],
        accepted:
          "They come down to the Last Spring at night. By day they graze, slowly, and don't mind company.",
        summary:
          "Yeli watched two barrel-chested creatures butt heads at the Last Spring again and again, and neither bled. Tame a Moschops in the Dry Heart and bring it to Yeli.",
        reminder: "One of the head-butters, from the Last Spring.",
        complete: [
          "Put your hand here, on top. Feel how thick it is? The bone over its brain is as thick as my hand is wide.",
          "And the neck comes up from underneath, short and strong, and the front legs are planted wide. The whole beast is built to push.",
          "So they don't fight over the water. They push over it, and whoever is shoved back drinks second. That's fairer than most arguments at Warmwell.",
        ],
      },
      fr: {
        title: "Tête contre tête",
        offer: [
          "Cette nuit, à la Last Spring, deux des grosses bêtes au poitrail en tonneau se sont retrouvées à l'eau et se sont mises tête contre tête. Pas doucement. Comme deux troncs qu'on laisse tomber l'un sur l'autre.",
          "Puis elles ont recommencé. Et encore, jusqu'à ce que l'une s'en aille. Aucune n'a saigné.",
          "Comment une tête encaisse-t-elle ça ? Apprivoises-en une et amène-la-moi. Je tâterai son crâne, si elle me laisse faire.",
        ],
        accepted:
          "Elles descendent à la Last Spring la nuit. Le jour, elles broutent, lentement, et la compagnie ne les dérange pas.",
        summary:
          "Yeli a vu deux bêtes au poitrail en tonneau se cogner la tête à la Last Spring, encore et encore, sans qu'aucune ne saigne. Apprivoise un Moschops dans The Dry Heart et amène-le à Yeli.",
        reminder: "Une des cogneuses, de la Last Spring.",
        complete: [
          "Mets ta main ici, sur le dessus. Tu sens comme c'est épais ? L'os au-dessus de sa cervelle est aussi épais que ma main est large.",
          "Et le cou arrive par en dessous, court et solide, et les pattes avant sont bien écartées. Toute la bête est faite pour pousser.",
          "Alors elles ne se battent pas pour l'eau. Elles poussent pour l'eau, et celle qui recule boit en second. C'est plus juste que la plupart des disputes de Warmwell.",
        ],
      },
    },
  },
  {
    id: "stones-under-the-skin",
    giverId: "yeli",
    turnInId: "yeli",
    requires: ["heads-together"],
    level: 58,
    objectives: [
      {
        kind: "catch",
        speciesId: "scutosaurus",
        mapId: "dry-heart",
        count: 1,
      },
    ],
    reward: {
      xp: 6200,
      money: 1300,
      items: {
        "forkfern-balm": 2,
      },
    },
    text: {
      en: {
        title: "Stones Under the Skin",
        offer: [
          "There's a heavy one that comes to the spring last of all, once everything else has drunk. Wide as a hut door, low to the ground, and it walks as if it were carrying something.",
          "The other night one of the sabre-toothed hunters walked right past it. Sniffed it, and walked on.",
          "Tame me one. I want to know what's in that hide that a hunter won't bite through.",
        ],
        accepted: "Wait at the Last Spring until everything else has gone. It'll come.",
        summary:
          "A slow, heavy creature drinks last at the spring, and even the sabre-toothed hunters leave it alone. Tame a Scutosaurus in the Dry Heart and bring it to Yeli.",
        reminder: "The heavy one that drinks last, at the Last Spring.",
        complete: [
          "Run your hand down its back. Lumps everywhere, hard as river stones, sewn into the skin.",
          "Bone, every one of them, grown in the hide. And knobs of it out on its cheeks too, so even the face is no good to bite.",
          "The smooth-skinned ones have to run. This one doesn't. It just keeps drinking.",
        ],
      },
      fr: {
        title: "Des pierres sous la peau",
        offer: [
          "Il y en a une lourde qui vient à la source en tout dernier, quand tout le reste a bu. Large comme une porte de hutte, basse sur pattes, et elle avance comme si elle portait quelque chose.",
          "L'autre nuit, un des chasseurs aux dents de sabre est passé juste à côté d'elle. Il l'a reniflée, et il a continué son chemin.",
          "Apprivoise-m'en une. Je veux savoir ce qu'il y a dans ce cuir pour qu'un chasseur refuse de mordre dedans.",
        ],
        accepted: "Attends à la Last Spring que tout le reste soit parti. Elle viendra.",
        summary:
          "Une créature lente et lourde boit la dernière à la source, et même les chasseurs aux dents de sabre la laissent tranquille. Apprivoise un Scutosaurus dans The Dry Heart et amène-le à Yeli.",
        reminder: "La lourde qui boit en dernier, à la Last Spring.",
        complete: [
          "Passe la main sur son dos. Des bosses partout, dures comme des galets, cousues dans la peau.",
          "De l'os, toutes, qui pousse dans le cuir. Et il y en a aussi sur ses joues, pour que même la tête ne vaille rien à mordre.",
          "Les bêtes à peau lisse doivent s'enfuir. Celle-ci n'en a pas besoin. Elle continue de boire, c'est tout.",
        ],
      },
    },
  },
];

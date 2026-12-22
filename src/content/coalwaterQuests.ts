import type { QuestContent } from "./questContent";

/**
 * Peatlight's errands: the beast behind a skull with no body, a shark that leaves only its teeth, a
 * queen that comes out in the heat, and a whale that still walks.
 */
export const COALWATER_QUESTS: readonly QuestContent[] = [
  {
    id: "only-a-skull",
    giverId: "fenn",
    turnInId: "fenn",
    requires: ["the-warm-coils"],
    level: 82,
    objectives: [
      {
        kind: "catch",
        speciesId: "andrewsarchus",
        mapId: "coalwater",
        count: 1,
      },
    ],
    reward: {
      xp: 12000,
      money: 2700,
      items: {
        "black-glass-lure": 2,
      },
    },
    text: {
      en: {
        title: "Only a Skull",
        offer: [
          "I dug a skull out of the peat once. As long as my arm and half again, and all jaw. I hung it over my door. Everybody asks what it was, and I have to say: a skull.",
          "I've looked for the rest for years. No leg, no rib, nothing. Just that head.",
          "But something comes down to the Old Bank at night and cracks turtles. I hear it. Catch it, and I'll finally know what goes behind my skull.",
        ],
        accepted:
          "The Old Bank, north-east, this side of the river. Bring something for it to chew.",
        summary:
          "Fenn owns a huge skull and has never found the rest of the animal. Tame an Andrewsarchus at the Old Bank and bring it to Fenn at Peatlight.",
        reminder: "The turtle-cracker, from the Old Bank to the north-east.",
        complete: [
          "That's him! That's my skull with a beast on the end of it!",
          "Look at the toes, though. I expected claws, with a face like that. Those are nearly hooves. He's no wolf. He's closer to a pig, or to Cass's whales.",
          "I had one piece and I built a whole wolf behind it in my head. Every time I looked at the door. Funny how you do that.",
        ],
      },
      fr: {
        title: "Rien qu'un crâne",
        offer: [
          "Un jour, j'ai sorti un crâne de la tourbe. Long comme mon bras et la moitié d'un autre, et tout en mâchoires. Je l'ai accroché au-dessus de ma porte. Tout le monde demande ce que c'était, et je dois répondre : un crâne.",
          "J'ai cherché le reste pendant des années. Pas une patte, pas une côte, rien. Juste cette tête.",
          "Mais la nuit, quelque chose descend à l'Old Bank et croque des tortues. Je l'entends. Attrape-le, et je saurai enfin ce qui va derrière mon crâne.",
        ],
        accepted:
          "L'Old Bank, au nord-est, de ce côté-ci de la rivière. Apporte-lui quelque chose à mâcher.",
        summary:
          "Fenn possède un crâne énorme et n'a jamais trouvé le reste de l'animal. Apprivoise un Andrewsarchus à l'Old Bank et amène-le à Fenn, à Peatlight.",
        reminder: "Le croqueur de tortues, de l'Old Bank, au nord-est.",
        complete: [
          "C'est lui ! C'est mon crâne avec une bête au bout !",
          "Regarde ses doigts, par contre. Avec une tête pareille, je m'attendais à des griffes. On dirait presque des sabots. Ce n'est pas un loup. Il est plus proche d'un cochon, ou des baleines de Cass.",
          "J'avais un seul morceau, et dans ma tête j'avais construit un loup entier derrière. Chaque fois que je regardais la porte. C'est drôle, comme on fait ça.",
        ],
      },
    },
  },
  {
    id: "what-a-shark-leaves",
    giverId: "cass",
    turnInId: "maren",
    requires: ["the-tooth-in-the-bay"],
    level: 84,
    objectives: [],
    reward: {
      xp: 13200,
      money: 3000,
      items: {
        "feather-amber": 2,
      },
    },
    text: {
      en: {
        title: "What a Shark Leaves",
        offer: [
          "I've got nine hundred of these teeth. I counted. And not one bone. No rib, no jaw. A beast that size, and it leaves nothing but teeth!",
          "You said you know a woman who reads stones, back where you come from. Take her this one. It's the biggest I've got.",
          "Ask her where the rest of the shark goes.",
        ],
        accepted: "It's sharp still. Wrap it in something.",
        summary:
          "Cass has found nine hundred giant shark teeth and never a bone. Take the biggest tooth to Maren the Stone-Reader at Flatstone, by Stillwater Lagoon in Laurasia.",
        reminder: "Maren, at Flatstone, by Stillwater Lagoon. Mind your fingers on the edge.",
        complete: [
          "Give it here. Oh! Look at the edge, like a fine saw. And from so far up the pile of years that I've no page for it.",
          "Nine hundred teeth and no bones. Then it had none, child. Press your ear. Go on, bend it. That's what a shark is built of. It rots before the mud can keep it.",
          "And it sheds teeth all its life, row after row, thousands of them. So the sea floor remembers only its bite.",
          "Tell your friend she isn't missing anything. She has all of the shark that there is to have.",
        ],
      },
      fr: {
        title: "Ce que laisse un requin",
        offer: [
          "J'ai neuf cents de ces dents. Je les ai comptées. Et pas un os. Pas une côte, pas une mâchoire. Une bête de cette taille, et elle ne laisse que des dents !",
          "Tu disais connaître une femme qui lit les pierres, là d'où tu viens. Apporte-lui celle-ci. C'est la plus grosse que j'aie.",
          "Demande-lui où passe le reste du requin.",
        ],
        accepted: "Elle coupe encore. Enveloppe-la dans quelque chose.",
        summary:
          "Cass a trouvé neuf cents dents de requin géant, et jamais un os. Apporte la plus grosse à Maren, la liseuse de pierres, à Flatstone, près de Stillwater Lagoon, en Laurasia.",
        reminder:
          "Maren, à Flatstone, près de Stillwater Lagoon. Attention à tes doigts, sur le bord.",
        complete: [
          "Donne. Oh ! Regarde ce bord, comme une scie fine. Et venue de si haut dans la pile des années que je n'ai pas de page pour elle.",
          "Neuf cents dents et pas d'os. Alors il n'en avait pas, mon enfant. Touche ton oreille. Vas-y, plie-la. Un requin est bâti avec ça. Ça pourrit avant que la boue puisse le garder.",
          "Et il perd ses dents toute sa vie, rangée après rangée, par milliers. Alors le fond de la mer ne se souvient que de sa morsure.",
          "Dis à ton amie qu'il ne lui manque rien. Elle a tout ce qu'on peut avoir du requin.",
        ],
      },
    },
  },
  {
    id: "the-queen-in-the-steam",
    giverId: "noor",
    turnInId: "noor",
    requires: ["the-big-beak"],
    level: 82,
    objectives: [
      {
        kind: "catch",
        speciesId: "titanomyrma",
        mapId: "coalwater",
        count: 1,
      },
    ],
    reward: {
      xp: 12100,
      money: 2750,
      items: {
        "bloom-tonic": 1,
      },
    },
    text: {
      en: {
        title: "The Queen in the Steam",
        offer: [
          "On the hottest day of the year, the young ones won't go outside. Birds, they say. Little red birds with no feathers. One landed on the soup pot.",
          "I looked at it. It had six legs, and it cleaned its face like a cat. That's no bird.",
          "I'm too old to be afraid of something I haven't been introduced to. Fetch me one, would you? I'll keep the lid on the soup.",
        ],
        accepted: "In the reeds, and the thicket most of all. They like it hot. So you won't.",
        summary:
          "On hot days, winged red creatures as big as small birds come out around Peatlight. Tame a Titanomyrma in Coalwater and bring it to Noor.",
        reminder: "One of the red ones with six legs. Try the thicket.",
        complete: [
          "An ant. Well, I never. An ant the size of my thumb! And look at the belly on her. She's a queen, and she's looking for a house.",
          "My sister Halla has never seen one. She always thought I made them up. It's too cold up on the grass, that's all. They only go as far as the heat goes.",
          "If they ever turn up at her gate, we'll know the summers have changed. Put her down by the woodpile. Every house should have a queen.",
        ],
      },
      fr: {
        title: "La reine dans la vapeur",
        offer: [
          "Le jour le plus chaud de l'année, les petits refusent de sortir. Des oiseaux, qu'ils disent. De petits oiseaux rouges sans plumes. Il y en a un qui s'est posé sur la marmite.",
          "Je l'ai regardé. Il avait six pattes, et il se lavait la figure comme un chat. Ce n'est pas un oiseau.",
          "À mon âge, on n'a plus peur de quelqu'un qu'on ne nous a pas présenté. Va m'en chercher un, tu veux ? Je garde le couvercle sur la soupe.",
        ],
        accepted:
          "Dans les roseaux, et surtout dans les fourrés. Ils aiment la chaleur. Toi, tu l'aimeras moins.",
        summary:
          "Les jours de chaleur, des bêtes rouges et ailées, grosses comme de petits oiseaux, sortent autour de Peatlight. Apprivoise une Titanomyrma à Coalwater et amène-la à Noor.",
        reminder: "Une des rouges à six pattes. Essaie les fourrés.",
        complete: [
          "Une fourmi. Ça alors. Une fourmi grosse comme mon pouce ! Et regarde-moi ce ventre. C'est une reine, et elle cherche une maison.",
          "Ma sœur Halla n'en a jamais vu. Elle a toujours cru que je les inventais. Il fait trop froid là-haut, dans l'herbe, voilà tout. Elles ne vont pas plus loin que la chaleur.",
          "Si un jour elles arrivent à sa porte, on saura que les étés ont changé. Pose-la près du tas de bois. Toute maison devrait avoir une reine.",
        ],
      },
    },
  },
  {
    id: "down-the-beach",
    giverId: "cass",
    turnInId: "cass",
    requires: ["legs-on-a-whale"],
    level: 83,
    objectives: [
      {
        kind: "show",
        speciesId: "ambulocetus",
        count: 1,
      },
      {
        kind: "show",
        speciesId: "basilosaurus",
        count: 1,
      },
    ],
    reward: {
      xp: 12900,
      money: 2900,
      items: {
        "rainbow-lure": 2,
      },
    },
    text: {
      en: {
        title: "Down the Beach",
        offer: [
          "You remember what I said about the whale with the knee? That its great-grandmothers walked down this beach? I've been thinking. I said it as if I'd seen it. I hadn't.",
          "But there's a thing in the coal pools, lying in the brown water with its eyes out. Jaws like a crocodile. And fur. And feet you could row with.",
          "Bring it here, and bring the long one from the bay too. I want them side by side.",
        ],
        accepted:
          "The coal pools, or the old bank by the river. It lies very still. It's not a log.",
        summary:
          "Cass thinks a furred swimmer in the pools is kin to the whales' ancestors. Bring an Ambulocetus and a Basilosaurus in your team, and show them to Cass on the beach in Coalwater.",
        reminder: "Both together, mind. The walker from the pools and the long one from the bay.",
        complete: [
          "There. Same teeth: pegs in front, blades behind. Same long jaw. Put your hand on it and hum. See? They both feel you through the bone.",
          "So here's one that walks, badly, and swims well. And here's one that only swims, and still has the knees. If I had one more, from in between, I could lay them out like a string of beads.",
          "People ask me what I'm looking for, all day, with my head down. I never had an answer. It's this. It's the ones in between.",
        ],
      },
      fr: {
        title: "En descendant la plage",
        offer: [
          "Tu te souviens de ce que j'ai dit sur la baleine au genou ? Que ses arrière-grands-mères avaient descendu cette plage ? J'y ai repensé. J'en ai parlé comme si je l'avais vu. Je ne l'ai pas vu.",
          "Mais il y a une bête dans les mares à charbon, couchée dans l'eau brune, les yeux dehors. Des mâchoires de crocodile. Et des poils. Et des pieds à ramer.",
          "Amène-la, et amène aussi la longue, de la baie. Je les veux côte à côte.",
        ],
        accepted:
          "Les mares à charbon, ou l'Old Bank, près de la rivière. Elle ne bouge pas du tout. Ce n'est pas une bûche.",
        summary:
          "Cass pense qu'un nageur à poils des mares est parent des ancêtres des baleines. Prends un Ambulocetus et un Basilosaurus dans ton équipe et montre-les à Cass, sur la plage de Coalwater.",
        reminder: "Les deux ensemble, hein. Le marcheur des mares et la longue de la baie.",
        complete: [
          "Voilà. Les mêmes dents : des pointes devant, des lames derrière. La même longue mâchoire. Pose ta main dessus et fredonne. Tu vois ? Ils te sentent tous les deux à travers l'os.",
          "Alors en voici un qui marche, mal, et qui nage bien. Et en voici une qui ne fait que nager, et qui a encore les genoux. S'il m'en fallait encore un, ce serait entre les deux, et je les alignerais comme des perles sur un fil.",
          "On me demande ce que je cherche, toute la journée, la tête baissée. Je n'ai jamais su répondre. C'est ça. Ce sont ceux d'entre les deux.",
        ],
      },
    },
  },
];

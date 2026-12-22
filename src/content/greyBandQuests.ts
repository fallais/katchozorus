import type { QuestContent } from "./questContent";

/**
 * What comes after the giants. Behind the last heap of the second line, a digger guards a cleft where one
 * band of grey clay lies over the last of their bones. Above it the player walks through the ages that
 * followed: Coalwater, where birds with giants' feet and snakes as long as huts fill the empty swamp and
 * the whales have gone back to the sea; the Longgrass, where beasts have grown as tall as trees again;
 * and the Mammoth Steppe, under the ice, where people build with mammoth bone and leave their hands on a
 * cave wall. The last empty place there is the player's, and the news goes home to Ysa, whose song had
 * stopped with the giants.
 */
export const GREY_BAND_QUESTS: readonly QuestContent[] = [
  {
    id: "the-grey-band",
    giverId: "olu",
    turnInId: "bero",
    requires: ["the-end-of-the-second-line"],
    level: 80,
    objectives: [],
    reward: {
      xp: 23000,
      money: 5000,
      items: {},
    },
    text: {
      en: {
        title: "The Grey Band",
        offer: [
          "You found the last heap. So did I, once. And then I climbed up behind it, because I climb everything.",
          "There's a cleft in the mesa there, and a man sitting in it. Bero. He washes bones out of the rock, and he won't let anyone past.",
          "I asked him what was up there. He said: \"Nothing. That's the trouble.\" Go and see if he'll tell you more than that.",
        ],
        accepted: "Past the last heap, in the foot of the mesa. Look for the cleft.",
        summary:
          "Behind the last heap, a man called Bero sits in a cleft in the mesa and lets nobody past. Talk to Bero at Line's End, in the Titan Plains.",
        reminder: "The cleft in the mesa, just east of the last heap. He'll be sitting in it.",
        complete: [
          "Olu sent you? That child will fall off something one day.",
          "I've dug this rock for thirty years. At the bottom, giants. Higher, more giants. Then there's a line of grey clay, no thicker than my finger. And above the line, not one giant's bone. Not one.",
          "I sit here because people who go up and see it come down quiet. But you walked the whole second line. You have a right to know how it ends. Come up.",
        ],
      },
      fr: {
        title: "La bande grise",
        offer: [
          "Tu as trouvé le dernier tas. Moi aussi, un jour. Et puis j'ai grimpé derrière, parce que je grimpe partout.",
          "Il y a une faille dans la mesa, là-bas, et un homme assis dedans. Bero. Il lave les os qu'il sort de la roche, et il ne laisse passer personne.",
          "Je lui ai demandé ce qu'il y avait là-haut. Il a dit : « Rien. C'est bien le problème. » Va voir s'il t'en dira plus.",
        ],
        accepted: "Après le dernier tas, au pied de la mesa. Cherche la faille.",
        summary:
          "Derrière le dernier tas, un homme nommé Bero est assis dans une faille de la mesa et ne laisse passer personne. Parle à Bero à Line's End, dans les Titan Plains.",
        reminder: "La faille dans la mesa, juste à l'est du dernier tas. Il sera assis dedans.",
        complete: [
          "C'est Olu qui t'envoie ? Cet enfant finira par tomber de quelque part.",
          "Je creuse cette roche depuis trente ans. En bas, des géants. Plus haut, encore des géants. Puis il y a une ligne d'argile grise, pas plus épaisse que mon doigt. Et au-dessus de la ligne, pas un seul os de géant. Pas un.",
          "Je reste ici parce que ceux qui montent voir ça redescendent sans un mot. Mais toi, tu as suivi toute la seconde ligne. Tu as le droit de savoir comment elle finit. Monte.",
        ],
      },
    },
  },
  {
    id: "nothing-above-it",
    giverId: "bero",
    turnInId: "noor",
    requires: ["the-grey-band"],
    level: 81,
    objectives: [],
    reward: {
      xp: 23600,
      money: 5200,
      items: {
        "bloom-tonic": 2,
      },
    },
    text: {
      en: {
        title: "Nothing Above It",
        offer: [
          "You passed the line? That grey clay lies over the last bones in every cliff I ever dug, and I've dug on both sides of the sea. There's soot in it. Something burned, everywhere at once.",
          "Now look what comes next. Ferns. Nothing but ferns, for as thick as my arm. They're always the first back after a fire.",
          "And after the ferns, a country. I've only looked at it from the top. There are people down there with peat smoke over their huts. Ask them what lives there now. I need to know that something does.",
        ],
        accepted: "Up and out the far side. It gets hot. Look for the smoke.",
        summary:
          "Above the grey clay there are no more giants, only ferns, and then a new country. Go through the Grey Band to Coalwater and ask at the hamlet of Peatlight what lives there now.",
        reminder: "On through the ferns, out of the top of the pass, and down to the smoke.",
        complete: [
          "Out of the clay? Nobody comes out of the clay. Sit down, you're the colour of ash.",
          "Giants? No. My grandmother's grandmother had a song with giants in it, and even then it was a sad one.",
          "But empty? Listen to that swamp. Does that sound empty to you? Things live here. They only had to grow into the room.",
        ],
      },
      fr: {
        title: "Rien au-dessus",
        offer: [
          "Tu as passé la ligne ? Cette argile grise recouvre les derniers os dans toutes les falaises que j'ai creusées, et j'ai creusé des deux côtés de la mer. Il y a de la suie dedans. Quelque chose a brûlé, partout en même temps.",
          "Regarde maintenant ce qui vient après. Des fougères. Rien que des fougères, sur l'épaisseur de mon bras. Elles sont toujours les premières à revenir après un feu.",
          "Et après les fougères, un pays. Je ne l'ai vu que d'en haut. Il y a des gens là-bas, avec de la fumée de tourbe au-dessus de leurs huttes. Demande-leur ce qui y vit maintenant. J'ai besoin de savoir qu'il y a quelque chose.",
        ],
        accepted: "Monte et sors de l'autre côté. Il y fait chaud. Cherche la fumée.",
        summary:
          "Au-dessus de l'argile grise, il n'y a plus de géants, seulement des fougères, puis un nouveau pays. Traverse la Grey Band jusqu'à Coalwater et demande au hameau de Peatlight ce qui y vit maintenant.",
        reminder:
          "Continue à travers les fougères, sors par le haut du passage, et descends vers la fumée.",
        complete: [
          "Tu sors de l'argile ? Personne ne sort de l'argile. Assieds-toi, tu as la couleur de la cendre.",
          "Des géants ? Non. La grand-mère de ma grand-mère avait une chanson avec des géants dedans, et même alors c'était une chanson triste.",
          "Mais vide ? Écoute ce marais. Tu trouves que ça sonne vide ? Il y a de la vie ici. Il a juste fallu qu'elle grandisse, avec toute cette place.",
        ],
      },
    },
  },
  {
    id: "the-big-beak",
    giverId: "noor",
    turnInId: "noor",
    requires: ["nothing-above-it"],
    level: 81,
    objectives: [
      {
        kind: "show",
        speciesId: "gastornis",
        count: 1,
      },
    ],
    reward: {
      xp: 24000,
      money: 5300,
      items: {
        "magnolia-salve": 3,
      },
    },
    text: {
      en: {
        title: "The Big Beak",
        offer: [
          "Since you've walked with giants, tell me what you make of ours. In the thicket south of here there's a bird taller than I am, with a beak that could take my head off.",
          "Every child in Peatlight is told it eats children. I was told it too. But I've cut peat beside it for forty years, and I still have my head.",
          "Tame one and bring it here, in daylight, where we can all look at it properly.",
        ],
        accepted: "The Beak Thicket, south of the fire. It crashes about. You'll hear it first.",
        summary:
          "Peatlight's children are told that the giant bird in the thicket eats people, but Noor has her doubts. Tame a Gastornis and bring it to Noor at Peatlight, in Coalwater.",
        reminder: "One of the big-beaked birds, from the thicket to the south.",
        complete: [
          "Give it a branch. There! It cracks the nuts and leaves the bark. No hook on the beak, look, and no claws to speak of. That beak is for seeds.",
          "All those years of frightened children, and it's a grazer.",
          "What are you staring at its feet for? Three toes, scales... You've seen feet like that before? On the giants' side of the clay?",
          "Then they didn't all go. The small ones with feathers came through. Take that back to the old man in the pass, when you can.",
        ],
      },
      fr: {
        title: "Le grand bec",
        offer: [
          "Puisque tu as marché avec des géants, dis-moi ce que tu penses des nôtres. Dans le fourré au sud d'ici, il y a un oiseau plus grand que moi, avec un bec à m'arracher la tête.",
          "On raconte à tous les enfants de Peatlight qu'il mange les enfants. On me l'a raconté aussi. Mais je coupe la tourbe à côté de lui depuis quarante ans, et j'ai toujours ma tête.",
          "Apprivoises-en un et amène-le ici, en plein jour, qu'on puisse tous bien le regarder.",
        ],
        accepted:
          "Le Beak Thicket, au sud du feu. Il fait un bruit terrible. Tu l'entendras avant de le voir.",
        summary:
          "On raconte aux enfants de Peatlight que l'oiseau géant du fourré mange les gens, mais Noor en doute. Apprivoise un Gastornis et amène-le à Noor, à Peatlight, dans Coalwater.",
        reminder: "Un des oiseaux au grand bec, du fourré au sud.",
        complete: [
          "Donne-lui une branche. Voilà ! Il casse les noix et laisse l'écorce. Pas de crochet au bec, regarde, et presque pas de griffes. Ce bec est fait pour les graines.",
          "Toutes ces années d'enfants terrifiés, et c'est un brouteur.",
          "Pourquoi regardes-tu ses pattes comme ça ? Trois doigts, des écailles... Tu as déjà vu des pattes pareilles ? Du côté des géants, avant l'argile ?",
          "Alors ils ne sont pas tous partis. Les petits à plumes sont passés. Rapporte ça au vieil homme du passage, quand tu pourras.",
        ],
      },
    },
  },
  {
    id: "the-warm-coils",
    giverId: "fenn",
    turnInId: "fenn",
    requires: ["the-big-beak"],
    level: 82,
    objectives: [
      {
        kind: "defeat",
        speciesId: "titanoboa",
        mapId: "coalwater",
        count: 3,
      },
    ],
    reward: {
      xp: 24600,
      money: 5400,
      items: {
        "lily-root-broth": 3,
      },
    },
    text: {
      en: {
        title: "The Warm Coils",
        offer: [
          "I cut the peat. Under the peat it goes black and hard, and that burns best of all. But I can't get to it. There are snakes lying on it.",
          "Not snakes like you're thinking. As long as three huts, end to end, and so thick I couldn't get my arms round one. They lie in the black pools and wait for something to drink.",
          "They don't bite and let go. They hold on. Drive off three, and I can work a few days.",
        ],
        accepted: "The Coal Pools, south-west. Don't stand at the edge of the water.",
        summary:
          "Giant snakes lie in the black pools where Fenn cuts fuel for Peatlight. Defeat 3 Titanoboa in Coalwater, then return to Fenn.",
        reminder: "Three of the great snakes, at the Coal Pools to the south-west.",
        complete: [
          "Three! I heard the splashing from here.",
          "My father said a snake is as big as its summer is hot. It can't make its own warmth, so it can only grow as far as the sun carries it. The hotter the land, the bigger the snake.",
          "Think how hot it has to be here, to carry that.",
        ],
      },
      fr: {
        title: "Les anneaux tièdes",
        offer: [
          "Je coupe la tourbe. Sous la tourbe, ça devient noir et dur, et c'est ce qui brûle le mieux. Mais je ne peux pas y aller. Il y a des serpents couchés dessus.",
          "Pas des serpents comme tu l'imagines. Longs comme trois huttes bout à bout, et si épais que je n'en ferais pas le tour avec mes bras. Ils restent dans les mares noires et attendent que quelque chose vienne boire.",
          "Ils ne mordent pas pour lâcher ensuite. Ils serrent. Chasses-en trois, et je pourrai travailler quelques jours.",
        ],
        accepted: "Les Coal Pools, au sud-ouest. Ne reste pas au bord de l'eau.",
        summary:
          "Des serpents géants occupent les mares noires où Fenn coupe le combustible de Peatlight. Bats 3 Titanoboa dans Coalwater, puis retourne voir Fenn.",
        reminder: "Trois des grands serpents, aux Coal Pools, au sud-ouest.",
        complete: [
          "Trois ! J'ai entendu les éclaboussures d'ici.",
          "Mon père disait qu'un serpent est aussi grand que son été est chaud. Il ne fabrique pas sa propre chaleur, alors il ne grandit que jusqu'où le soleil le porte. Plus la terre est chaude, plus le serpent est grand.",
          "Imagine la chaleur qu'il faut ici, pour porter ça.",
        ],
      },
    },
  },
  {
    id: "legs-on-a-whale",
    giverId: "cass",
    turnInId: "cass",
    requires: ["the-warm-coils"],
    level: 83,
    objectives: [
      {
        kind: "show",
        speciesId: "basilosaurus",
        count: 1,
      },
    ],
    reward: {
      xp: 25200,
      money: 5500,
      items: {
        "black-glass-lure": 3,
      },
    },
    text: {
      en: {
        title: "Legs on a Whale",
        offer: [
          "Everything that dies in the bay washes up at my feet, so I know the sea by its bones. And one of them makes no sense.",
          "It's a swimmer, as long as the beach is wide. The first person to find one called it a sea lizard. But its teeth are different front and back, like yours and mine. Lizards don't do that.",
          "And far down the body, near the tail, there's a pair of tiny bones with a knee. A knee! Tame a live one. I want to feel along its side.",
        ],
        accepted: "The shallows of Tooth Bay, right here. They come in close to feed.",
        summary:
          "Cass found a knee among the bones of a great sea swimmer. Tame a Basilosaurus in Tooth Bay and show it to Cass, on the beach in Coalwater.",
        reminder: "One of the long swimmers, out of the bay.",
        complete: [
          "Hold it still... here. Under the skin. A leg no longer than my forearm, with a knee, and toes. On a beast that could never stand up!",
          "And it breathes air. It came up twice while we stood here. Warm, too. It isn't a lizard at all. It's one of the furry ones, that went back.",
          "Its great-grandmothers walked down this beach on four legs, and into the water, and never came out.",
        ],
      },
      fr: {
        title: "Des pattes sur une baleine",
        offer: [
          "Tout ce qui meurt dans la baie s'échoue à mes pieds, alors je connais la mer par ses os. Et il y en a un qui n'a aucun sens.",
          "C'est un nageur, aussi long que la plage est large. La première personne qui en a trouvé un l'a appelé lézard de mer. Mais ses dents de devant et du fond sont différentes, comme les tiennes et les miennes. Un lézard n'a pas ça.",
          "Et tout au bout du corps, près de la queue, il y a deux os minuscules avec un genou. Un genou ! Apprivoises-en un vivant. Je veux lui tâter le flanc.",
        ],
        accepted: "Les hauts-fonds de Tooth Bay, juste ici. Ils viennent se nourrir tout près.",
        summary:
          "Cass a trouvé un genou parmi les os d'un grand nageur des mers. Apprivoise un Basilosaurus dans Tooth Bay et montre-le à Cass, sur la plage de Coalwater.",
        reminder: "Un des longs nageurs de la baie.",
        complete: [
          "Tiens-le bien... là. Sous la peau. Une patte pas plus longue que mon avant-bras, avec un genou et des doigts. Sur une bête qui ne pourrait jamais se tenir debout !",
          "Et il respire de l'air. Il est remonté deux fois pendant qu'on était là. Et il est chaud. Ce n'est pas un lézard du tout. C'est une bête à poils, qui est repartie à l'eau.",
          "Ses arrière-grands-mères ont descendu cette plage à quatre pattes, elles sont entrées dans l'eau, et elles n'en sont jamais ressorties.",
        ],
      },
    },
  },
  {
    id: "the-tooth-in-the-bay",
    giverId: "cass",
    turnInId: "cass",
    requires: ["legs-on-a-whale"],
    level: 83,
    objectives: [
      {
        kind: "setBattle",
        setBattleId: "tooth-bay-megalodon",
        count: 1,
      },
    ],
    reward: {
      xp: 26800,
      money: 6000,
      items: {
        "magnolia-salve": 3,
      },
    },
    text: {
      en: {
        title: "The Tooth in the Bay",
        offer: [
          "The swimmers have all come up into the shallows. Every one of them, with their calves on the land side. They only do that for one thing.",
          "Hold out your hand. This washed up at dawn. It covers your palm, doesn't it? That's one tooth. One. And it's fresh.",
          "It's come in over the bar and it can't be bothered to leave, with so much food penned up for it. Will you go in the water?",
        ],
        accepted: "South along the shallows from here. When the small fish vanish, stop walking.",
        summary:
          "A shark with teeth as big as a hand has the whales of Tooth Bay penned in the shallows. Face the Megalodon in the bay, then go back to Cass on the beach.",
        reminder: "The shark, in the shallows to the south-east. The one with the teeth.",
        complete: [
          "It's gone back over the bar! And look at them, they're heading out already, calves and all.",
          "All my life I've picked up those teeth, and I never saw what they belonged to. I think I could have done without it.",
          "You should tell Noor. She'll want to send you north now. She sends all the good ones north.",
        ],
        completeIfTamed: [
          "It follows you? In the shallows, like a calf? I'm not coming any closer, if it's all the same to you.",
          "Look, the swimmers are heading out, calves and all. They're giving you a lot of room.",
          "You should tell Noor. She'll want to send you north now. She sends all the good ones north.",
        ],
      },
      fr: {
        title: "La dent dans la baie",
        offer: [
          "Les nageurs sont tous montés dans les hauts-fonds. Tous, avec leurs petits du côté de la terre. Ils ne font ça que pour une seule raison.",
          "Tends la main. Ça s'est échoué à l'aube. Ça te couvre la paume, hein ? C'est une dent. Une seule. Et elle est fraîche.",
          "Il est entré par-dessus la barre et il ne prend pas la peine de repartir, avec toute cette nourriture parquée pour lui. Tu veux bien aller dans l'eau ?",
        ],
        accepted:
          "Au sud, le long des hauts-fonds. Quand les petits poissons disparaissent, arrête-toi.",
        summary:
          "Un requin aux dents grandes comme la main tient les baleines de Tooth Bay enfermées dans les hauts-fonds. Affronte le Megalodon dans la baie, puis retourne voir Cass sur la plage.",
        reminder: "Le requin, dans les hauts-fonds au sud-est. Celui avec les dents.",
        complete: [
          "Il est reparti par-dessus la barre ! Et regarde-les, ils repartent déjà vers le large, petits compris.",
          "Toute ma vie j'ai ramassé ces dents, sans jamais voir à qui elles étaient. Je crois que je m'en serais bien passé.",
          "Tu devrais le dire à Noor. Elle voudra t'envoyer au nord, maintenant. Elle envoie toujours les meilleurs au nord.",
        ],
        completeIfTamed: [
          "Il te suit ? Dans les hauts-fonds, comme un petit ? Je ne m'approche pas plus, si ça ne te dérange pas.",
          "Regarde, les nageurs repartent vers le large, petits compris. Ils te laissent beaucoup de place.",
          "Tu devrais le dire à Noor. Elle voudra t'envoyer au nord, maintenant. Elle envoie toujours les meilleurs au nord.",
        ],
      },
    },
  },
  {
    id: "where-the-trees-stop",
    giverId: "noor",
    turnInId: "halla",
    requires: ["the-tooth-in-the-bay"],
    level: 84,
    objectives: [],
    reward: {
      xp: 26000,
      money: 5700,
      items: { "rainbow-lure": 6 },
    },
    text: {
      en: {
        title: "Where the Trees Stop",
        offer: [
          "You asked me what lives here. I've shown you the wet end of it. But it isn't always hot, and it isn't all swamp.",
          "Go north and the trees get thin, and then they stop. There's only grass, as far as you can see. My sister married up there. She says there are beasts in it as tall as trees.",
          "I always told her she was homesick and seeing things. Go and find out which of us owes the other an apology.",
        ],
        accepted: "The north trail. Ask for Halla, at Tallgate.",
        summary:
          "Noor's sister says there are beasts as tall as trees in the grass country to the north. Follow the trail to the Longgrass and find Halla at Tallgate.",
        reminder: "North on the trail until the trees stop, then ask for Halla at Tallgate.",
        complete: [
          "Noor sent you? After thirty years of telling me I imagine things?",
          "Ha! Stand by the fire. You smell of peat. That's my childhood, that smell.",
          "You'll see them soon enough. That's why the gate is so tall. We didn't build it that way for people.",
        ],
      },
      fr: {
        title: "Là où s'arrêtent les arbres",
        offer: [
          "Tu m'as demandé ce qui vit ici. Je t'ai montré le bout mouillé. Mais il ne fait pas chaud partout, et tout n'est pas marais.",
          "Va vers le nord : les arbres s'éclaircissent, puis ils s'arrêtent. Il n'y a plus que de l'herbe, à perte de vue. Ma sœur s'est mariée là-haut. Elle dit qu'il y a là des bêtes aussi hautes que des arbres.",
          "Je lui ai toujours dit qu'elle avait le mal du pays et des visions. Va voir laquelle de nous deux doit des excuses à l'autre.",
        ],
        accepted: "Le sentier du nord. Demande Halla, à Tallgate.",
        summary:
          "La sœur de Noor dit qu'il y a des bêtes aussi hautes que des arbres dans le pays d'herbe, au nord. Suis le sentier jusqu'au Longgrass et trouve Halla, à Tallgate.",
        reminder:
          "Au nord par le sentier jusqu'à la fin des arbres, puis demande Halla, à Tallgate.",
        complete: [
          "C'est Noor qui t'envoie ? Après trente ans à me dire que j'imagine des choses ?",
          "Ha ! Viens près du feu. Tu sens la tourbe. C'est toute mon enfance, cette odeur.",
          "Tu les verras bien assez tôt. C'est pour ça que la porte est si haute. On ne l'a pas bâtie comme ça pour les gens.",
        ],
      },
    },
  },
  {
    id: "as-tall-as-trees",
    giverId: "halla",
    turnInId: "halla",
    requires: ["where-the-trees-stop"],
    level: 85,
    objectives: [
      {
        kind: "show",
        speciesId: "paraceratherium",
        count: 1,
      },
    ],
    reward: {
      xp: 26700,
      money: 5800,
      items: {
        "bloom-tonic": 2,
      },
    },
    text: {
      en: {
        title: "As Tall as Trees",
        offer: [
          "In the wood west of the palisade, the lowest leaves are higher than two of me. Something keeps the trees trimmed, and it isn't us.",
          "You've seen the real giants, the ones in the songs. I want you to walk one of ours through that gate and tell me honestly how it compares.",
          "I've waited my whole life to ask someone who would know.",
        ],
        accepted: "The Browse Wood, along the west edge. Look up, not ahead.",
        summary:
          "Something in the wood trims the trees higher than two people standing. Tame a Paraceratherium and bring it to Halla at Tallgate, in the Longgrass.",
        reminder: "One of the tall browsers, from the wood to the west.",
        complete: [
          "Under the lintel... mind its head... there. Well? Tell me.",
          "Not as long as yours, then. No tail to speak of. But its shoulder's over the roof, and see how it folds its lip round a branch and strips it! And fur on its ears. It's warm. It fed its calf on milk.",
          "So the giants went, and the leaves at the top were still there, and in time something grew up to reach them.",
          "The place was empty. It didn't stay empty. I'll tell Noor she can apologise whenever she likes.",
        ],
      },
      fr: {
        title: "Aussi hautes que des arbres",
        offer: [
          "Dans le bois à l'ouest de la palissade, les premières feuilles sont plus hautes que deux fois moi. Quelque chose taille les arbres, et ce n'est pas nous.",
          "Tu as vu les vrais géants, ceux des chansons. Je veux que tu fasses passer un des nôtres par cette porte et que tu me dises franchement ce qu'il vaut à côté.",
          "J'ai attendu toute ma vie de poser la question à quelqu'un qui saurait.",
        ],
        accepted: "Le Browse Wood, le long du bord ouest. Regarde en l'air, pas devant toi.",
        summary:
          "Quelque chose, dans le bois, taille les arbres plus haut que deux personnes debout. Apprivoise un Paraceratherium et amène-le à Halla, à Tallgate, dans le Longgrass.",
        reminder: "Un des grands brouteurs du bois, à l'ouest.",
        complete: [
          "Sous le linteau... attention à sa tête... voilà. Alors ? Dis-moi.",
          "Moins long que les tiens, donc. Presque pas de queue. Mais son épaule dépasse le toit, et regarde comme il enroule sa lèvre autour d'une branche pour l'effeuiller ! Et du poil aux oreilles. Il est chaud. Il a nourri son petit au lait.",
          "Alors les géants sont partis, les feuilles du haut étaient toujours là, et avec le temps quelque chose a grandi pour les atteindre.",
          "La place était vide. Elle ne l'est pas restée. Je dirai à Noor qu'elle peut s'excuser quand elle veut.",
        ],
      },
    },
  },
  {
    id: "the-running-axe",
    giverId: "joss",
    turnInId: "joss",
    requires: ["as-tall-as-trees"],
    level: 86,
    objectives: [
      {
        kind: "defeat",
        speciesId: "phorusrhacos",
        mapId: "longgrass",
        count: 3,
      },
    ],
    reward: {
      xp: 27500,
      money: 6000,
      items: {
        "rainbow-lure": 3,
      },
    },
    text: {
      en: {
        title: "The Running Axe",
        offer: [
          "I watch the east gate. People ask me what for, since nothing out there is bigger than what's in the wood. I tell them: size isn't what kills you out here.",
          "There's a bird in the open grass. It can't fly, it doesn't need to. It runs you down, and then it does this: head back, and chop. Like an axe. Again and again.",
          "They've learned when we go to the river for water. Beat three of them, out on the flats.",
        ],
        accepted: "The Axe Flats, over the ford and east. If you see one, it saw you a while ago.",
        summary:
          "Giant running birds are hunting Tallgate's water-carriers. Defeat 3 Phorusrhacos in the Longgrass, then return to Joss at the east gate of Tallgate.",
        reminder: "Three of the axe-beaks, over the ford to the east.",
        complete: [
          "Three, and you've still got both arms. Sit. Drink something.",
          "Did you see its wings? Little stubs, like a chick's. All of it went into legs and beak.",
          "Noor's folk have a big bird too, she says, and it cracks nuts. Same family of feathers, and one takes the seeds and the other takes the runners. I got the wrong posting.",
        ],
      },
      fr: {
        title: "La hache qui court",
        offer: [
          "Je surveille la porte est. On me demande pourquoi, puisque rien là-bas n'est plus gros que ce qu'il y a dans le bois. Je réponds : ici, ce n'est pas la taille qui tue.",
          "Il y a un oiseau dans l'herbe rase. Il ne vole pas, il n'en a pas besoin. Il te rattrape à la course, et puis il fait ça : la tête en arrière, et il frappe. Comme une hache. Encore et encore.",
          "Ils ont compris à quelle heure on va chercher l'eau au fleuve. Bats-en trois, là-bas, dans les plaines.",
        ],
        accepted:
          "Les Axe Flats, après le gué, à l'est. Si tu en vois un, il t'a vu depuis un moment.",
        summary:
          "Des oiseaux coureurs géants chassent les porteurs d'eau de Tallgate. Bats 3 Phorusrhacos dans le Longgrass, puis retourne voir Joss à la porte est de Tallgate.",
        reminder: "Trois des becs-haches, après le gué, à l'est.",
        complete: [
          "Trois, et tu as encore tes deux bras. Assieds-toi. Bois quelque chose.",
          "Tu as vu ses ailes ? Des petits moignons, comme un poussin. Tout est parti dans les pattes et le bec.",
          "Chez Noor aussi ils ont un gros oiseau, à ce qu'elle dit, et il casse des noix. Même famille à plumes : l'un prend les graines, l'autre prend les coureurs. On m'a donné le mauvais poste.",
        ],
      },
    },
  },
  {
    id: "the-bull-at-the-ford",
    giverId: "halla",
    turnInId: "halla",
    requires: ["the-running-axe"],
    level: 86,
    objectives: [
      {
        kind: "setBattle",
        setBattleId: "ford-deinotherium",
        count: 1,
      },
    ],
    reward: {
      xp: 29200,
      money: 6500,
      items: {
        "new-grass-wrap": 2,
      },
    },
    text: {
      en: {
        title: "The Bull at the Bend",
        offer: [
          "The birds are off the flats, and now nobody can reach the water for another reason. There's a bull on the bank, just below the palisade.",
          "He's got tusks, but they're on upside down. They come out of his chin and hook back towards his chest. He's been hanging his head on trees and tearing them open, and he's started on our fence.",
          "He's old and his temper has gone. I don't want him hurt more than he must be. But he can't stay there.",
        ],
        accepted:
          "Out of the south gate and along the bank to the east. Don't let him get his chin over you.",
        summary:
          "An old bull with tusks growing down from its chin has taken the river bank below Tallgate. Face the Deinotherium by the river, then go back to Halla.",
        reminder: "The old bull, on the river bank south-east of the palisade.",
        complete: [
          "He's gone off down the river, slowly, as if it was his own idea. Good. Let him have that.",
          "I looked at the bark he left. He'd peeled it off in strips as long as I am. That's what the tusks are for, I think. Not for us. Not for fighting at all.",
          "You've seen the wet country and the grass. There's one more, and I don't like it. North. Where the grass goes white.",
        ],
        completeIfTamed: [
          "He walked in behind you like an old friend. Look at him! He's peeling my gatepost.",
          "Those tusks were never for fighting, were they? They're for bark. He strips a tree the way I'd peel a root.",
          "You've seen the wet country and the grass. There's one more, and I don't like it. North. Where the grass goes white.",
        ],
      },
      fr: {
        title: "Le mâle du méandre",
        offer: [
          "Les oiseaux ont quitté les plaines, et maintenant personne ne peut atteindre l'eau pour une autre raison. Il y a un mâle sur la berge, juste sous la palissade.",
          "Il a des défenses, mais posées à l'envers. Elles lui sortent du menton et se recourbent vers son poitrail. Il pend sa tête aux arbres et les éventre, et il s'attaque maintenant à notre clôture.",
          "Il est vieux et il a perdu patience. Je ne veux pas qu'on lui fasse plus de mal qu'il n'en faut. Mais il ne peut pas rester là.",
        ],
        accepted:
          "Sors par la porte sud et longe la berge vers l'est. Ne le laisse pas passer son menton au-dessus de toi.",
        summary:
          "Un vieux mâle, avec des défenses qui descendent de son menton, occupe la berge sous Tallgate. Affronte le Deinotherium au bord du fleuve, puis retourne voir Halla.",
        reminder: "Le vieux mâle, sur la berge, au sud-est de la palissade.",
        complete: [
          "Il est parti en aval, lentement, comme si c'était son idée. Bien. Laissons-lui ça.",
          "J'ai regardé l'écorce qu'il a laissée. Il l'avait pelée en bandes aussi longues que moi. Voilà à quoi servent les défenses, je crois. Pas à nous attaquer. Pas à se battre du tout.",
          "Tu as vu le pays mouillé et le pays d'herbe. Il y en a encore un, et je ne l'aime pas. Au nord. Là où l'herbe devient blanche.",
        ],
        completeIfTamed: [
          "Il t'a suivi comme un vieil ami. Regarde-le ! Il pèle le poteau de ma porte.",
          "Ces défenses n'ont jamais servi à se battre, hein ? C'est pour l'écorce. Il épluche un arbre comme moi une racine.",
          "Tu as vu le pays mouillé et le pays d'herbe. Il y en a encore un, et je ne l'aime pas. Au nord. Là où l'herbe devient blanche.",
        ],
      },
    },
  },
  {
    id: "where-the-grass-goes-white",
    giverId: "halla",
    turnInId: "anouk",
    requires: ["the-bull-at-the-ford"],
    level: 87,
    objectives: [],
    reward: {
      xp: 28300,
      money: 6200,
      items: { "feather-amber-lure": 5 },
    },
    text: {
      en: {
        title: "Where the Grass Goes White",
        offer: [
          "Every year the white comes a little further south. My mother picked fruit in places where I've walked on ice. The world was hot once. Now it's going the other way.",
          "And there are people up there, living right under it. On purpose! They come down to trade in summer, wrapped in fur to the eyes, and they laugh at how we sweat.",
          "Anouk speaks for them. She once told me they have a cave where nobody has ever been forgotten. I've thought about that ever since. Go and see it for both of us.",
        ],
        accepted: "Over the ford, then north. Take everything warm you own.",
        summary:
          "North of the Longgrass the land turns white, and people live right under the ice. Follow the trail to the Mammoth Steppe and find Anouk at Bonehall.",
        reminder: "North over the ford until the grass goes white, then ask for Anouk at Bonehall.",
        complete: [
          "In those clothes? Get in by the fire before you say anything clever.",
          "The ice? It creaks, it doesn't bite. You get used to it. It gives us the river, and the river gives us the grass, and the grass gives us everything else.",
          "The cave. Halla remembered that? Yes. It's there. But first you should see who we live with.",
        ],
      },
      fr: {
        title: "Là où l'herbe blanchit",
        offer: [
          "Chaque année, le blanc descend un peu plus au sud. Ma mère cueillait des fruits là où j'ai marché sur la glace. Le monde a été chaud, un jour. Maintenant il repart dans l'autre sens.",
          "Et il y a des gens là-haut, qui vivent juste dessous. Exprès ! Ils descendent troquer l'été, emmitouflés jusqu'aux yeux, et ils rient de nous voir transpirer.",
          "C'est Anouk qui parle pour eux. Un jour, elle m'a dit qu'ils ont une grotte où personne n'a jamais été oublié. J'y pense depuis. Va la voir pour nous deux.",
        ],
        accepted: "Passe le gué, puis va au nord. Prends tout ce que tu as de chaud.",
        summary:
          "Au nord du Longgrass, la terre devient blanche, et des gens vivent juste sous la glace. Suis le sentier jusqu'à la Mammoth Steppe et trouve Anouk, à Bonehall.",
        reminder:
          "Au nord après le gué, jusqu'à ce que l'herbe blanchisse, puis demande Anouk, à Bonehall.",
        complete: [
          "Dans cette tenue ? Viens près du feu avant de dire quoi que ce soit de malin.",
          "La glace ? Elle grince, elle ne mord pas. On s'y fait. Elle nous donne la rivière, la rivière nous donne l'herbe, et l'herbe nous donne tout le reste.",
          "La grotte. Halla s'en est souvenue ? Oui. Elle est là. Mais d'abord, tu dois voir avec qui on vit.",
        ],
      },
    },
  },
  {
    id: "a-house-of-bones",
    giverId: "anouk",
    turnInId: "anouk",
    requires: ["where-the-grass-goes-white"],
    level: 88,
    objectives: [
      {
        kind: "show",
        speciesId: "mammuthus",
        count: 1,
      },
    ],
    reward: {
      xp: 29300,
      money: 6400,
      items: {
        "new-grass-wrap": 2,
      },
    },
    text: {
      en: {
        title: "A House of Bones",
        offer: [
          "You've been looking at my walls. Go on, ask. Yes, they're bones. There are no trees here worth the name. So: jaws for the foot of the wall, tusks for the door, hide over the top.",
          "We don't kill them for it. The river washes the old ones out of the bank, and some of these jaws are older than my family.",
          "But you can't know a house until you know who it was. Tame one, and bring it to my door.",
        ],
        accepted: "The Mammoth Walk, south-east. They'll be sweeping the snow.",
        summary:
          "The huts of Bonehall are built from mammoths. Tame a Mammuthus and bring it to Anouk at Bonehall, in the Mammoth Steppe.",
        reminder: "One of the great sweepers, from the Mammoth Walk.",
        complete: [
          "Hush. Let it smell the door. It knows. They always stop and touch the bones, and they stand a while.",
          "Small ears, see, so they don't freeze. A hump of fat for the dark months. And feel under the long hair: there's a second coat, thick as moss.",
          "The giants you followed left their stones behind them. These leave us their houses. When I'm cold I think: I'm inside one of them, and it's still keeping someone warm.",
        ],
      },
      fr: {
        title: "Une maison d'os",
        offer: [
          "Tu regardes mes murs. Vas-y, demande. Oui, ce sont des os. Il n'y a pas ici d'arbres dignes de ce nom. Alors : des mâchoires au pied du mur, des défenses pour la porte, des peaux par-dessus.",
          "On ne les tue pas pour ça. La rivière déterre les anciens de la berge, et certaines de ces mâchoires sont plus vieilles que ma famille.",
          "Mais on ne connaît pas une maison tant qu'on ne sait pas qui elle était. Apprivoises-en un, et amène-le à ma porte.",
        ],
        accepted: "Le Mammoth Walk, au sud-est. Ils seront en train de balayer la neige.",
        summary:
          "Les huttes de Bonehall sont faites de mammouths. Apprivoise un Mammuthus et amène-le à Anouk, à Bonehall, dans la Mammoth Steppe.",
        reminder: "Un des grands balayeurs, du Mammoth Walk.",
        complete: [
          "Chut. Laisse-le sentir la porte. Il sait. Ils s'arrêtent toujours pour toucher les os, et ils restent là un moment.",
          "De petites oreilles, tu vois, pour qu'elles ne gèlent pas. Une bosse de graisse pour les mois noirs. Et touche sous les longs poils : il y a un second manteau, épais comme de la mousse.",
          "Les géants que tu as suivis laissaient leurs pierres derrière eux. Ceux-ci nous laissent leurs maisons. Quand j'ai froid, je me dis : je suis à l'intérieur de l'un d'eux, et il tient encore quelqu'un au chaud.",
        ],
      },
    },
  },
  {
    id: "the-long-teeth",
    giverId: "vigg",
    turnInId: "vigg",
    requires: ["a-house-of-bones"],
    level: 88,
    objectives: [
      {
        kind: "defeat",
        speciesId: "smilodon",
        mapId: "mammoth-steppe",
        count: 3,
      },
    ],
    reward: {
      xp: 29900,
      money: 6600,
      items: {
        "feather-amber-lure": 2,
      },
    },
    text: {
      en: {
        title: "The Long Teeth",
        offer: [
          "Calves are going missing from the edge of the herd. I've found where. The rocks to the north-east, on the way to the cave.",
          "Cats. Built like bears in front, no tail, and two teeth down past the chin. They don't chase. They lie flat in the yellow grass, and then they're on you, and they hold you down.",
          "I hunted them when I had two good knees. You have two good knees. Beat three.",
        ],
        accepted:
          "The Sabre Rocks, north-east, where the boulders are. Watch the grass, not the rocks.",
        summary:
          "Sabre-toothed cats lie in wait on the way to the cave and take mammoth calves. Defeat 3 Smilodon in the Mammoth Steppe, then return to Vigg at Bonehall.",
        reminder: "Three of the long-tooths, at the Sabre Rocks.",
        complete: [
          "Good. The herd will feed right up to the rocks tonight.",
          "Funny thing about those teeth. They look terrible, but one bad twist and they snap. So the cat has to pin you still before it bites. All that arm, just to protect its teeth.",
          "And I once saw an old one, lame, with a healed leg. It couldn't have hunted for a season. But it was fat. Somebody fed it. I've been softer on them since.",
        ],
      },
      fr: {
        title: "Les longues dents",
        offer: [
          "Des petits disparaissent au bord du troupeau. J'ai trouvé où. Les rochers au nord-est, sur le chemin de la grotte.",
          "Des chats. Bâtis comme des ours à l'avant, sans queue, et deux dents qui descendent plus bas que le menton. Ils ne poursuivent pas. Ils s'aplatissent dans l'herbe jaune, et puis ils sont sur toi, et ils te clouent au sol.",
          "Je les chassais quand j'avais deux bons genoux. Toi, tu as deux bons genoux. Bats-en trois.",
        ],
        accepted:
          "Les Sabre Rocks, au nord-est, là où sont les blocs. Surveille l'herbe, pas les rochers.",
        summary:
          "Des chats à dents de sabre guettent sur le chemin de la grotte et emportent les petits mammouths. Bats 3 Smilodon dans la Mammoth Steppe, puis retourne voir Vigg, à Bonehall.",
        reminder: "Trois des longues-dents, aux Sabre Rocks.",
        complete: [
          "Bien. Ce soir, le troupeau broutera jusqu'au pied des rochers.",
          "C'est drôle, ces dents. Elles font peur, mais une mauvaise torsion et elles cassent. Alors le chat doit t'immobiliser avant de mordre. Tous ces muscles, juste pour protéger ses dents.",
          "Et un jour j'en ai vu un vieux, boiteux, avec une patte ressoudée. Il n'avait pas pu chasser de toute une saison. Mais il était gras. Quelqu'un l'avait nourri. Depuis, je suis moins dur avec eux.",
        ],
      },
    },
  },
  {
    id: "the-bear-at-the-cave",
    giverId: "anouk",
    turnInId: "etta",
    requires: ["the-long-teeth"],
    level: 89,
    objectives: [
      {
        kind: "setBattle",
        setBattleId: "cave-arctodus",
        count: 1,
      },
    ],
    reward: {
      xp: 32500,
      money: 7200,
      items: {
        "new-grass-wrap": 3,
      },
    },
    text: {
      en: {
        title: "The Bear at the Cave",
        offer: [
          "The road to the cave is open, so now I have to tell you the rest. My granddaughter is in there. Etta. She went to paint, and something lay down outside.",
          "A bear, but not a bear like you've met. Long legs, short face. On all fours it looks me in the eye. When it stands up, it looks over my house.",
          "She has fat for her lamp and she's too stubborn to be frightened. But the lamp won't last for ever. Please.",
        ],
        accepted: "North-east through the Sabre Rocks, to the knoll. It's lying by the way in.",
        summary:
          "Anouk's granddaughter Etta is shut in the painted cave by a giant bear. Face the Arctodus at the mouth of the cave in the Sabre Rocks, then find Etta inside.",
        reminder:
          "The bear by the cave mouth, north-east past the Sabre Rocks. Then go in to Etta.",
        complete: [
          "Is it gone? I heard it breathing for two days. I painted it. Do you want to see? I got the shoulders right.",
          "I wasn't scared. I ran out of red, that's all.",
          "You're the one who came up through the clay! Grandmother said someone had. Hold the lamp. I want to show you something.",
        ],
        completeIfTamed: [
          "It's sitting behind you. Did you know it's sitting behind you?",
          "I listened to it breathing for two days. I painted it. See, I got the shoulders right! Can it stay while I do the ears?",
          "You're the one who came up through the clay! Grandmother said someone had. Hold the lamp. I want to show you something.",
        ],
      },
      fr: {
        title: "L'ours de la grotte",
        offer: [
          "Le chemin de la grotte est libre, alors je dois te dire le reste. Ma petite-fille est à l'intérieur. Etta. Elle est partie peindre, et quelque chose s'est couché dehors.",
          "Un ours, mais pas comme ceux que tu connais. De longues pattes, une face courte. À quatre pattes, il me regarde dans les yeux. Debout, il regarde par-dessus ma maison.",
          "Elle a de la graisse pour sa lampe, et elle est trop têtue pour avoir peur. Mais la lampe ne durera pas toujours. S'il te plaît.",
        ],
        accepted:
          "Au nord-est à travers les Sabre Rocks, jusqu'à la butte. Il est couché près de l'entrée.",
        summary:
          "La petite-fille d'Anouk, Etta, est bloquée dans la grotte peinte par un ours géant. Affronte l'Arctodus à l'entrée de la grotte, dans les Sabre Rocks, puis trouve Etta à l'intérieur.",
        reminder:
          "L'ours près de l'entrée de la grotte, au nord-est après les Sabre Rocks. Ensuite, entre voir Etta.",
        complete: [
          "Il est parti ? Je l'ai entendu respirer pendant deux jours. Je l'ai peint. Tu veux voir ? J'ai réussi les épaules.",
          "Je n'avais pas peur. Je n'avais plus de rouge, c'est tout.",
          "C'est toi qui es monté à travers l'argile ! Grand-mère disait que quelqu'un l'avait fait. Tiens la lampe. Je veux te montrer quelque chose.",
        ],
        completeIfTamed: [
          "Il est assis derrière toi. Tu sais qu'il est assis derrière toi ?",
          "Je l'ai écouté respirer pendant deux jours. Je l'ai peint. Regarde, j'ai réussi les épaules ! Il peut rester pendant que je fais les oreilles ?",
          "C'est toi qui es monté à travers l'argile ! Grand-mère disait que quelqu'un l'avait fait. Tiens la lampe. Je veux te montrer quelque chose.",
        ],
      },
    },
  },
  {
    id: "the-empty-place",
    giverId: "etta",
    turnInId: "ysa",
    requires: ["the-bear-at-the-cave"],
    level: 90,
    objectives: [],
    reward: {
      xp: 38000,
      money: 9000,
      items: {
        "feather-amber-lure": 3,
        "nest-stone": 2,
      },
    },
    text: {
      en: {
        title: "The Empty Place",
        offer: [
          "Everyone who ever wintered here put a hand on this wall. You hold it flat, and someone blows the red over it, and when you take it away, you're still there. That's Grandmother. That small one's me.",
          "See the middle? There's always been an empty place. Nobody knows who it's for. Grandmother says you leave one because somebody is always still on the way.",
          "You walked here from the other side of everything. Put your hand there. Flat. Hold still... there. Now you can't be forgotten.",
          "Where did you start walking? In a cave? Then go back and look at your own wall. I bet it's empty.",
        ],
        accepted: "All the way home! Tell them about the hands.",
        summary:
          "Your hand is on the wall with everyone who ever wintered at the edge of the ice. Go all the way home to Fernhollow, in Verdant Hollow, and tell Ysa what comes after the giants.",
        reminder: "Home, to Ysa at Fernhollow. She was there when you took your first step.",
        complete: [
          "There's red on your fingers, little one. That isn't our red. Sit. Start at the end.",
          "Grey clay, no thicker than a finger. And after it only ferns. And then a bird with a giant's feet, and a whale with knees, and a house that keeps someone warm.",
          "My grandmother's song stops with the giants. I always thought that was because it was finished. It was only as far as she had walked.",
          "The cave where you slept as a child still has bare walls. Come. I've ground the ochre. You first, and then me, and we'll leave a place in the middle.",
        ],
      },
      fr: {
        title: "La place vide",
        offer: [
          "Tous ceux qui ont passé un hiver ici ont posé la main sur ce mur. Tu la tiens bien à plat, quelqu'un souffle le rouge par-dessus, et quand tu la retires, tu es encore là. Ça, c'est Grand-mère. La petite, là, c'est moi.",
          "Tu vois, au milieu ? Il y a toujours eu une place vide. Personne ne sait pour qui. Grand-mère dit qu'on en laisse une parce qu'il y a toujours quelqu'un encore en chemin.",
          "Toi, tu es venu à pied de l'autre bout de tout. Mets ta main là. À plat. Ne bouge plus... voilà. Maintenant, on ne peut plus t'oublier.",
          "Où as-tu commencé à marcher ? Dans une grotte ? Alors retourne voir ton mur à toi. Je parie qu'il est vide.",
        ],
        accepted: "Tout le chemin jusqu'à la maison ! Raconte-leur les mains.",
        summary:
          "Ta main est sur le mur, avec tous ceux qui ont passé un hiver au bord de la glace. Rentre jusqu'à Fernhollow, dans Verdant Hollow, et raconte à Ysa ce qui vient après les géants.",
        reminder: "À la maison, chez Ysa, à Fernhollow. Elle était là pour ton premier pas.",
        complete: [
          "Tu as du rouge sur les doigts, petit. Ce n'est pas notre rouge. Assieds-toi. Commence par la fin.",
          "Une argile grise, pas plus épaisse qu'un doigt. Et après, rien que des fougères. Et puis un oiseau aux pattes de géant, une baleine avec des genoux, et une maison qui tient quelqu'un au chaud.",
          "La chanson de ma grand-mère s'arrête aux géants. J'ai toujours cru que c'était parce qu'elle était finie. C'était seulement jusqu'où elle avait marché.",
          "La grotte où tu dormais enfant a encore les murs nus. Viens. J'ai broyé l'ocre. Toi d'abord, puis moi, et on laissera une place au milieu.",
        ],
      },
    },
  },
];

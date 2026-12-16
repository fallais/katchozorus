import type { QuestContent } from "./questContent";

/**
 * The First Wall shows a second line of giants going west into the waves. Ysa sends the player to
 * the tide-reader, who knows the line's dots for the islets the year's lowest tide uncovers, and
 * her brother leads the way across to a younger land. Chalkmouth, the first place there, has never
 * seen a giant, and sends the player up the great river to Firstbloom, round the first tree to
 * flower, where the songs say the giants went north before any flower opened.
 */
export const SECOND_LINE_QUESTS: readonly QuestContent[] = [
  {
    id: "the-other-line",
    giverId: "ysa",
    turnInId: "wenna",
    requires: ["the-end-of-the-song"],
    level: 60,
    objectives: [],
    reward: { xp: 7800, money: 1700, items: {} },
    text: {
      en: {
        title: "The Other Line",
        offer: [
          "Rested? Good. Then sit, and look at the hide with me.",
          "The second line leaves the nests and goes into the waves, west. Under it, Teru's mother painted a row of dots. My grandmother never sang about any dots.",
          "Someone in Pangaea must know that sea better than anyone: the tide-reader at Spraycliff, on the cliffs above the world ocean. Take the hide to her, little one. If there is a way across, Wenna will know it.",
        ],
        accepted:
          "Back through the smoke, then west past the Gate to the clifftops. Mind the hide in the ash.",
        summary:
          "The second line on the First Wall goes west into the sea, over a row of dots nobody can read. Take Teru's hide to Wenna the tide-reader at Spraycliff, in Panthalassa Reach.",
        reminder: "Wenna, at Spraycliff, on the cliffs over the world ocean. Show her the dots.",
        complete: [
          "A painted hide, from the high nests? Let me see it in the light.",
          "Dots under the second line. One, two... seven, in a row going west. Those aren't footprints. Those are islands.",
          "Once a year the sea goes out further than it ever does, and west of the bay a reef comes up out of it, bar after bar, from islet to islet. On every islet there's a heap of smooth round stones that nobody here ever put there.",
          "My brother Tuo walks the first bars when the water's out. He's never let anyone past him. And the lowest tide is close: I can feel it in the swell.",
        ],
      },
      fr: {
        title: "L'autre file",
        offer: [
          "Reposé ? Bien. Alors assieds-toi, et regarde la peau avec moi.",
          "La deuxième file quitte les nids et part dans les vagues, vers l'ouest. En dessous, la mère de Teru a peint une rangée de points. Ma grand-mère n'a jamais chanté de points.",
          "Quelqu'un, en Pangée, doit connaître cette mer mieux que personne : celle qui lit les marées à Spraycliff, sur les falaises au-dessus de l'océan du monde. Apporte-lui la peau, petit. S'il existe un passage, Wenna le saura.",
        ],
        accepted:
          "Repasse par la fumée, puis à l'ouest après la Porte, jusqu'en haut des falaises. Protège la peau de la cendre.",
        summary:
          "La deuxième file du Premier Mur part vers l'ouest dans la mer, au-dessus d'une rangée de points que personne ne sait lire. Apporte la peau de Teru à Wenna, qui lit les marées à Spraycliff, dans Panthalassa Reach.",
        reminder:
          "Wenna, à Spraycliff, sur les falaises au-dessus de l'océan du monde. Montre-lui les points.",
        complete: [
          "Une peau peinte, venue des hauts nids ? Montre-la-moi à la lumière.",
          "Des points sous la deuxième file. Un, deux... sept, en rang vers l'ouest. Ce ne sont pas des empreintes. Ce sont des îles.",
          "Une fois par an, la mer se retire plus loin que jamais, et à l'ouest de la baie un récif sort de l'eau, une barre après l'autre, d'îlot en îlot. Sur chaque îlot, il y a un tas de pierres rondes et lisses que personne d'ici n'a jamais posé là.",
          "Mon frère Tuo marche sur les premières barres quand l'eau est basse. Il n'a jamais laissé personne passer. Et la plus basse marée approche : je la sens dans la houle.",
        ],
      },
    },
  },
  {
    id: "the-lowest-tide",
    giverId: "wenna",
    turnInId: "tuo",
    requires: ["the-other-line"],
    level: 60,
    objectives: [{ kind: "visit", mapId: "stepping-isles", area: "The Last Reef", count: 1 }],
    reward: { xp: 8400, money: 1800, items: { "amber-lure": 3 } },
    text: {
      en: {
        title: "The Lowest Tide",
        offer: [
          "The swell has gone slack. Tonight the sea goes out further than it has all year.",
          "Tuo is already out on the reef, and this time he won't stand in your way: I told him what the wall says. Go after him. Follow the heaps from islet to islet, and don't stop to look at the fish.",
        ],
        accepted:
          "Down the gully, then west along the beach to the tide post. Keep to the flat rock.",
        summary:
          "At the year's lowest tide a reef comes up west of the beach below Spraycliff: the Stepping Isles. Follow Tuo across them, from heap to heap, and find him on the last reef.",
        reminder:
          "West along the beach to the tide post, then from heap to heap. Tuo is out ahead.",
        complete: [
          "You kept up. Good. Now look, there, across the water.",
          "White cliffs, low and bright, and a river coming out under them. My grandfather saw them from the second heap and thought they were cloud.",
          "The reef stops here, and so do the heaps. The rest is wading, and the sand's firm all the way. There's smoke over that river mouth: somebody lives there.",
          "Go on. I'll wait here for the tide to turn, and then I'll go back and tell Wenna her dots were right.",
        ],
      },
      fr: {
        title: "La plus basse marée",
        offer: [
          "La houle s'est calmée. Cette nuit, la mer va se retirer plus loin qu'à aucun autre moment de l'année.",
          "Tuo est déjà sur le récif, et cette fois il ne te barrera pas la route : je lui ai dit ce que montre le mur. Suis-le. Va de tas en tas, d'îlot en îlot, et ne t'arrête pas pour regarder les poissons.",
        ],
        accepted:
          "Descends par la ravine, puis à l'ouest le long de la plage jusqu'au poteau de marée. Reste sur la roche plate.",
        summary:
          "À la plus basse marée de l'année, un récif sort de l'eau à l'ouest de la plage, sous Spraycliff : les Stepping Isles. Suis Tuo d'un tas de pierres à l'autre, et retrouve-le sur le dernier récif.",
        reminder:
          "À l'ouest le long de la plage jusqu'au poteau de marée, puis de tas en tas. Tuo est devant.",
        complete: [
          "Tu as suivi. Bien. Maintenant regarde, là, de l'autre côté de l'eau.",
          "Des falaises blanches, basses et claires, et une rivière qui sort dessous. Mon grand-père les a vues depuis le deuxième tas, et il a cru que c'étaient des nuages.",
          "Le récif s'arrête ici, et les tas aussi. Le reste, c'est à gué, et le sable est ferme jusqu'au bout. Il y a de la fumée au-dessus de cette embouchure : quelqu'un vit là-bas.",
          "Vas-y. J'attends ici que la marée tourne, puis je rentrerai dire à Wenna que ses points avaient raison.",
        ],
      },
    },
  },
  {
    id: "cliffs-of-small-shells",
    giverId: "haru",
    turnInId: "haru",
    requires: ["the-lowest-tide"],
    level: 61,
    objectives: [{ kind: "gather", itemId: "flint", count: 4 }],
    reward: { xp: 8800, money: 1800, items: {} },
    text: {
      en: {
        title: "Cliffs of Small Shells",
        offer: [
          "Off the sea? On foot? Tuo, you say, from the old land, and you followed heaps of stones. Well. Sit down before you fall down.",
          "I'm Haru. This is Chalkmouth: two huts, one fire, the best fish on the coast. If you're staying, you can be useful.",
          "We cut our blades from the black stone in the cliffs, and the tide's out under them now. Bring me four lumps of it, and I'll show you something about the white stone they sit in.",
        ],
        accepted:
          "Down to the sand and east under the cliffs. The black lumps sit in rows; you'll see.",
        summary:
          "Haru, at Chalkmouth, cuts blades from the flint in the white cliffs. Gather 4 flint at the foot of the White Cliffs, then bring it to Haru.",
        reminder: "Four lumps of the black stone, from the foot of the cliffs.",
        complete: [
          "Good lumps. See the white still stuck to that one? Rub a little off on your thumb, wet it, and look close.",
          "Plates. Tiny round plates, finer than flour. My grandmother said they were the shells of things living in the sea, too small to see, and that the cliffs are nothing but their shells, piled up for longer than anyone can count.",
          "And the black stone grows inside the white, in rows, like eggs laid in sand. From sponges, she said. Don't ask me how a sponge makes a stone.",
          "Heaps of stones, you said? Ama finds smooth stones on the beach every day. Ask her.",
        ],
      },
      fr: {
        title: "Les falaises de petits coquillages",
        offer: [
          "Venu de la mer ? À pied ? Tuo, tu dis, de l'ancien pays, et tu as suivi des tas de pierres. Bon. Assieds-toi avant de tomber.",
          "Moi, c'est Haru. Ici, c'est Chalkmouth : deux huttes, un feu, le meilleur poisson de la côte. Si tu restes, tu peux te rendre utile.",
          "On taille nos lames dans la pierre noire des falaises, et la mer est basse en dessous en ce moment. Rapporte-m'en quatre morceaux, et je te montrerai quelque chose sur la pierre blanche où ils sont pris.",
        ],
        accepted:
          "Descends sur le sable et va vers l'est sous les falaises. Les morceaux noirs sont alignés ; tu verras.",
        summary:
          "Haru, à Chalkmouth, taille des lames dans le silex des falaises blanches. Récolte 4 silex au pied des White Cliffs, puis rapporte-les à Haru.",
        reminder: "Quatre morceaux de pierre noire, au pied des falaises.",
        complete: [
          "De beaux morceaux. Tu vois le blanc encore collé sur celui-là ? Frottes-en un peu sur ton pouce, mouille-le, et regarde de près.",
          "Des plaques. De minuscules plaques rondes, plus fines que de la farine. Ma grand-mère disait que c'étaient les coquilles de petites bêtes qui vivent dans la mer, trop petites pour qu'on les voie, et que les falaises ne sont faites que de leurs coquilles, entassées depuis plus longtemps que personne ne sait compter.",
          "Et la pierre noire pousse dans la blanche, en rangées, comme des œufs pondus dans le sable. À cause des éponges, disait-elle. Ne me demande pas comment une éponge fait une pierre.",
          "Des tas de pierres, tu disais ? Ama trouve des pierres lisses sur la plage tous les jours. Demande-lui.",
        ],
      },
    },
  },
  {
    id: "stones-in-the-belly",
    giverId: "ama",
    turnInId: "ama",
    requires: ["cliffs-of-small-shells"],
    level: 62,
    objectives: [{ kind: "show", speciesId: "elasmosaurus", count: 1 }],
    reward: { xp: 9200, money: 1900, items: { "disc-lure": 2 } },
    text: {
      en: {
        title: "Stones in the Belly",
        offer: [
          "Haru sent you, about the stones? Look, here. Smooth as eggs, every one. I find them in little heaps in the sand when the tide goes out, and not one of them is chalk or flint.",
          "I think the long-necked swimmers leave them, the ones whose necks are longer than the rest of them. I've watched one put its head down to the sea bed in the shallows and come up chewing nothing.",
          "I want to see one close, with my hands on it. Tame one, and bring it here.",
        ],
        accepted:
          "They hunt in the shallows under the cliffs, and at the river mouth. Watch for a neck coming up out of the water like a tree.",
        summary:
          "Ama finds heaps of polished stones on the beach and thinks the long-necked swimmers leave them. Tame an Elasmosaurus and show it to Ama, on the sand below Chalkmouth.",
        reminder: "A long-neck from the shallows. I want to feel where the stones go.",
        complete: [
          "Oh, it's heavy. Hold still, you. There: under the ribs, do you feel it? Like a bag of pebbles.",
          "It swallows them. Its teeth are all spikes, for catching fish, not for chewing, so maybe the stones grind for it. Or it carries them to sit lower in the water, the way we weigh down a net.",
          "Your giants' heaps were stones like these, Tuo said, only bigger. So they swallowed stones too, and the heaps are what's left where they lay down, long ago.",
          "But no giant has walked here in Haru's life, or his grandmother's. Wherever they went, it wasn't this coast.",
        ],
      },
      fr: {
        title: "Des pierres dans le ventre",
        offer: [
          "C'est Haru qui t'envoie, pour les pierres ? Regarde, là. Lisses comme des œufs, toutes. J'en trouve des petits tas dans le sable quand la mer descend, et pas une n'est de la craie ou du silex.",
          "Je crois que ce sont les nageurs à long cou qui les laissent, ceux dont le cou est plus long que tout le reste. J'en ai vu un plonger la tête jusqu'au fond, dans les hauts-fonds, et remonter en mâchant du vide.",
          "Je veux en voir un de près, et poser les mains dessus. Apprivoise-en un, et amène-le ici.",
        ],
        accepted:
          "Ils chassent dans les hauts-fonds sous les falaises, et à l'embouchure. Guette un cou qui sort de l'eau comme un tronc d'arbre.",
        summary:
          "Ama trouve des tas de pierres polies sur la plage et pense que les nageurs à long cou les laissent. Apprivoise un Elasmosaurus et montre-le à Ama, sur le sable sous Chalkmouth.",
        reminder: "Un long-cou des hauts-fonds. Je veux sentir où vont les pierres.",
        complete: [
          "Oh, qu'il est lourd. Reste tranquille, toi. Là : sous les côtes, tu sens ? Comme un sac de cailloux.",
          "Il les avale. Ses dents ne sont que des pointes, pour attraper les poissons, pas pour mâcher, alors peut-être que les pierres broient pour lui. Ou bien il les porte pour s'enfoncer dans l'eau, comme on leste un filet.",
          "Les tas de tes géants, c'étaient des pierres comme celles-là, a dit Tuo, en plus gros. Alors eux aussi avalaient des pierres, et ces tas, c'est ce qui reste là où ils se sont couchés, il y a longtemps.",
          "Mais aucun géant n'est passé ici du vivant de Haru, ni de celui de sa grand-mère. Où qu'ils soient allés, ce n'est pas sur cette côte.",
        ],
      },
    },
  },
  {
    id: "the-shadow-at-the-river-mouth",
    giverId: "haru",
    turnInId: "haru",
    requires: ["stones-in-the-belly"],
    level: 63,
    objectives: [{ kind: "setBattle", setBattleId: "river-mouth-mosasaurus", count: 1 }],
    reward: { xp: 10400, money: 2200, items: { "forkfern-wrap": 2 } },
    text: {
      en: {
        title: "The Shadow at the River Mouth",
        offer: [
          "No boats out for three days now. There's a shadow lying across the river mouth, longer than both huts end to end, and every net we put out comes back cut.",
          "A sea lizard. They come in from the open seaway when the fish run up the river. Most years they're gone in a day. This one likes it here.",
          "You've got beasts that walked across the sea. Go and move it.",
        ],
        accepted:
          "Out over the mud to the mouth, at low water. It'll be lying in the channel. Don't let it get between you and the sand.",
        summary:
          "A Mosasaurus is lying across the river mouth, and Chalkmouth's boats can't go out. Wade out over the mud flats at the River Mouth and drive it off, then go back to Haru.",
        reminder: "The shadow at the river mouth. Over the mud, out in the channel.",
        complete: [
          "Gone? Out past the shallows, Ama says, and it didn't look back.",
          "Did you see inside its mouth? Teeth in the jaws, and another row on the roof of the mouth, all pointing back. Whatever goes in doesn't come out.",
          "The boats will be out by evening. And you'll be going up the river after your giants, I expect. The forest folk upriver keep songs older than ours.",
        ],
        completeIfTamed: [
          "You brought it back with you. Into my river. Behind my boats.",
          "Well, it follows you and not the fish, so I'll take it. Did you see inside its mouth? Teeth in the jaws, and another row on the roof of the mouth, all pointing back.",
          "Keep it out in the channel when the boats go by. And you'll be going up the river after your giants, I expect. The forest folk upriver keep songs older than ours.",
        ],
      },
      fr: {
        title: "L'ombre de l'embouchure",
        offer: [
          "Pas un bateau dehors depuis trois jours. Il y a une ombre couchée en travers de l'embouchure, plus longue que nos deux huttes bout à bout, et chaque filet qu'on pose revient coupé.",
          "Un lézard de mer. Ils viennent du large quand les poissons remontent la rivière. La plupart des années, ils repartent en un jour. Celui-là se plaît ici.",
          "Tu as des bêtes qui ont traversé la mer à pied. Va le déloger.",
        ],
        accepted:
          "Traverse la vase jusqu'à l'embouchure, à marée basse. Il sera couché dans le chenal. Ne le laisse pas se mettre entre toi et le sable.",
        summary:
          "Un Mosasaurus est couché en travers de l'embouchure, et les bateaux de Chalkmouth ne peuvent plus sortir. Traverse les vasières jusqu'à la River Mouth et chasse-le, puis retourne voir Haru.",
        reminder: "L'ombre de l'embouchure. Par la vase, dans le chenal.",
        complete: [
          "Parti ? Au-delà des hauts-fonds, dit Ama, et il ne s'est pas retourné.",
          "Tu as vu l'intérieur de sa gueule ? Des dents sur les mâchoires, et une autre rangée sur le palais, toutes tournées vers le fond. Ce qui entre ne ressort pas.",
          "Les bateaux sortiront ce soir. Et toi, tu vas remonter la rivière après tes géants, j'imagine. Les gens de la forêt, en amont, gardent des chants plus vieux que les nôtres.",
        ],
        completeIfTamed: [
          "Tu l'as ramené avec toi. Dans ma rivière. Derrière mes bateaux.",
          "Bon, il te suit, toi, et pas les poissons, alors je m'en contenterai. Tu as vu l'intérieur de sa gueule ? Des dents sur les mâchoires, et une autre rangée sur le palais, toutes tournées vers le fond.",
          "Garde-le au large quand les bateaux passent. Et toi, tu vas remonter la rivière après tes géants, j'imagine. Les gens de la forêt, en amont, gardent des chants plus vieux que les nôtres.",
        ],
      },
    },
  },
  {
    id: "up-the-river",
    giverId: "haru",
    turnInId: "onni",
    requires: ["the-shadow-at-the-river-mouth"],
    level: 63,
    objectives: [],
    reward: { xp: 9600, money: 2000, items: {} },
    text: {
      en: {
        title: "Up the River",
        offer: [
          "Kobi's raft came down this morning with cones to trade, and he's poling back up tomorrow. You'll walk faster than he poles.",
          "Up the river, in the forest, is Firstbloom: a palisade round a tree like no other tree. Their Speaker keeps the songs. Tell Onni that Haru sent you, and that the shadow's gone from the mouth.",
        ],
        accepted:
          "West along the clifftop track, then into the trees. Keep the river on your left and you can't miss it.",
        summary:
          "Haru sends you up the great river to Firstbloom, the forest's capital, where Speaker Onni keeps the oldest songs. Go to Onni in the Wealdwood.",
        reminder: "Upriver, to Firstbloom. Onni sits under the tree.",
        complete: [
          "Haru sent you? Then the shadow's gone from the mouth, and we'll have fish again. Sit, traveller. You're under the oldest tree in the world that flowers.",
          "Look up. Those white cups. When my grandmothers' grandmothers were young nothing flowered at all: there were cones, and ferns, and dust on the wind. Then this tree.",
          "And you've come over the sea after heaps of stones. I know a song with stones in it. But let me see first what kind of traveller you are.",
        ],
      },
      fr: {
        title: "En remontant la rivière",
        offer: [
          "Le radeau de Kobi est descendu ce matin avec des cônes à échanger, et il remonte demain à la perche. Tu marcheras plus vite qu'il ne pousse.",
          "En amont, dans la forêt, il y a Firstbloom : une palissade autour d'un arbre pas comme les autres. Leur Parole garde les chants. Dis à Onni que c'est Haru qui t'envoie, et que l'ombre a quitté l'embouchure.",
        ],
        accepted:
          "À l'ouest par le chemin des falaises, puis sous les arbres. Garde la rivière sur ta gauche et tu ne peux pas te tromper.",
        summary:
          "Haru t'envoie remonter la grande rivière jusqu'à Firstbloom, la capitale de la forêt, où Onni, la Parole, garde les plus vieux chants. Va trouver Onni dans le Wealdwood.",
        reminder: "En amont, jusqu'à Firstbloom. Onni est assise sous l'arbre.",
        complete: [
          "Haru t'envoie ? Alors l'ombre a quitté l'embouchure, et on aura du poisson. Assieds-toi, voyageur. Tu es sous le plus vieil arbre du monde qui fleurisse.",
          "Lève les yeux. Ces coupes blanches. Quand les grands-mères de mes grands-mères étaient jeunes, rien ne fleurissait : il y avait des cônes, des fougères, et de la poussière dans le vent. Puis cet arbre.",
          "Et toi, tu as traversé la mer derrière des tas de pierres. Je connais un chant où il y a des pierres. Mais laisse-moi d'abord voir quel genre de voyageur tu es.",
        ],
      },
    },
  },
  {
    id: "where-the-flowers-begin",
    giverId: "onni",
    turnInId: "onni",
    requires: ["up-the-river"],
    level: 64,
    objectives: [{ kind: "visit", mapId: "wealdwood", area: "Flower Meadow", count: 1 }],
    reward: { xp: 9800, money: 2000, items: { "forkfern-tea": 2 } },
    text: {
      en: {
        title: "Where the Flowers Begin",
        offer: [
          "North of the palisade, by the stream, the flowers have got out of the tree's shade and into the grass. Little ones, no bigger than your thumbnail. Every year there are more.",
          "Go and kneel in the meadow at midday, and watch what comes to them. Then tell me what you saw.",
        ],
        accepted: "Out of the north gate. Mind where you kneel.",
        summary:
          "Speaker Onni wants you to watch the small flowers spreading through the Flower Meadow, north of Firstbloom, and see what visits them. Visit the Flower Meadow, then go back to Onni.",
        reminder: "The meadow north of the gate. Watch what comes to the flowers.",
        complete: [
          "Beetles. Yes. Fat little beetles crawling from cup to cup, dusted yellow, eating as they go.",
          "My grandmother said the tree feeds them so that they carry its dust from flower to flower, and that it can't make seed without them.",
          "No humming bees yet, no butterflies. There will be, the song says, when the flowers have covered the world.",
        ],
      },
      fr: {
        title: "Là où commencent les fleurs",
        offer: [
          "Au nord de la palissade, près du ruisseau, les fleurs sont sorties de l'ombre de l'arbre et sont parties dans l'herbe. Des petites, pas plus grandes que ton ongle. Chaque année, il y en a plus.",
          "Va t'agenouiller dans le pré à midi, et regarde ce qui vient à elles. Puis raconte-moi ce que tu as vu.",
        ],
        accepted: "Sors par la porte nord. Fais attention où tu t'agenouilles.",
        summary:
          "Onni, la Parole, veut que tu observes les petites fleurs qui gagnent le Flower Meadow, au nord de Firstbloom, et ce qui vient les visiter. Va dans le Flower Meadow, puis retourne voir Onni.",
        reminder: "Le pré au nord de la porte. Regarde ce qui vient aux fleurs.",
        complete: [
          "Des scarabées. Oui. De gros petits scarabées qui vont de coupe en coupe, poudrés de jaune, et qui mangent en chemin.",
          "Ma grand-mère disait que l'arbre les nourrit pour qu'ils portent sa poussière de fleur en fleur, et qu'il ne peut pas faire de graines sans eux.",
          "Pas encore d'abeilles qui bourdonnent, pas de papillons. Il y en aura, dit le chant, quand les fleurs auront couvert le monde.",
        ],
      },
    },
  },
  {
    id: "a-spike-on-the-thumb",
    giverId: "tama",
    turnInId: "tama",
    requires: ["where-the-flowers-begin"],
    level: 65,
    objectives: [{ kind: "show", speciesId: "iguanodon", count: 1 }],
    reward: { xp: 10200, money: 2100, items: { "stonewood-lure": 2 } },
    text: {
      en: {
        title: "A Spike on the Thumb",
        offer: [
          "The carving over my door is the oldest in Firstbloom: the big grazer of the glade, cut by my grandfather's grandfather. Look at its nose. A spike, like a horn.",
          "My son says the living ones have no horn on their nose. My son says a lot of things. Tame one from the glade and bring it here, and we'll settle it.",
        ],
        accepted: "West of the palisade, in the ferns. They come out to graze at dusk.",
        summary:
          "Tama the carver's oldest carving shows an Iguanodon with a spike on its nose. Tame an Iguanodon in the Iguanodon Glade and show it to Tama in Firstbloom.",
        reminder: "A grazer from the glade, west of the palisade. Let's see its nose.",
        complete: [
          "Well. Its nose is as smooth as a river stone. And there's the spike: on its thumb, standing out from its hand like a stake.",
          "Grandfather's grandfather must have found a spike on its own, in the ground, and put it where it looked right to him. I'd have done the same.",
          "It walks on its hands to graze, see, and rears up to reach. And the spike's for fighting, or for cracking cones, or both. I'll cut it again. Properly, this time.",
        ],
      },
      fr: {
        title: "Une pointe sur le pouce",
        offer: [
          "La sculpture au-dessus de ma porte est la plus vieille de Firstbloom : le grand brouteur de la clairière, taillé par le grand-père de mon grand-père. Regarde son nez. Une pointe, comme une corne.",
          "Mon fils dit que les vrais n'ont pas de corne sur le nez. Mon fils dit beaucoup de choses. Apprivoise-en un dans la clairière et amène-le ici, qu'on règle ça.",
        ],
        accepted:
          "À l'ouest de la palissade, dans les fougères. Ils sortent brouter au crépuscule.",
        summary:
          "La plus vieille sculpture de Tama montre un Iguanodon avec une pointe sur le nez. Apprivoise un Iguanodon dans l'Iguanodon Glade et montre-le à Tama, à Firstbloom.",
        reminder: "Un brouteur de la clairière, à l'ouest de la palissade. Qu'on voie son nez.",
        complete: [
          "Eh bien. Son nez est lisse comme un galet. Et la pointe est là : sur son pouce, plantée hors de sa main comme un piquet.",
          "Le grand-père de mon grand-père a dû trouver une pointe toute seule, dans la terre, et la mettre là où elle lui semblait aller. J'aurais fait pareil.",
          "Il marche sur les mains pour brouter, tu vois, et il se dresse pour attraper les branches. Et la pointe, c'est pour se battre, ou pour casser les cônes, ou les deux. Je vais la retailler. Correctement, cette fois.",
        ],
      },
    },
  },
  {
    id: "sickle-claws",
    giverId: "rena",
    turnInId: "rena",
    requires: ["a-spike-on-the-thumb"],
    level: 66,
    objectives: [{ kind: "defeat", speciesId: "deinonychus", mapId: "wealdwood", count: 3 }],
    reward: { xp: 10800, money: 2300, items: { "forkfern-wrap": 2 } },
    text: {
      en: {
        title: "Sickle Claws",
        offer: [
          "The grazers in the glade are calving, and every year the sickle-claws come for the calves. They hunt in threes and fours, out of the wood east of the gate.",
          "Each one has a claw on each foot as long as my hand, held up off the ground so it stays sharp. They jump on a calf and hang on. Thin them out for me: three of them.",
        ],
        accepted:
          "Out of the east gate and into the wood. Don't go in with fewer beasts than they have.",
        summary:
          "Deinonychus come out of the Sickle Wood to hunt the Iguanodon calves. Beat 3 Deinonychus in the Wealdwood, then go back to Rena at Firstbloom's east gate.",
        reminder: "Three sickle-claws, in the wood east of the gate.",
        complete: [
          "Three? The calves will have a quiet season, then.",
          "Onni says you're asking after giants. I've hunted every valley from here to the white cliffs and never seen one.",
          "But the songs say the giants passed this way before the first flower opened, going north, to where the winter night never ends. Ask Onni for that song, when she's ready to sing it.",
        ],
      },
      fr: {
        title: "Griffes en faucille",
        offer: [
          "Les brouteurs de la clairière mettent bas, et chaque année les griffes-en-faucille viennent pour les petits. Ils chassent par trois ou quatre, depuis le bois à l'est de la porte.",
          "Chacun a sur chaque pied une griffe aussi longue que ma main, tenue levée pour qu'elle reste aiguisée. Ils sautent sur un petit et ne lâchent plus. Éclaircis-les-moi : trois.",
        ],
        accepted:
          "Sors par la porte est, et entre dans le bois. N'y va pas avec moins de bêtes qu'eux.",
        summary:
          "Des Deinonychus sortent du Sickle Wood pour chasser les petits des Iguanodon. Bats 3 Deinonychus dans le Wealdwood, puis retourne voir Rena à la porte est de Firstbloom.",
        reminder: "Trois griffes-en-faucille, dans le bois à l'est de la porte.",
        complete: [
          "Trois ? Les petits auront une saison tranquille, alors.",
          "Onni dit que tu cherches des géants. J'ai chassé dans chaque vallée d'ici aux falaises blanches, et je n'en ai jamais vu un.",
          "Mais les chants disent que les géants sont passés par ici avant que s'ouvre la première fleur, vers le nord, là où la nuit d'hiver ne finit jamais. Demande ce chant à Onni, quand elle voudra bien le chanter.",
        ],
      },
    },
  },
];

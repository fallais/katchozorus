import type { QuestContent } from "./questContent";

/**
 * The First Wall shows a second line of giants going west into the waves. Ysa sends the player to
 * the tide-reader, who knows the line's dots for the islets the year's lowest tide uncovers, and
 * her brother leads the way across to a younger land. Chalkmouth, the first place there, has never
 * seen a giant, and sends the player up the great river to Firstbloom, round the first tree to
 * flower, where the songs say the giants went north before any flower opened. At Longhearth, which keeps
 * its fire through the polar winter's weeks of dark, their stones lie under the moss and lead west,
 * to Hornfield's horned herds and their old tyrant, and then south, where Duneholm's egg-readers
 * know the giants' round eggs from the egg thief's long ones, and east over Greatriver's raft bridge
 * to the Titan Plains, where the giants still walk and nest. The last heap ends the line, and the
 * news goes home to Nilo, who swore to walk it.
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
  {
    id: "the-long-night",
    giverId: "onni",
    turnInId: "hesk",
    requires: ["sickle-claws"],
    level: 66,
    objectives: [],
    reward: { xp: 11000, money: 2300, items: {} },
    text: {
      en: {
        title: "The Long Night",
        offer: [
          "Rena told you there's a song. Here it is, then, the way my grandmother sang it to me:",
          "'Before the first cup opened, the long-necks walked north, past the forest, to where the sun goes down in autumn and does not rise again until spring. There they left their stones under the snow, and turned toward the setting sun.'",
          "North of us is the Longnight Forest. The folk at Longhearth keep a fire burning all winter, through the dark, and Hesk keeps it. Go and ask Hesk about the stones.",
        ],
        accepted: "Out of the west gate and north, into the pines. The trees get darker as you go.",
        summary:
          "Onni's song says the giants walked north long ago, to where the winter night lasts for weeks, and left their stones under the snow. Go to Hesk, who keeps the fire at Longhearth, in the Longnight Forest.",
        reminder: "North into the pines, to the fire that never goes out. Hesk keeps it.",
        complete: [
          "A stranger from the south, in the light season. You picked your time well: come at midwinter and you'd walk the whole way in the dark.",
          "Every autumn the sun goes down behind those mountains and stays down, for weeks. We keep this fire burning the whole time. It hasn't gone out since my grandmother lit it.",
          "Stones, you say? There are heaps of round stones under the moss, north-east of here. But first you should see how we live through the dark, and who lives through it with us.",
        ],
      },
      fr: {
        title: "La longue nuit",
        offer: [
          "Rena t'a dit qu'il y avait un chant. Le voici, comme ma grand-mère me le chantait :",
          "« Avant que s'ouvre la première coupe, les longs-cous ont marché vers le nord, au-delà de la forêt, jusqu'où le soleil se couche à l'automne et ne se relève qu'au printemps. Là, ils ont laissé leurs pierres sous la neige, et se sont tournés vers le soleil couchant. »",
          "Au nord de chez nous, il y a la Longnight Forest. Les gens de Longhearth y gardent un feu allumé tout l'hiver, dans le noir, et c'est Hesk qui le garde. Va demander à Hesk, pour les pierres.",
        ],
        accepted:
          "Sors par la porte ouest, puis va au nord, dans les pins. Les arbres s'assombrissent à mesure qu'on avance.",
        summary:
          "Le chant d'Onni dit que les géants ont marché vers le nord il y a longtemps, là où la nuit d'hiver dure des semaines, et ont laissé leurs pierres sous la neige. Va trouver Hesk, qui garde le feu de Longhearth, dans la Longnight Forest.",
        reminder:
          "Au nord dans les pins, jusqu'au feu qui ne s'éteint jamais. C'est Hesk qui le garde.",
        complete: [
          "Un étranger venu du sud, à la saison claire. Tu as bien choisi ton moment : viens au cœur de l'hiver et tu ferais tout le chemin dans le noir.",
          "Chaque automne, le soleil passe derrière ces montagnes et y reste, des semaines durant. On garde ce feu allumé tout ce temps-là. Il ne s'est pas éteint depuis que ma grand-mère l'a allumé.",
          "Des pierres, tu dis ? Il y a des tas de pierres rondes sous la mousse, au nord-est d'ici. Mais d'abord, tu devrais voir comment on traverse le noir, et qui le traverse avec nous.",
        ],
      },
    },
  },
  {
    id: "the-herd-that-stays",
    giverId: "hesk",
    turnInId: "hesk",
    requires: ["the-long-night"],
    level: 67,
    objectives: [{ kind: "show", speciesId: "edmontosaurus", count: 1 }],
    reward: { xp: 11400, money: 2400, items: { "emberroot-tonic": 3 } },
    text: {
      en: {
        title: "The Herd That Stays",
        offer: [
          "In the south, they say, the grazers walk away from the cold. Ours don't. The duckbills stay all winter, eating bark and twigs and whatever's under the snow, in the dark.",
          "Their calves hatch here in the spring. I've watched them for fifty winters. Tame one of the duckbills from the valley and bring it to the fire, and you'll see.",
        ],
        accepted: "South of the fire, in the bracken of the valley. You'll hear them honk.",
        summary:
          "Hesk says the duckbilled herds of the Longnight Forest stay through the winter dark instead of leaving. Tame an Edmontosaurus in the Herd Valley and show it to Hesk at Longhearth.",
        reminder: "A duckbill from the valley. Bring it to the fire.",
        complete: [
          "There. Feel its teeth: hundreds of them, packed in rows and worn flat like a grinding stone. It can chew anything the forest has, even in the dark.",
          "And look at the top of its head: a soft comb, like a cockerel's. You'd never guess it from the bones.",
          "They stay because they can eat what's here. And because the hunters that follow herds south don't come back until spring. Mostly.",
        ],
      },
      fr: {
        title: "Le troupeau qui reste",
        offer: [
          "Au sud, à ce qu'on dit, les brouteurs s'en vont quand vient le froid. Pas les nôtres. Les becs-de-canard restent tout l'hiver, à manger l'écorce, les brindilles et ce qu'il y a sous la neige, dans le noir.",
          "Leurs petits éclosent ici, au printemps. Ça fait cinquante hivers que je les regarde. Apprivoise un bec-de-canard de la vallée et amène-le près du feu, tu verras.",
        ],
        accepted: "Au sud du feu, dans les fougères de la vallée. Tu les entendras cancaner.",
        summary:
          "Hesk dit que les troupeaux de becs-de-canard de la Longnight Forest traversent la nuit d'hiver au lieu de partir. Apprivoise un Edmontosaurus dans la Herd Valley et montre-le à Hesk, à Longhearth.",
        reminder: "Un bec-de-canard de la vallée. Amène-le près du feu.",
        complete: [
          "Là. Tâte ses dents : des centaines, serrées en rangées et usées à plat comme une meule. Il peut mâcher tout ce que la forêt a, même dans le noir.",
          "Et regarde le dessus de sa tête : une crête molle, comme celle d'un coq. Jamais tu ne la devinerais d'après les os.",
          "Ils restent parce qu'ils peuvent manger ce qu'il y a ici. Et parce que les chasseurs qui suivent les troupeaux vers le sud ne reviennent pas avant le printemps. La plupart.",
        ],
      },
    },
  },
  {
    id: "eyes-in-the-dark",
    giverId: "taavi",
    turnInId: "taavi",
    requires: ["the-herd-that-stays"],
    level: 68,
    objectives: [{ kind: "catch", speciesId: "troodon", mapId: "longnight-forest", count: 1 }],
    reward: { xp: 11800, money: 2500, items: { "black-glass-lure": 2 } },
    text: {
      en: {
        title: "Eyes in the Dark",
        offer: [
          "'Mostly', Hesk says. She's being kind. One hunter stays all winter too, and it doesn't need the light.",
          "Small and quick, with eyes as big as the palm of your hand, and it hunts under the pines in the dark, when we can't see our own feet. I'd like to see something that sees in the dark, in the light. Tame one.",
        ],
        accepted: "In the dark pines, east and south. Go in daylight. Not that it helps much.",
        summary:
          "Taavi says a small hunter with huge eyes hunts through the long winter night. Tame a Troodon in the Dark Pines and bring it to Taavi at Longhearth.",
        reminder: "The big-eyed hunter, from the dark pines.",
        complete: [
          "Look at those eyes. Facing forward, like an owl's, and so big there's hardly room in its head for anything else. Except a brain, and a big one for its size.",
          "And that claw, held up off the ground like the sickle-claws' in the south, only smaller. It doesn't need the light. It needs you not to see it.",
        ],
      },
      fr: {
        title: "Des yeux dans le noir",
        offer: [
          "« La plupart », dit Hesk. Elle est gentille. Il y a un chasseur qui reste tout l'hiver, lui aussi, et il n'a pas besoin de lumière.",
          "Petit et vif, avec des yeux aussi grands que le creux de ta main, et il chasse sous les pins dans le noir, quand on ne voit même plus ses pieds. J'aimerais voir à la lumière quelque chose qui voit dans le noir. Apprivoise-en un.",
        ],
        accepted:
          "Dans les pins sombres, à l'est et au sud. Vas-y de jour. Pas que ça aide beaucoup.",
        summary:
          "Taavi dit qu'un petit chasseur aux yeux immenses chasse pendant toute la longue nuit d'hiver. Apprivoise un Troodon dans les Dark Pines et rapporte-le à Taavi, à Longhearth.",
        reminder: "Le chasseur aux grands yeux, des pins sombres.",
        complete: [
          "Regarde ces yeux. Tournés vers l'avant, comme ceux d'une chouette, et si grands qu'il reste à peine de la place pour le reste dans sa tête. Sauf pour un cerveau, et un gros pour sa taille.",
          "Et cette griffe, tenue levée comme celle des griffes-en-faucille du sud, en plus petit. Il n'a pas besoin de lumière. Il a besoin que tu ne le voies pas.",
        ],
      },
    },
  },
  {
    id: "the-drowned-ford",
    giverId: "hesk",
    turnInId: "hesk",
    requires: ["eyes-in-the-dark"],
    level: 69,
    objectives: [{ kind: "setBattle", setBattleId: "drowned-ford-pachyrhinosaurus", count: 1 }],
    reward: { xp: 12400, money: 2700, items: { "forkfern-wrap": 2 } },
    text: {
      en: {
        title: "The Drowned Ford",
        offer: [
          "West of here the road wades the river at a ford. Long ago a whole herd of the lump-nosed horned beasts tried to cross it in the spring flood, and drowned. Hundreds of them. Their bones are still in the bank.",
          "Every year the herd comes back to that ford, as if they remember. This year an old bull has taken it, and he charges anyone who comes down to the water, even us.",
          "The road west goes through there, and so do your stones. Move him.",
        ],
        accepted: "West, down to the river. He stands on the bar below the bones.",
        summary:
          "An old Pachyrhinosaurus bull charges anyone who comes to the Drowned Ford, where a whole herd once drowned in a flood. Face him on the bar below the bones, then go back to Hesk.",
        reminder: "The old bull at the Drowned Ford, on the bar below the bones.",
        complete: [
          "He's gone up the bank? Good. Bulls get like that when they're old. He was standing on his own herd's bones, you know.",
          "Now. You came for stones.",
        ],
        completeIfTamed: [
          "He's following you? Well. He's never followed anyone before.",
          "Keep him away from my fire; he charges sparks. Now. You came for stones.",
        ],
      },
      fr: {
        title: "Le gué des noyés",
        offer: [
          "À l'ouest d'ici, la route traverse la rivière à gué. Il y a longtemps, tout un troupeau de bêtes à cornes au nez bosselé a voulu la passer pendant la crue de printemps, et s'est noyé. Des centaines. Leurs os sont encore dans la berge.",
          "Chaque année, le troupeau revient à ce gué, comme s'il se souvenait. Cette année, un vieux mâle l'a pris pour lui, et il charge quiconque descend à l'eau, même nous.",
          "La route de l'ouest passe par là, et tes pierres aussi. Déloge-le.",
        ],
        accepted: "À l'ouest, jusqu'à la rivière. Il se tient sur le banc, sous les os.",
        summary:
          "Un vieux Pachyrhinosaurus mâle charge quiconque approche du Drowned Ford, où tout un troupeau s'est noyé autrefois pendant une crue. Affronte-le sur le banc sous les os, puis retourne voir Hesk.",
        reminder: "Le vieux mâle du Drowned Ford, sur le banc sous les os.",
        complete: [
          "Il est remonté sur la berge ? Bien. Les vieux mâles deviennent comme ça. Il se tenait sur les os de son propre troupeau, tu sais.",
          "Bon. Tu es venu pour des pierres.",
        ],
        completeIfTamed: [
          "Il te suit ? Eh bien. Il n'a jamais suivi personne.",
          "Garde-le loin de mon feu ; il charge les étincelles. Bon. Tu es venu pour des pierres.",
        ],
      },
    },
  },
  {
    id: "stones-under-the-snow",
    giverId: "hesk",
    turnInId: "hesk",
    requires: ["the-drowned-ford"],
    level: 69,
    objectives: [{ kind: "visit", mapId: "longnight-forest", area: "Moss Heaps", count: 1 }],
    reward: { xp: 12600, money: 2700, items: {} },
    text: {
      en: {
        title: "Stones Under the Snow",
        offer: [
          "North-east of the fire, under the moss, there are heaps of stones, round and smooth, each the size of a fist or bigger. My grandmother said they were there before the first fire was lit.",
          "Go and look. Then come back and tell me which way they point.",
        ],
        accepted:
          "North-east, up the slope past the fire. The moss is thick there; dig with your fingers.",
        summary:
          "Hesk says there are heaps of smooth round stones under the moss north-east of Longhearth. Visit the Moss Heaps, then go back to Hesk.",
        reminder: "The heaps under the moss, north-east of the fire.",
        complete: [
          "West, then. The heaps run west, to the open plains where the horned herds go: Hornfield, over the ford and past the feet of the mountains.",
          "So your giants were here, when this forest was warm, before the first flower and long before the first fire. And then they went west, out of the trees.",
          "Take some of the fire with you. Not the flame: the habit. Keep something burning, when it gets dark.",
        ],
      },
      fr: {
        title: "Des pierres sous la neige",
        offer: [
          "Au nord-est du feu, sous la mousse, il y a des tas de pierres, rondes et lisses, chacune grosse comme un poing ou plus. Ma grand-mère disait qu'elles étaient là avant qu'on allume le premier feu.",
          "Va voir. Puis reviens me dire dans quel sens elles vont.",
        ],
        accepted:
          "Au nord-est, en montant après le feu. La mousse est épaisse là-haut ; creuse avec les doigts.",
        summary:
          "Hesk dit qu'il y a des tas de pierres rondes et lisses sous la mousse, au nord-est de Longhearth. Va voir les Moss Heaps, puis retourne voir Hesk.",
        reminder: "Les tas sous la mousse, au nord-est du feu.",
        complete: [
          "Vers l'ouest, donc. Les tas vont vers l'ouest, vers les plaines ouvertes où vont les troupeaux à cornes : Hornfield, après le gué et au pied des montagnes.",
          "Alors tes géants sont passés ici, quand cette forêt était chaude, avant la première fleur et bien avant le premier feu. Puis ils sont partis vers l'ouest, hors des arbres.",
          "Emporte un peu du feu avec toi. Pas la flamme : l'habitude. Garde quelque chose allumé, quand il fait noir.",
        ],
      },
    },
  },
  {
    id: "out-of-the-trees",
    giverId: "hesk",
    turnInId: "brisa",
    requires: ["stones-under-the-snow"],
    level: 70,
    objectives: [],
    reward: { xp: 13000, money: 2800, items: {} },
    text: {
      en: {
        title: "Out of the Trees",
        offer: [
          "West of the ford the pines thin out, and then there's nothing but grass to the mountains: Hornfield. The folk there live behind a palisade on a rise, watching the herds. Brisa leads them.",
          "She'll want to know why a stranger is following stones across her plain. Tell her Hesk sent you. She owes me a winter.",
        ],
        accepted:
          "Over the ford and west, out of the trees. You'll see the palisade on its rise from a long way off.",
        summary:
          "The giants' heaps lead west out of the forest to Hornfield. Go to Brisa, at Hornwatch, on the rise above the plain.",
        reminder: "West over the ford, to Hornwatch on its rise. Brisa leads them.",
        complete: [
          "Hesk sent you? Then Hesk wants something. No, sit: if she sent you, you're welcome at the fire.",
          "Heaps of stones, going west and then south? I know them. There are three at the south end of the plain. Nobody touches them.",
          "But you'll need to learn the plain before you go poking at its stones. Out here, everything is horns, and something is always watching the horns.",
        ],
      },
      fr: {
        title: "Hors des arbres",
        offer: [
          "À l'ouest du gué, les pins s'éclaircissent, puis il n'y a plus que de l'herbe jusqu'aux montagnes : Hornfield. Les gens de là-bas vivent derrière une palissade, sur une butte, à surveiller les troupeaux. C'est Brisa qui les mène.",
          "Elle voudra savoir pourquoi un étranger suit des pierres à travers sa plaine. Dis-lui que c'est Hesk qui t'envoie. Elle me doit un hiver.",
        ],
        accepted:
          "Passe le gué et va vers l'ouest, hors des arbres. Tu verras la palissade sur sa butte de très loin.",
        summary:
          "Les tas de pierres des géants mènent vers l'ouest, hors de la forêt, jusqu'à Hornfield. Va trouver Brisa, à Hornwatch, sur la butte au-dessus de la plaine.",
        reminder:
          "À l'ouest après le gué, jusqu'à Hornwatch sur sa butte. C'est Brisa qui les mène.",
        complete: [
          "C'est Hesk qui t'envoie ? Alors Hesk veut quelque chose. Non, assieds-toi : si c'est elle qui t'envoie, tu es le bienvenu au feu.",
          "Des tas de pierres, qui vont vers l'ouest puis vers le sud ? Je les connais. Il y en a trois au bout sud de la plaine. Personne n'y touche.",
          "Mais il faudra apprendre la plaine avant d'aller fouiller ses pierres. Ici, tout n'est que cornes, et il y a toujours quelque chose qui surveille les cornes.",
        ],
      },
    },
  },
  {
    id: "bitten-horns",
    giverId: "brisa",
    turnInId: "brisa",
    requires: ["out-of-the-trees"],
    level: 70,
    objectives: [{ kind: "show", speciesId: "triceratops", count: 1 }],
    reward: { xp: 13400, money: 2900, items: { "emberroot-tonic": 3 } },
    text: {
      en: {
        title: "Bitten Horns",
        offer: [
          "See the skull out on the plain, east of the path? A three-horn's. Look at its brow horn: there's a bite in it, teeth marks you could lay your fingers in. And the bone has grown back over them.",
          "It was bitten, and it lived, and it went on living long enough to heal. I want to see what kind of beast takes a bite like that and walks away. Tame a three-horn and bring it to me.",
        ],
        accepted:
          "The three-horns graze the middle of the plain. Mind the frills: they swing them.",
        summary:
          "Brisa found a Triceratops skull with a bite in its horn that healed over. Tame a Triceratops on the Horn Plain and show it to Brisa at Hornwatch.",
        reminder: "A three-horn from the plain. Bring it to the fire.",
        complete: [
          "Look at the size of that frill, and the brow horns, longer than my arm. Solid bone, right through.",
          "Whatever bit the one on the plain, it bit the horn, so the three-horn must have been facing it. It turned to fight, and it won, or at least it didn't lose.",
          "There's only one thing on this plain with teeth that size. You'll meet it soon enough.",
        ],
      },
      fr: {
        title: "Cornes mordues",
        offer: [
          "Tu vois le crâne là-bas dans la plaine, à l'est du chemin ? Celui d'un trois-cornes. Regarde sa corne de front : il y a une morsure dedans, des marques de dents où tu pourrais poser les doigts. Et l'os a repoussé par-dessus.",
          "Il a été mordu, il a survécu, et il a vécu assez longtemps pour guérir. Je veux voir quel genre de bête prend une morsure pareille et s'en va. Apprivoise un trois-cornes et amène-le-moi.",
        ],
        accepted:
          "Les trois-cornes broutent au milieu de la plaine. Méfie-toi des collerettes : ils les balancent.",
        summary:
          "Brisa a trouvé un crâne de Triceratops avec une morsure dans la corne, refermée par l'os. Apprivoise un Triceratops sur la Horn Plain et montre-le à Brisa, à Hornwatch.",
        reminder: "Un trois-cornes de la plaine. Amène-le au feu.",
        complete: [
          "Regarde-moi la taille de cette collerette, et les cornes de front, plus longues que mon bras. De l'os plein, d'un bout à l'autre.",
          "Ce qui a mordu celui de la plaine a mordu la corne, alors le trois-cornes lui faisait face. Il s'est retourné pour se battre, et il a gagné, ou du moins il n'a pas perdu.",
          "Il n'y a qu'une seule chose dans cette plaine avec des dents de cette taille. Tu la rencontreras bien assez tôt.",
        ],
      },
    },
  },
  {
    id: "domes-at-the-gate",
    giverId: "oddo",
    turnInId: "oddo",
    requires: ["bitten-horns"],
    level: 71,
    objectives: [{ kind: "defeat", speciesId: "pachycephalosaurus", mapId: "hornfield", count: 3 }],
    reward: { xp: 13800, money: 3000, items: { "forkfern-wrap": 2 } },
    text: {
      en: {
        title: "Domes at the Gate",
        offer: [
          "Every spring the dome-heads come down off the rocks and start butting things. Each other, mostly. This year, my gate.",
          "Their heads are solid bone on top, thick as a hearthstone, and they don't seem to feel it. Three of them have been at the posts since dawn. Chase them back up to the rocks for me.",
        ],
        accepted:
          "They come from the rocks north-east of the village. Don't stand in front of one.",
        summary:
          "Pachycephalosaurus have been butting Hornwatch's gate. Beat 3 Pachycephalosaurus in Hornfield, then go back to Oddo at the south gate.",
        reminder: "Three dome-heads, back up to the rocks north-east.",
        complete: [
          "That's the gate saved for another year. The posts are dented, look. Dented!",
          "Tor found a dome once with a dent in it, healed over, just like Brisa's bitten horn. So they do hit each other, and hard. I'd always wondered whether they were just showing off.",
        ],
      },
      fr: {
        title: "Des dômes à la porte",
        offer: [
          "Chaque printemps, les têtes-dures descendent des rochers et se mettent à cogner sur tout. Entre eux, surtout. Cette année, sur ma porte.",
          "Le dessus de leur tête est en os plein, épais comme une pierre de foyer, et ils n'ont pas l'air de le sentir. Trois d'entre eux s'en prennent aux poteaux depuis l'aube. Renvoie-les sur leurs rochers.",
        ],
        accepted:
          "Ils viennent des rochers au nord-est du village. Ne te mets pas devant l'un d'eux.",
        summary:
          "Des Pachycephalosaurus défoncent la porte de Hornwatch. Bats 3 Pachycephalosaurus à Hornfield, puis retourne voir Oddo à la porte sud.",
        reminder: "Trois têtes-dures, renvoyés sur les rochers au nord-est.",
        complete: [
          "La porte est sauvée pour un an de plus. Les poteaux sont cabossés, regarde. Cabossés !",
          "Tor a trouvé un jour un dôme avec un creux dedans, refermé, comme la corne mordue de Brisa. Donc ils se cognent bien, et fort. Je m'étais toujours demandé s'ils ne faisaient que se montrer.",
        ],
      },
    },
  },
  {
    id: "the-tyrant",
    giverId: "brisa",
    turnInId: "brisa",
    requires: ["domes-at-the-gate"],
    level: 72,
    objectives: [{ kind: "setBattle", setBattleId: "hornwater-tyrannosaurus", count: 1 }],
    reward: { xp: 14600, money: 3200, items: { "black-glass-lure": 3 } },
    text: {
      en: {
        title: "The Tyrant",
        offer: [
          "The one that bit that horn is still on the plain. Old, now, and slower, so it doesn't chase. It lies in the mud by the lake and waits for the herd to come and drink.",
          "It can smell a calf from the far side of the plain, and its bite goes through bone like ours goes through bread. The herd won't drink, and they're starting to thin.",
          "You came across the sea. Go down to the water and face it.",
        ],
        accepted:
          "West of the plain, down to the lake. It lies on the east shore, in the mud. You'll know.",
        summary:
          "An old Tyrannosaurus lies by the lake and the horned herd is afraid to drink. Face it on the east shore of Hornwater, then go back to Brisa.",
        reminder: "The tyrant, in the mud on the east shore of the lake.",
        complete: [
          "It's gone off into the hills? Then the herd will drink tonight. Wren's already counting them down to the water.",
          "You know what struck me, all those years watching it? Those little arms. A head that could bite a three-horn's horn, and arms it couldn't scratch its own chin with.",
          "Now. The stones. Go and look at the three at the south end of the plain.",
        ],
        completeIfTamed: [
          "It's walking behind you. The tyrant of Hornfield, walking behind a stranger like a calf behind its mother.",
          "Keep it away from the herd, and away from Wren. Those little arms couldn't hurt a fly. The rest of it could.",
          "Now. The stones. Go and look at the three at the south end of the plain.",
        ],
      },
      fr: {
        title: "Le tyran",
        offer: [
          "Celui qui a mordu cette corne est toujours dans la plaine. Vieux, maintenant, et plus lent, alors il ne poursuit plus. Il se couche dans la boue près du lac et attend que le troupeau vienne boire.",
          "Il sent un petit depuis l'autre bout de la plaine, et sa morsure traverse l'os comme la nôtre traverse le pain. Le troupeau n'ose plus boire, et il commence à maigrir.",
          "Tu as traversé la mer. Descends au bord de l'eau et affronte-le.",
        ],
        accepted:
          "À l'ouest de la plaine, jusqu'au lac. Il est couché sur la rive est, dans la boue. Tu le reconnaîtras.",
        summary:
          "Un vieux Tyrannosaurus est couché au bord du lac, et le troupeau à cornes n'ose plus boire. Affronte-le sur la rive est de Hornwater, puis retourne voir Brisa.",
        reminder: "Le tyran, dans la boue de la rive est du lac.",
        complete: [
          "Il est parti dans les collines ? Alors le troupeau boira ce soir. Wren est déjà en train de les compter jusqu'à l'eau.",
          "Tu sais ce qui m'a frappée, toutes ces années à le regarder ? Ces petits bras. Une tête capable de mordre la corne d'un trois-cornes, et des bras qui ne lui grattent même pas le menton.",
          "Bon. Les pierres. Va voir les trois au bout sud de la plaine.",
        ],
        completeIfTamed: [
          "Il marche derrière toi. Le tyran de Hornfield, qui suit un étranger comme un petit suit sa mère.",
          "Garde-le loin du troupeau, et loin de Wren. Ces petits bras ne feraient pas de mal à une mouche. Le reste, si.",
          "Bon. Les pierres. Va voir les trois au bout sud de la plaine.",
        ],
      },
    },
  },
  {
    id: "the-stones-go-south",
    giverId: "brisa",
    turnInId: "brisa",
    requires: ["the-tyrant"],
    level: 72,
    objectives: [{ kind: "visit", mapId: "hornfield", area: "South Heaps", count: 1 }],
    reward: { xp: 14800, money: 3200, items: {} },
    text: {
      en: {
        title: "The Stones Go South",
        offer: [
          "Three heaps at the south end of the plain, where the path goes down toward the red country. Go and look at them, and tell me what you see.",
        ],
        accepted:
          "Down the path south of the village. The heaps are by the path, just before it leaves the grass.",
        summary:
          "Brisa sends you to the three stone heaps at the south end of Hornfield. Visit the South Heaps, then go back to Brisa.",
        reminder: "The three heaps at the south end of the plain.",
        complete: [
          "South. Of course they go south. Everything that walks out of this plain goes south in the end, into the red sands. The wind comes back from there smelling of fire.",
          "The dune-folk at Duneholm dig in the sand for old eggs, they say, and read them like Onni reads her cords. If your giants laid eggs on the way, the egg-readers will know.",
          "Mind the sun down there. And mind the sand: it moves when you're not looking.",
        ],
      },
      fr: {
        title: "Les pierres vont vers le sud",
        offer: [
          "Trois tas au bout sud de la plaine, là où le chemin descend vers le pays rouge. Va les voir, et dis-moi ce que tu vois.",
        ],
        accepted:
          "Descends le chemin au sud du village. Les tas sont au bord du chemin, juste avant qu'il quitte l'herbe.",
        summary:
          "Brisa t'envoie voir les trois tas de pierres au bout sud de Hornfield. Va voir les South Heaps, puis retourne voir Brisa.",
        reminder: "Les trois tas au bout sud de la plaine.",
        complete: [
          "Vers le sud. Bien sûr qu'ils vont vers le sud. Tout ce qui sort de cette plaine finit par aller au sud, dans les sables rouges. Le vent qui en revient sent le feu.",
          "Les gens des dunes, à Duneholm, creusent le sable pour trouver de vieux œufs, à ce qu'on dit, et les lisent comme Onni lit ses cordelettes. Si tes géants ont pondu en chemin, les liseurs d'œufs le sauront.",
          "Méfie-toi du soleil, là-bas. Et du sable : il bouge quand on ne regarde pas.",
        ],
      },
    },
  },
  {
    id: "into-the-red-sands",
    giverId: "brisa",
    turnInId: "yara",
    requires: ["the-stones-go-south"],
    level: 72,
    objectives: [],
    reward: { xp: 15200, money: 3300, items: {} },
    text: {
      en: {
        title: "Into the Red Sands",
        offer: [
          "South of the heaps the grass gives out and the sand begins: red dunes under red cliffs, all the way to the river country. The dune-folk live at Duneholm, behind a fence of driftwood and bone.",
          "Yara reads eggs there. If your giants laid any on the way, she'll have dug them up, read them and put them back. Tell her Brisa sends her a horn.",
        ],
        accepted: "South down the path, out of the grass. Carry water. Then carry more.",
        summary:
          "Brisa says the giants' road goes south into the red sands. Go to Yara the egg-reader at Duneholm, in the Flaming Cliffs.",
        reminder: "South into the red sands, to Duneholm. Yara reads eggs.",
        complete: [
          "A horn from Brisa? She still owes me two. Sit down out of the sun before you fall down.",
          "Giants, walking south from the grass? Yes. They came this way. The eggs say so, and the eggs don't lie, whatever the people who dig them up say about each other.",
          "But you'll read them better when you've learned to read the small ones first. Start with the egg thief.",
        ],
      },
      fr: {
        title: "Dans les sables rouges",
        offer: [
          "Au sud des tas, l'herbe s'arrête et le sable commence : des dunes rouges sous des falaises rouges, jusqu'au pays du fleuve. Les gens des dunes vivent à Duneholm, derrière une barrière de bois flotté et d'os.",
          "Yara y lit les œufs. Si tes géants en ont pondu en chemin, elle les aura déterrés, lus, puis remis en place. Dis-lui que Brisa lui envoie une corne.",
        ],
        accepted:
          "Au sud par le chemin, hors de l'herbe. Emporte de l'eau. Puis emportes-en encore.",
        summary:
          "Brisa dit que la route des géants part vers le sud, dans les sables rouges. Va trouver Yara la liseuse d'œufs à Duneholm, dans les Flaming Cliffs.",
        reminder: "Au sud dans les sables rouges, jusqu'à Duneholm. Yara lit les œufs.",
        complete: [
          "Une corne de Brisa ? Elle m'en doit encore deux. Assieds-toi à l'ombre avant de tomber.",
          "Des géants, venus de l'herbe vers le sud ? Oui. Ils sont passés par ici. Les œufs le disent, et les œufs ne mentent pas, quoi que disent les uns des autres ceux qui les déterrent.",
          "Mais tu liras mieux les gros quand tu auras appris à lire les petits. Commence par le voleur d'œufs.",
        ],
      },
    },
  },
  {
    id: "the-scythe-claws",
    giverId: "nuri",
    turnInId: "nuri",
    requires: ["into-the-red-sands"],
    level: 72,
    objectives: [{ kind: "setBattle", setBattleId: "oasis-therizinosaurus", count: 1 }],
    reward: { xp: 16800, money: 3700, items: { "forkfern-wrap": 3 } },
    text: {
      en: {
        title: "The Scythe Claws",
        offer: [
          "There's only one oasis this side of the river, south-east of the village, and something has moved into it. Something tall, with a belly like a water jar, and claws...",
          "Zeki's grandfather dug up three claws once, each as long as his arm. He said they came from a giant turtle that swam in the old sea and cut weed with them. Well, the claws are at the oasis now, and there's no turtle on the end of them.",
          "It hisses at anyone who comes down for water. We need that water. Go and see it off.",
        ],
        accepted: "South-east, down to the oasis. It stands on the mud on the west side.",
        summary:
          "A huge Therizinosaurus has taken the only oasis near Duneholm, and Nuri can't fetch water. Face it on the mud at the Oasis, then go back to Nuri.",
        reminder: "The beast with the scythe claws, at the oasis south-east.",
        complete: [
          "It's gone? And the water's still there? Then I'm going down with every jar we have.",
          "Did you see what it was doing with those claws? Pulling down ferns to eat. Zeki's sea turtle is a feathered thing with a pot belly that eats leaves.",
          "I'll never let Zeki forget it.",
        ],
        completeIfTamed: [
          "It's following you? The beast with the scythe claws, following you like a lost calf.",
          "Did you see what it was doing with those claws? Pulling down ferns to eat. Zeki's sea turtle is a feathered thing with a pot belly that eats leaves.",
          "Keep it away from the palm thatch. I'm going down to the oasis with every jar we have.",
        ],
      },
      fr: {
        title: "Les griffes-faucilles",
        offer: [
          "Il n'y a qu'une seule oasis de ce côté du fleuve, au sud-est du village, et quelque chose s'y est installé. Quelque chose de grand, avec un ventre comme une jarre, et des griffes...",
          "Le grand-père de Zeki a déterré trois griffes, un jour, chacune aussi longue que son bras. Il a dit qu'elles venaient d'une tortue géante qui nageait dans l'ancienne mer et coupait les algues avec. Eh bien, les griffes sont à l'oasis maintenant, et il n'y a pas de tortue au bout.",
          "Il siffle sur tous ceux qui descendent chercher de l'eau. On a besoin de cette eau. Va le chasser.",
        ],
        accepted: "Au sud-est, jusqu'à l'oasis. Il se tient sur la boue, du côté ouest.",
        summary:
          "Un énorme Therizinosaurus a pris la seule oasis près de Duneholm, et Nuri ne peut plus aller chercher d'eau. Affronte-le sur la boue de l'oasis (The Oasis), puis retourne voir Nuri.",
        reminder: "La bête aux griffes-faucilles, à l'oasis du sud-est.",
        complete: [
          "Il est parti ? Et l'eau est toujours là ? Alors je descends avec toutes les jarres qu'on a.",
          "Tu as vu ce qu'il faisait de ces griffes ? Il tirait les fougères à lui pour les manger. La tortue de mer de Zeki est une bête à plumes et à gros ventre qui mange des feuilles.",
          "Je ne laisserai jamais Zeki l'oublier.",
        ],
        completeIfTamed: [
          "Il te suit ? La bête aux griffes-faucilles, qui te suit comme un petit perdu.",
          "Tu as vu ce qu'il faisait de ces griffes ? Il tirait les fougères à lui pour les manger. La tortue de mer de Zeki est une bête à plumes et à gros ventre qui mange des feuilles.",
          "Garde-le loin du chaume. Je descends à l'oasis avec toutes les jarres qu'on a.",
        ],
      },
    },
  },
  {
    id: "the-egg-thief",
    giverId: "yara",
    turnInId: "yara",
    requires: ["the-scythe-claws"],
    level: 73,
    objectives: [{ kind: "show", speciesId: "oviraptor", count: 1 }],
    reward: { xp: 15600, money: 3400, items: { "emberroot-tonic": 3 } },
    text: {
      en: {
        title: "The Egg Thief",
        offer: [
          "In the dunes west of here there's a beast we call the egg thief. Toothless beak, crest on its head, feathered arms. Every time a digger finds a clutch of eggs, there's one of them lying beside it.",
          "So for as long as anyone remembers, we've said it steals eggs. Then my mother dug up one lying right on top of a clutch, arms spread over the ring, like a hen.",
          "Tame one and bring it here. I want to see what it does with an egg.",
        ],
        accepted:
          "West, in the dune scrub where the nests are. Don't take their eggs: that's how they got their name.",
        summary:
          "The dune-folk call the Oviraptor an egg thief, but Yara's mother dug one up sitting on a clutch. Tame an Oviraptor in the Egg Dunes and show it to Yara at Duneholm.",
        reminder: "An egg thief from the dunes west. Bring it to the fire.",
        complete: [
          "Watch. I'll put this egg down... there. It walks round it. It noses it into the shade. It sits.",
          "It isn't stealing anything. It's brooding. Every one of those beasts we found by a clutch was guarding its own eggs when the dune fell on it.",
          "So we've had the name wrong for longer than anyone can count. Names stick. Eggs don't care what you call them.",
        ],
      },
      fr: {
        title: "Le voleur d'œufs",
        offer: [
          "Dans les dunes à l'ouest d'ici, il y a une bête qu'on appelle le voleur d'œufs. Bec sans dents, crête sur la tête, bras couverts de plumes. Chaque fois qu'un creuseur trouve une couvée, il y en a un couché à côté.",
          "Alors, de mémoire d'homme, on dit qu'il vole les œufs. Puis ma mère en a déterré un couché juste sur une couvée, les bras étendus sur le cercle, comme une poule.",
          "Apprivoises-en un et amène-le ici. Je veux voir ce qu'il fait d'un œuf.",
        ],
        accepted:
          "À l'ouest, dans les broussailles des dunes où sont les nids. Ne leur prends pas leurs œufs : c'est comme ça qu'ils ont eu leur nom.",
        summary:
          "Les gens des dunes appellent l'Oviraptor voleur d'œufs, mais la mère de Yara en a déterré un assis sur une couvée. Apprivoise un Oviraptor dans les Egg Dunes et montre-le à Yara, à Duneholm.",
        reminder: "Un voleur d'œufs des dunes de l'ouest. Amène-le au feu.",
        complete: [
          "Regarde. Je pose cet œuf... là. Il en fait le tour. Il le pousse du bec à l'ombre. Il s'assoit dessus.",
          "Il ne vole rien du tout. Il couve. Chacune de ces bêtes qu'on a trouvées près d'une couvée gardait ses propres œufs quand la dune lui est tombée dessus.",
          "Alors on se trompe de nom depuis plus longtemps qu'on ne sait compter. Les noms restent. Les œufs se moquent de comment on les appelle.",
        ],
      },
    },
  },
  {
    id: "locked-in-stone",
    giverId: "zeki",
    turnInId: "zeki",
    requires: ["the-egg-thief"],
    level: 74,
    objectives: [{ kind: "catch", speciesId: "velociraptor", mapId: "flaming-cliffs", count: 1 }],
    reward: { xp: 16000, money: 3500, items: { "black-glass-lure": 2 } },
    text: {
      en: {
        title: "Locked in Stone",
        offer: [
          "Come and look at what I found under the cliff. Two beasts in the sandstone, still fighting. A frilled grazer and a little hunter.",
          "The hunter's foot claw is stuck in the grazer's throat. The grazer's beak has the hunter's arm. Neither let go, and then the dune came down on both of them.",
          "I know the grazer: they're all over the scrub. The hunter, I've only seen running away. Tame one, so I can see what it's like when it isn't dead or leaving.",
        ],
        accepted:
          "They hunt along the cliff foot, west of the village. Quick, and they come in pairs.",
        summary:
          "Zeki found a Velociraptor and a Protoceratops locked in a fight in the sandstone, buried by a falling dune. Tame a Velociraptor in the Red Cliffs and bring it to Zeki at the dig.",
        reminder: "One of the little hunters, from the cliff foot.",
        complete: [
          "Is that it? It's no bigger than a dog. And look at its arms: feathers, all along, like a bird's wing, though it couldn't fly to save its life.",
          "And there's the claw, held up off the ground, sharp as a knife. That's what's stuck in the grazer's throat.",
          "Brave little thing, to take on something four times its weight. Brave, or hungry. Out here it's the same thing.",
        ],
      },
      fr: {
        title: "Pris dans la pierre",
        offer: [
          "Viens voir ce que j'ai trouvé sous la falaise. Deux bêtes dans le grès, encore en train de se battre. Un brouteur à collerette et un petit chasseur.",
          "La griffe du pied du chasseur est plantée dans la gorge du brouteur. Le bec du brouteur tient le bras du chasseur. Aucun n'a lâché, et puis la dune leur est tombée dessus à tous les deux.",
          "Le brouteur, je le connais : il y en a partout dans les broussailles. Le chasseur, je ne l'ai jamais vu que de dos, en train de filer. Apprivoises-en un, que je voie à quoi il ressemble quand il n'est ni mort ni en fuite.",
        ],
        accepted:
          "Ils chassent au pied des falaises, à l'ouest du village. Rapides, et ils vont par deux.",
        summary:
          "Zeki a trouvé un Velociraptor et un Protoceratops pris dans un combat au cœur du grès, ensevelis par une dune effondrée. Apprivoise un Velociraptor dans les Red Cliffs et rapporte-le à Zeki, au chantier de fouille.",
        reminder: "Un des petits chasseurs, du pied des falaises.",
        complete: [
          "C'est ça ? Il n'est pas plus gros qu'un chien. Et regarde ses bras : des plumes, tout du long, comme une aile d'oiseau, alors qu'il serait bien incapable de voler.",
          "Et voilà la griffe, tenue levée au-dessus du sol, aiguisée comme un couteau. C'est elle qui est plantée dans la gorge du brouteur.",
          "Courageuse, la petite bête, de s'attaquer à quelque chose qui pèse quatre fois son poids. Courageuse, ou affamée. Par ici, c'est la même chose.",
        ],
      },
    },
  },
  {
    id: "eggs-like-boulders",
    giverId: "yara",
    turnInId: "yara",
    requires: ["locked-in-stone"],
    level: 75,
    objectives: [{ kind: "visit", mapId: "flaming-cliffs", area: "Giants' Nest", count: 1 }],
    reward: { xp: 17000, money: 3700, items: {} },
    text: {
      en: {
        title: "Eggs Like Boulders",
        offer: [
          "Now you can read an egg, go and read the big ones. South-west of the village, where the dunes flatten out, there are eggs as round as a ball and as big as your head.",
          "Nothing that lives in these sands lays eggs like that. Not the egg thief, not the frill-faces, not even the clawed one at the oasis. Go and look, and tell me whose they are.",
        ],
        accepted: "South through the gate, then west. You can't miss them. Nobody can.",
        summary:
          "Yara says there are round eggs as big as a head south-west of Duneholm, laid by nothing that lives in the sands. Visit the Giants' Nest, then go back to Yara.",
        reminder: "The great round eggs, south-west of the village.",
        complete: [
          "Round, thick-shelled, rough as sandstone, laid in a scrape and left. No parent sitting on them. And a heap of stones beside them, pointing east.",
          "They're your giants' eggs. The long-necks came south from the grass, laid them here in the warm sand, and walked on east, to the river.",
          "East is Greatriver. More hunters than grazers there, and only one way across: Reedraft's ferry. Tell the ferryman Yara says the eggs are still there.",
        ],
      },
      fr: {
        title: "Des œufs comme des rochers",
        offer: [
          "Maintenant que tu sais lire un œuf, va lire les gros. Au sud-ouest du village, là où les dunes s'aplatissent, il y a des œufs ronds comme une balle et gros comme ta tête.",
          "Rien de ce qui vit dans ces sables ne pond d'œufs pareils. Ni le voleur d'œufs, ni les faces-à-collerette, ni même le griffu de l'oasis. Va voir, et dis-moi à qui ils sont.",
        ],
        accepted:
          "Au sud par la porte, puis à l'ouest. Tu ne peux pas les manquer. Personne ne peut.",
        summary:
          "Yara dit qu'il y a des œufs ronds gros comme une tête au sud-ouest de Duneholm, pondus par rien de ce qui vit dans les sables. Va voir le Giants' Nest, puis retourne voir Yara.",
        reminder: "Les grands œufs ronds, au sud-ouest du village.",
        complete: [
          "Ronds, à coquille épaisse, rugueux comme du grès, pondus dans un creux et laissés là. Aucun parent dessus. Et un tas de pierres à côté, qui pointe vers l'est.",
          "Ce sont les œufs de tes géants. Les longs-cous sont descendus de l'herbe vers le sud, les ont pondus ici dans le sable chaud, et ont continué vers l'est, jusqu'au fleuve.",
          "À l'est, c'est Greatriver. Plus de chasseurs que de brouteurs là-bas, et une seule façon de traverser : le bac de Reedraft. Dis au passeur que Yara dit que les œufs sont toujours là.",
        ],
      },
    },
  },
  {
    id: "the-ferry-at-reedraft",
    giverId: "yara",
    turnInId: "oren",
    requires: ["eggs-like-boulders"],
    level: 76,
    objectives: [],
    reward: { xp: 17400, money: 3800, items: {} },
    text: {
      en: {
        title: "The Ferry at Reedraft",
        offer: [
          "East of the dunes the sand turns to mud and the mud turns to reeds, and then there's the great river, too deep to wade and too wide to swim. Reedraft's people have tied their rafts into a bridge across it.",
          "Oren keeps the bridge. Nobody crosses without him. Tell him Yara says the eggs are still there. He'll know what it means.",
        ],
        accepted:
          "East along the road from the gate, out of the sand. Mind the crocodiles at the ford.",
        summary:
          "The giants' road goes east to the great river, and only Reedraft's raft bridge crosses it. Go to Oren the ferryman at Reedraft, in Greatriver.",
        reminder: "East to the great river and Reedraft. Oren keeps the raft bridge.",
        complete: [
          "The eggs are still there? Then the giants came back this way, and crossed. My grandfather's grandfather saw them do it, walking through the river with the water up to their chests.",
          "I can take you across. Not today, though. Something's lying on the landing, and while it lies there I don't put a foot on the rafts.",
          "And you'll want to know this river first. It's got more hunters than it should have.",
        ],
      },
      fr: {
        title: "Le bac de Reedraft",
        offer: [
          "À l'est des dunes, le sable devient boue, la boue devient roseaux, et puis il y a le grand fleuve, trop profond pour le passer à gué et trop large pour le traverser à la nage. Les gens de Reedraft ont attaché leurs radeaux en pont d'une rive à l'autre.",
          "C'est Oren qui garde le pont. Personne ne traverse sans lui. Dis-lui que Yara dit que les œufs sont toujours là. Il comprendra.",
        ],
        accepted:
          "À l'est par la route depuis la porte, hors du sable. Attention aux crocodiles au gué.",
        summary:
          "La route des géants part vers l'est jusqu'au grand fleuve, et seul le pont de radeaux de Reedraft le traverse. Va trouver Oren le passeur à Reedraft, dans Greatriver.",
        reminder: "À l'est jusqu'au grand fleuve et Reedraft. Oren garde le pont de radeaux.",
        complete: [
          "Les œufs sont toujours là ? Alors les géants sont revenus par ici, et ont traversé. Le grand-père de mon grand-père les a vus faire, marcher dans le fleuve avec l'eau jusqu'à la poitrine.",
          "Je peux te faire traverser. Pas aujourd'hui, par contre. Il y a quelque chose couché sur l'embarcadère, et tant qu'il y est, je ne mets pas un pied sur les radeaux.",
          "Et tu voudras d'abord connaître ce fleuve. Il a plus de chasseurs qu'il ne devrait.",
        ],
      },
    },
  },
  {
    id: "river-of-hunters",
    giverId: "mira",
    turnInId: "mira",
    requires: ["the-ferry-at-reedraft"],
    level: 77,
    objectives: [
      { kind: "defeat", speciesId: "carcharodontosaurus", mapId: "greatriver", count: 3 },
    ],
    reward: { xp: 17800, money: 3900, items: { "emberroot-tonic": 3 } },
    text: {
      en: {
        title: "River of Hunters",
        offer: [
          "Count the hunters on this river. The great crocodile on the landing. The sail-backs in the shallows. And in the wood to the east, the shark-tooths: as big as the tyrant in Hornfield, with teeth edged like a shark's.",
          "That's three kinds of giant hunter on one river, and hardly anything for them to eat. It shouldn't work. But they don't fight each other, so they must be eating different things.",
          "The shark-tooths have started coming out of the wood after my reed-cutters. Drive three of them back, and while you're at it, watch what they're hunting.",
        ],
        accepted:
          "The wood east of the village, past the ferns. They hunt in the open, so you'll see them coming.",
        summary:
          "Three kinds of giant hunter share Greatriver, and the Carcharodontosaurus have been stalking Mira's reed-cutters. Beat 3 Carcharodontosaurus in Greatriver, then go back to Mira at Reedraft.",
        reminder: "Three shark-tooths, back into the wood east of the village.",
        complete: [
          "Three of them? That'll keep them in the trees for a while.",
          "And you saw it too: they don't go near the water. They hunt on land, the long-necks and the grazers. The sail-backs take the fish, and the crocodile takes whatever comes down to drink.",
          "Three hunters, three larders. That's how one river feeds them all. Just about.",
        ],
      },
      fr: {
        title: "Le fleuve des chasseurs",
        offer: [
          "Compte les chasseurs sur ce fleuve. Le grand crocodile de l'embarcadère. Les dos-à-voile dans les hauts-fonds. Et dans le bois à l'est, les dents-de-requin : aussi gros que le tyran de Hornfield, avec des dents dentelées comme celles d'un requin.",
          "Ça fait trois sortes de chasseurs géants sur un seul fleuve, et presque rien à manger pour eux. Ça ne devrait pas marcher. Mais ils ne se battent pas entre eux, alors ils doivent manger des choses différentes.",
          "Les dents-de-requin ont commencé à sortir du bois pour traquer mes coupeurs de roseaux. Repousses-en trois, et tant que tu y es, regarde ce qu'ils chassent.",
        ],
        accepted:
          "Le bois à l'est du village, après les fougères. Ils chassent à découvert, tu les verras venir.",
        summary:
          "Trois sortes de chasseurs géants se partagent Greatriver, et les Carcharodontosaurus traquent les coupeurs de roseaux de Mira. Bats 3 Carcharodontosaurus à Greatriver, puis retourne voir Mira à Reedraft.",
        reminder: "Trois dents-de-requin, renvoyés dans le bois à l'est du village.",
        complete: [
          "Trois ? Ça les gardera sous les arbres un moment.",
          "Et tu l'as vu aussi : ils ne s'approchent pas de l'eau. Ils chassent sur la terre, les longs-cous et les brouteurs. Les dos-à-voile prennent les poissons, et le crocodile prend tout ce qui descend boire.",
          "Trois chasseurs, trois garde-manger. C'est comme ça qu'un seul fleuve les nourrit tous. À peu près.",
        ],
      },
    },
  },
  {
    id: "the-sail-in-the-water",
    giverId: "sula",
    turnInId: "sula",
    requires: ["river-of-hunters"],
    level: 77,
    objectives: [{ kind: "catch", speciesId: "spinosaurus", mapId: "greatriver", count: 1 }],
    reward: { xp: 18200, money: 4000, items: { "black-glass-lure": 2 } },
    text: {
      en: {
        title: "The Sail in the Water",
        offer: [
          "The sail-backs fish off the east bank, where the water's shallow. Long snouts like a crocodile's, teeth like fish spears, and a sail on the back as tall as me.",
          "My mother said they walk on the bottom like herons. I've seen one swim, though, really swim, out in the deep, with only the sail showing. Catch one for me and we'll settle it.",
        ],
        accepted: "In the shallows east of the rafts. Look for a sail moving through the reeds.",
        summary:
          "Sula wants to know whether a Spinosaurus wades like a heron or swims. Tame a Spinosaurus in the Sail Shallows and bring it to Sula at Reedraft.",
        reminder: "A sail-back, from the shallows east of the rafts.",
        complete: [
          "Look at its tail: tall and flat, like a paddle, like a newt's. Nothing that only wades has a tail like that.",
          "And its bones are heavy. Feel its leg: solid all the way through, like a stone, so it can sink instead of bobbing. Its nostrils are halfway up its snout, so it can breathe with its head under.",
          "It swims. My mother was half right: it wades in the shallows and swims in the deep. I'll tell her she was half right. She'll like that better than wrong.",
        ],
      },
      fr: {
        title: "La voile sur l'eau",
        offer: [
          "Les dos-à-voile pêchent au large de la rive est, là où l'eau est peu profonde. Un long museau comme celui d'un crocodile, des dents comme des harpons, et une voile sur le dos aussi haute que moi.",
          "Ma mère disait qu'ils marchent au fond comme des hérons. Mais moi j'en ai vu un nager, vraiment nager, au large dans le profond, avec seulement la voile qui dépassait. Attrapes-en un pour moi et on tranchera.",
        ],
        accepted:
          "Dans les hauts-fonds à l'est des radeaux. Cherche une voile qui avance dans les roseaux.",
        summary:
          "Sula veut savoir si le Spinosaurus marche comme un héron ou s'il nage. Apprivoise un Spinosaurus dans les Sail Shallows et rapporte-le à Sula, à Reedraft.",
        reminder: "Un dos-à-voile, des hauts-fonds à l'est des radeaux.",
        complete: [
          "Regarde sa queue : haute et plate, comme une pagaie, comme celle d'un triton. Rien de ce qui ne fait que patauger n'a une queue pareille.",
          "Et ses os sont lourds. Tâte sa patte : pleine d'un bout à l'autre, comme une pierre, pour qu'il coule au lieu de flotter. Et ses narines sont à mi-hauteur du museau, pour qu'il respire la tête sous l'eau.",
          "Il nage. Ma mère avait à moitié raison : il patauge dans les hauts-fonds et nage dans le profond. Je lui dirai qu'elle avait à moitié raison. Elle préférera ça à tort.",
        ],
      },
    },
  },
  {
    id: "the-crossing",
    giverId: "oren",
    turnInId: "oren",
    requires: ["the-sail-in-the-water"],
    level: 78,
    objectives: [{ kind: "setBattle", setBattleId: "landing-sarcosuchus", count: 1 }],
    reward: { xp: 19000, money: 4200, items: { "forkfern-wrap": 3 } },
    text: {
      en: {
        title: "The Crossing",
        offer: [
          "Now you know the river, look at the landing. That's no log on the mud beside the rafts. It's the great crocodile, the oldest on the river, as long as three rafts.",
          "Its snout has a lump on the end like a pot, and its bite could take a long-neck's leg off. When it lies there, nobody crosses. It has been lying there for nine days.",
          "Move it, and I'll take you over myself.",
        ],
        accepted: "Beside the raft bridge, on the mud. Don't stand on the rafts while it's awake.",
        summary:
          "A huge Sarcosuchus lies beside Reedraft's raft bridge and Oren won't let anyone cross. Face it on the mud by the rafts, then go back to Oren.",
        reminder: "The great crocodile on the mud beside the raft bridge.",
        complete: [
          "It's slid off into the deep. It'll be back in a month, but a month is long enough.",
          "Come on, then. Step where I step. The rafts dip in the middle, but they hold.",
          "The far bank is the giants' country. Past it the land opens out and goes on forever, red and flat. Stonestep's people live out there, walking with the giants. They'll know where your line ends.",
        ],
        completeIfTamed: [
          "It's following you? Off the mud, onto the bank, behind you like a dog. I'll never get used to what you do.",
          "It won't fit on the rafts, so tell it to swim. Come on, then: step where I step.",
          "The far bank is the giants' country. Past it the land opens out and goes on forever, red and flat. Stonestep's people live out there, walking with the giants. They'll know where your line ends.",
        ],
      },
      fr: {
        title: "La traversée",
        offer: [
          "Maintenant que tu connais le fleuve, regarde l'embarcadère. Ce n'est pas un tronc, sur la boue à côté des radeaux. C'est le grand crocodile, le plus vieux du fleuve, aussi long que trois radeaux.",
          "Son museau a une bosse au bout, comme une jarre, et sa mâchoire pourrait arracher la patte d'un long-cou. Quand il est couché là, personne ne traverse. Ça fait neuf jours qu'il y est couché.",
          "Déloge-le, et je te ferai traverser moi-même.",
        ],
        accepted:
          "À côté du pont de radeaux, sur la boue. Ne monte pas sur les radeaux tant qu'il est réveillé.",
        summary:
          "Un énorme Sarcosuchus est couché près du pont de radeaux de Reedraft, et Oren ne laisse personne traverser. Affronte-le sur la boue près des radeaux, puis retourne voir Oren.",
        reminder: "Le grand crocodile, sur la boue près du pont de radeaux.",
        complete: [
          "Il a glissé dans le profond. Il reviendra dans un mois, mais un mois, c'est assez.",
          "Allez, viens. Mets les pieds où je mets les miens. Les radeaux s'enfoncent au milieu, mais ils tiennent.",
          "La rive d'en face, c'est le pays des géants. Au-delà, la terre s'ouvre et s'étend à l'infini, rouge et plate. Les gens de Stonestep vivent là-bas, à marcher avec les géants. Ils sauront où finit ta ligne.",
        ],
        completeIfTamed: [
          "Il te suit ? Hors de la boue, sur la berge, derrière toi comme un chien. Je ne m'habituerai jamais à ce que tu fais.",
          "Il ne tiendra pas sur les radeaux, alors dis-lui de nager. Allez, viens : mets les pieds où je mets les miens.",
          "La rive d'en face, c'est le pays des géants. Au-delà, la terre s'ouvre et s'étend à l'infini, rouge et plate. Les gens de Stonestep vivent là-bas, à marcher avec les géants. Ils sauront où finit ta ligne.",
        ],
      },
    },
  },
  {
    id: "the-giants-country",
    giverId: "oren",
    turnInId: "aska",
    requires: ["the-crossing"],
    level: 78,
    objectives: [],
    reward: { xp: 19800, money: 4400, items: {} },
    text: {
      en: {
        title: "The Giants' Country",
        offer: [
          "South from the far bank the land goes flat and red, and the giants walk there. Real ones, alive, as long as this bridge.",
          "Stonestep's people live on the first rise. Aska leads them. If anyone knows where your stone line ends, it's Aska.",
        ],
        accepted: "Off the rafts and south up the path. When the ground shakes, you're close.",
        summary:
          "Over the raft bridge lies the giants' country. Go to Aska at Stonestep, on the Titan Plains.",
        reminder: "South from the far bank, to Stonestep. Aska leads them.",
        complete: [
          "You've followed the heaps from the sea? All of them? Then you've come further than anyone from here has ever gone the other way.",
          "Yes. This is where they lead. The giants came here and stayed. They still walk here, every day, past our fence.",
          "Come up to the palisade and look. Then I'll tell you what we know.",
        ],
      },
      fr: {
        title: "Le pays des géants",
        offer: [
          "Au sud de la rive d'en face, la terre devient plate et rouge, et les géants y marchent. Des vrais, vivants, aussi longs que ce pont.",
          "Les gens de Stonestep vivent sur la première butte. C'est Aska qui les mène. Si quelqu'un sait où finit ta ligne de pierres, c'est Aska.",
        ],
        accepted:
          "Descends des radeaux et va vers le sud par le chemin. Quand le sol tremble, tu es tout près.",
        summary:
          "Au-delà du pont de radeaux s'étend le pays des géants. Va trouver Aska à Stonestep, dans les Titan Plains.",
        reminder: "Au sud de la rive d'en face, jusqu'à Stonestep. C'est Aska qui les mène.",
        complete: [
          "Tu as suivi les tas depuis la mer ? Tous ? Alors tu es venu de plus loin que quiconque d'ici n'est jamais allé dans l'autre sens.",
          "Oui. C'est ici qu'ils mènent. Les géants sont venus ici et y sont restés. Ils y marchent encore, chaque jour, devant notre palissade.",
          "Monte à la palissade et regarde. Ensuite je te dirai ce qu'on sait.",
        ],
      },
    },
  },
  {
    id: "the-giants-walk",
    giverId: "aska",
    turnInId: "aska",
    requires: ["the-giants-country"],
    level: 79,
    objectives: [{ kind: "visit", mapId: "titan-plains", area: "Giants' Walk", count: 1 }],
    reward: { xp: 20400, money: 4500, items: { "emberroot-tonic": 3 } },
    text: {
      en: {
        title: "The Giants Walk",
        offer: [
          "There. West of the village, across the flats. That line of hills that moves: that's them. The biggest beasts that ever walked, bigger than the ones on the First Wall, bigger than anything.",
          "You've walked all this way after their stones. Now walk among them. Go out on the flats where they graze, and stand where they stand.",
        ],
        accepted:
          "West, out on the open flats. You can't miss them. Don't stand where they put their feet.",
        summary:
          "The giants still walk on the Titan Plains. Go out among the Argentinosaurus on the Giants' Walk, west of Stonestep, then go back to Aska.",
        reminder: "Out on the flats west of the village, among the giants.",
        complete: [
          "You stood under one? Then you know. Its head's higher than the palisade, and its tail's still swinging after its head has gone past.",
          "Each of its back bones is as big as you are. And they never stop growing, the giants: they just grow slower.",
          "Every one of those stones you followed came out of a belly like that one. You've walked the whole road of a beast like that, from the sea to here.",
        ],
      },
      fr: {
        title: "Les géants marchent",
        offer: [
          "Là. À l'ouest du village, au-delà des plaines. Cette ligne de collines qui bouge : ce sont eux. Les plus grosses bêtes qui aient jamais marché, plus grosses que celles du First Wall, plus grosses que tout.",
          "Tu as fait tout ce chemin derrière leurs pierres. Maintenant, marche parmi eux. Va dans les plaines où ils broutent, et tiens-toi là où ils se tiennent.",
        ],
        accepted:
          "À l'ouest, dans les plaines ouvertes. Tu ne peux pas les manquer. Ne te mets pas là où ils posent les pieds.",
        summary:
          "Les géants marchent encore dans les Titan Plains. Va parmi les Argentinosaurus sur le Giants' Walk, à l'ouest de Stonestep, puis retourne voir Aska.",
        reminder: "Dans les plaines à l'ouest du village, parmi les géants.",
        complete: [
          "Tu t'es tenu sous l'un d'eux ? Alors tu sais. Sa tête est plus haute que la palissade, et sa queue se balance encore quand sa tête est déjà passée.",
          "Chaque os de son dos est aussi gros que toi. Et ils ne s'arrêtent jamais de grandir, les géants : ils grandissent juste plus lentement.",
          "Chacune de ces pierres que tu as suivies est sortie d'un ventre comme celui-là. Tu as parcouru toute la route d'une bête comme celle-là, de la mer jusqu'ici.",
        ],
      },
    },
  },
  {
    id: "nests-in-the-dust",
    giverId: "ume",
    turnInId: "ume",
    requires: ["the-giants-walk"],
    level: 79,
    objectives: [{ kind: "visit", mapId: "titan-plains", area: "Nesting Grounds", count: 1 }],
    reward: { xp: 20800, money: 4600, items: {} },
    text: {
      en: {
        title: "Nests in the Dust",
        offer: [
          "You've seen the giants' eggs in the dunes: round, thick, as big as a head. Here they lay them in their thousands, all together, in rows across the flats south of the village, the same ground every year.",
          "Come and see the nests. Tread carefully. Some have hatched, and the young ones are no bigger than a lizard.",
        ],
        accepted: "South from the gate, out to the flats. Follow the eggshell.",
        summary:
          "The giants nest together in their thousands on the flats south of Stonestep. Visit the Nesting Grounds, then go back to Ume.",
        reminder: "The nests, out on the flats south of the gate.",
        complete: [
          "Thousands of them. Every scrape a nest, every nest a dozen eggs or more, and no parent sitting on any of them. The giants lay, and walk away.",
          "Inside the ones that never hatched you can see the little ones curled up, with the skin still on them, pebbled like a lizard's.",
          "And something else has seen them too. Ask Kai.",
        ],
      },
      fr: {
        title: "Des nids dans la poussière",
        offer: [
          "Tu as vu les œufs des géants dans les dunes : ronds, épais, gros comme une tête. Ici, ils les pondent par milliers, tous ensemble, en rangées dans les plaines au sud du village, sur le même sol chaque année.",
          "Viens voir les nids. Marche doucement. Certains ont éclos, et les petits ne sont pas plus gros qu'un lézard.",
        ],
        accepted: "Au sud depuis la porte, jusqu'aux plaines. Suis les coquilles.",
        summary:
          "Les géants nichent ensemble par milliers dans les plaines au sud de Stonestep. Va voir les Nesting Grounds, puis retourne voir Ume.",
        reminder: "Les nids, dans les plaines au sud de la porte.",
        complete: [
          "Des milliers. Chaque creux est un nid, chaque nid une douzaine d'œufs ou plus, et aucun parent dessus. Les géants pondent, et s'en vont.",
          "Dans ceux qui n'ont jamais éclos, on voit les petits enroulés, avec la peau encore dessus, granuleuse comme celle d'un lézard.",
          "Et quelque chose d'autre les a vus aussi. Demande à Kai.",
        ],
      },
    },
  },
  {
    id: "short-arms-long-legs",
    giverId: "kai",
    turnInId: "kai",
    requires: ["nests-in-the-dust"],
    level: 80,
    objectives: [{ kind: "defeat", speciesId: "carnotaurus", mapId: "titan-plains", count: 3 }],
    reward: { xp: 21400, money: 4800, items: { "black-glass-lure": 3 } },
    text: {
      en: {
        title: "Short Arms, Long Legs",
        offer: [
          "The horned hunters are at the nests. Two short horns over the eyes like a bull's, and arms so small they're barely there: stubs, with fingers that don't even bend.",
          "They don't need arms. They need legs, and they've got them: they're the fastest things on the plains. They run down the hatchlings before they can reach the grass.",
          "Beat three of them back off the nests. You'll have to be quick.",
        ],
        accepted: "Out at the nests south of the gate. They hunt the edges.",
        summary:
          "Carnotaurus are running down the giants' hatchlings at the nests. Beat 3 Carnotaurus on the Titan Plains, then go back to Kai at Stonestep.",
        reminder: "Three horned hunters, chased off the nests south of the gate.",
        complete: [
          "Three? They'll stay off the nests a while.",
          "Did you see them turn? They can't, not well. All that speed goes in a straight line, from a tail thick as a tree trunk. That's how the hatchlings get away: they zigzag.",
          "Aska wants you. Something bigger came out of the river country last night.",
        ],
      },
      fr: {
        title: "Bras courts, longues jambes",
        offer: [
          "Les chasseurs à cornes sont aux nids. Deux cornes courtes au-dessus des yeux comme celles d'un taureau, et des bras si petits qu'on les voit à peine : des moignons, avec des doigts qui ne plient même pas.",
          "Ils n'ont pas besoin de bras. Ils ont besoin de jambes, et ils les ont : ce sont les plus rapides des plaines. Ils rattrapent les petits avant qu'ils atteignent l'herbe.",
          "Chasses-en trois loin des nids. Il faudra être rapide.",
        ],
        accepted: "Aux nids, au sud de la porte. Ils chassent sur les bords.",
        summary:
          "Des Carnotaurus rattrapent les petits des géants aux nids. Bats 3 Carnotaurus dans les Titan Plains, puis retourne voir Kai, à Stonestep.",
        reminder: "Trois chasseurs à cornes, chassés des nids au sud de la porte.",
        complete: [
          "Trois ? Ils resteront loin des nids un moment.",
          "Tu les as vus tourner ? Ils ne savent pas, pas bien. Toute cette vitesse va en ligne droite, depuis une queue épaisse comme un tronc. C'est comme ça que les petits leur échappent : ils zigzaguent.",
          "Aska te demande. Quelque chose de plus gros est arrivé du pays du fleuve, cette nuit.",
        ],
      },
    },
  },
  {
    id: "the-last-hunter",
    giverId: "aska",
    turnInId: "aska",
    requires: ["short-arms-long-legs"],
    level: 80,
    objectives: [{ kind: "setBattle", setBattleId: "nest-carcharodontosaurus", count: 1 }],
    reward: { xp: 22400, money: 5000, items: { "forkfern-wrap": 3 } },
    text: {
      en: {
        title: "The Last Hunter",
        offer: [
          "One of the shark-tooths from the river has followed the giants here. All the way from the wood, over the river, across the plain. It must have smelt the nests.",
          "The horned hunters take hatchlings. This one could take a grown giant, or a child from Stonestep. It's at the east end of the nests now, and it isn't leaving.",
          "You've come all this way. This is the last of it. Face it.",
        ],
        accepted:
          "The east end of the nests, south of the gate. Watch the hatchlings: where they freeze, it's close.",
        summary:
          "A Carcharodontosaurus has followed the giants from the river country to their nests. Face it at the east end of the Nesting Grounds, then go back to Aska.",
        reminder: "The shark-tooth at the east end of the nests.",
        complete: [
          "It's gone back toward the river. It won't come this far again in a hurry.",
          "Every year something follows them here. The giants never even notice: they're too big to be afraid. It's the little ones that need us.",
          "Now. There's one more thing. The last heap.",
        ],
        completeIfTamed: [
          "It walked all the way from the river after the giants, and now it walks after you.",
          "Keep it away from the nests. Every year something follows the giants here, and the giants never even notice. It's the little ones that need us.",
          "Now. There's one more thing. The last heap.",
        ],
      },
      fr: {
        title: "Le dernier chasseur",
        offer: [
          "Un des dents-de-requin du fleuve a suivi les géants jusqu'ici. Depuis le bois, par-dessus le fleuve, à travers la plaine. Il a dû sentir les nids.",
          "Les chasseurs à cornes prennent les petits. Celui-ci pourrait prendre un géant adulte, ou un enfant de Stonestep. Il est au bout est des nids maintenant, et il ne s'en va pas.",
          "Tu es venu de si loin. C'est la dernière étape. Affronte-le.",
        ],
        accepted:
          "Le bout est des nids, au sud de la porte. Regarde les petits : là où ils se figent, il est tout près.",
        summary:
          "Un Carcharodontosaurus a suivi les géants depuis le pays du fleuve jusqu'à leurs nids. Affronte-le au bout est des Nesting Grounds, puis retourne voir Aska.",
        reminder: "Le dent-de-requin au bout est des nids.",
        complete: [
          "Il est reparti vers le fleuve. Il ne reviendra pas si loin de sitôt.",
          "Chaque année, quelque chose les suit jusqu'ici. Les géants ne le remarquent même pas : ils sont trop gros pour avoir peur. Ce sont les petits qui ont besoin de nous.",
          "Bon. Il reste une chose. Le dernier tas.",
        ],
        completeIfTamed: [
          "Il a marché depuis le fleuve derrière les géants, et maintenant il marche derrière toi.",
          "Garde-le loin des nids. Chaque année, quelque chose suit les géants jusqu'ici, et les géants ne le remarquent même pas. Ce sont les petits qui ont besoin de nous.",
          "Bon. Il reste une chose. Le dernier tas.",
        ],
      },
    },
  },
  {
    id: "the-end-of-the-second-line",
    giverId: "aska",
    turnInId: "nilo",
    requires: ["the-last-hunter"],
    level: 80,
    objectives: [{ kind: "visit", mapId: "titan-plains", area: "Line's End", count: 1 }],
    reward: { xp: 25000, money: 6000, items: {} },
    text: {
      en: {
        title: "The End of the Second Line",
        offer: [
          "South-east, where the trail runs out under the mesa, there's one last heap. Past it there are no more. The giants don't leave stones there, because they don't go anywhere else. That's where they stopped.",
          "Go and stand by it. Then go home, and tell whoever sent you that the second line has been walked to its end.",
        ],
        accepted: "South-east along the trail, to the foot of the mesa. Then all the way back.",
        summary:
          "Aska says the last of the giants' heaps lies at the foot of the mesa, where the second line ends. Visit Line's End, then carry word back to Nilo at Highnest, who swore to walk the second line.",
        reminder:
          "Stand by the last heap at Line's End, then take the news home to Nilo at Highnest.",
        complete: [
          "You walked it? The second line, the one on the wall? All of it?",
          "Over the sea on the reefs, and up the river, and through the dark forest, and over the plains and the sand and the river, to where the giants still walk?",
          "Then it's real. It was always real. Teru will have to let me sit up with the nests now.",
          "One day I'll walk it too. You can tell me where to put my feet.",
        ],
      },
      fr: {
        title: "La fin de la seconde ligne",
        offer: [
          "Au sud-est, là où le sentier s'arrête au pied de la mesa, il y a un dernier tas. Au-delà, il n'y en a plus. Les géants n'y laissent pas de pierres, parce qu'ils ne vont nulle part ailleurs. C'est là qu'ils se sont arrêtés.",
          "Va te tenir à côté. Puis rentre chez toi, et dis à celui qui t'a envoyé que la seconde ligne a été parcourue jusqu'au bout.",
        ],
        accepted:
          "Au sud-est par le sentier, jusqu'au pied de la mesa. Puis tout le chemin du retour.",
        summary:
          "Aska dit que le dernier tas des géants se trouve au pied de la mesa, là où finit la seconde ligne. Va voir Line's End, puis rapporte la nouvelle à Nilo, à Highnest, qui avait juré de parcourir la seconde ligne.",
        reminder:
          "Tiens-toi près du dernier tas à Line's End, puis rapporte la nouvelle à Nilo, à Highnest.",
        complete: [
          "Tu l'as parcourue ? La seconde ligne, celle du mur ? En entier ?",
          "Par-dessus la mer sur les récifs, et en remontant le fleuve, et à travers la forêt noire, et par les plaines, le sable et le fleuve, jusqu'où les géants marchent encore ?",
          "Alors c'est vrai. Ça a toujours été vrai. Teru va bien devoir me laisser veiller sur les nids, maintenant.",
          "Un jour, je la parcourrai aussi. Tu me diras où poser les pieds.",
        ],
      },
    },
  },
];

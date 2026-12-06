import type { QuestContent } from "./questContent";

/**
 * The falling tide uncovers a sandbar south of Ketu's hut, and the player walks over to an island
 * whose long-necks have shrunk to fit it. The sea kept the island safe; now mainland hunters cross
 * on every dry day, and the tide-reader knows the island will not stay an island for ever.
 */
export const TIDEWALK_QUESTS: readonly QuestContent[] = [
  {
    id: "across-the-tidewalk",
    giverId: "ketu",
    turnInId: "ondi",
    requires: ["eye-of-the-deep"],
    level: 12,
    objectives: [],
    reward: { xp: 480, money: 150, items: {} },
    text: {
      en: {
        title: "Across the Tidewalk",
        offer: [
          "Have you noticed the tide? Every season it goes out a little further, and this morning it went out further than I've ever seen.",
          "South of my hut it has uncovered the old sandbar my grandfather called the tidewalk. On the other side there's an island. He swore people lived there, shell-folk, with long-necks no bigger than a hut.",
          "I never had the nerve to walk it. You've got the legs for it. The sand is dry today: go and see if he was telling the truth.",
        ],
        accepted:
          "Follow the sand south from my hut. Don't stop in the middle: the sea always comes back.",
        summary:
          "The falling tide has uncovered a sandbar south of Ketu's hut, leading to an island. Cross the tidewalk to Tidewalk Isle and find its people at Shellmound.",
        reminder:
          "The tidewalk starts south of my hut. Grandfather said the shell-folk live on a hill of shells.",
        complete: [
          "A mainlander! You walked over? On dry sand, all the way?",
          "In my mother's time, the tidewalk showed itself twice a year, at the lowest tides, for as long as it takes to sing a song. Now it's dry half the month.",
          "I'm Ondi. I read the tide for Shellmound. Sit, rest. You'll want to see the island before I tell you why that worries me.",
        ],
      },
      fr: {
        title: "Par le chemin des marées",
        offer: [
          "Tu as remarqué la marée ? À chaque saison, elle descend un peu plus loin, et ce matin, elle est descendue plus loin que je ne l'ai jamais vu.",
          "Au sud de ma hutte, elle a découvert le vieux banc de sable que mon grand-père appelait le chemin des marées. De l'autre côté, il y a une île. Il jurait que des gens y vivaient, le peuple des coquillages, avec des long-cous pas plus grands qu'une hutte.",
          "Je n'ai jamais eu le courage d'y aller. Toi, tu as les jambes pour ça. Le sable est sec aujourd'hui : va voir s'il disait vrai.",
        ],
        accepted:
          "Suis le sable vers le sud depuis ma hutte. Ne t'arrête pas au milieu : la mer revient toujours.",
        summary:
          "La marée basse a découvert un banc de sable au sud de la hutte de Ketu, qui mène à une île. Traverse le chemin des marées jusqu'à Tidewalk Isle et trouve ses habitants à Shellmound.",
        reminder:
          "Le chemin des marées part au sud de ma hutte. Grand-père disait que le peuple des coquillages vit sur une colline de coquilles.",
        complete: [
          "Quelqu'un du continent ! Tu as traversé à pied ? Sur du sable sec, jusqu'au bout ?",
          "Du temps de ma mère, le chemin des marées ne se montrait que deux fois par an, aux plus basses marées, le temps de chanter une chanson. Maintenant, il est à sec la moitié du mois.",
          "Je suis Ondi. Je lis la marée pour Shellmound. Assieds-toi, repose-toi. Il vaut mieux que tu voies l'île avant que je te dise pourquoi ça m'inquiète.",
        ],
      },
    },
  },
  {
    id: "the-cropped-wood",
    giverId: "ondi",
    turnInId: "ondi",
    requires: ["across-the-tidewalk"],
    level: 13,
    objectives: [{ kind: "visit", mapId: "tidewalk-isle", area: "Cropwood", count: 1 }],
    reward: { xp: 560, money: 0, items: { "fern-salve": 2 } },
    text: {
      en: {
        title: "The Cropped Wood",
        offer: [
          "Have you met our long-necks yet? You'll know them: they're the only long-necks in the world you can look in the eye.",
          "My grandmother said that on the mainland they grow as tall as trees. Ours never have.",
          "Go up to the Cropwood, east of the mound, where they feed. Look at the trees, not at the long-necks. Then tell me what you saw.",
        ],
        accepted:
          "Up the path and past the cycads. Mind the young ones: they think everything is food.",
        summary:
          "Ondi wants you to see where the island's small long-necks feed. Visit the Cropwood, east of Shellmound on Tidewalk Isle, then return to Ondi.",
        reminder: "The Cropwood is east of the mound. Look at the trees.",
        complete: [
          "Every tree stripped bare to the same height, like the edge of a roof, and green above it? Yes.",
          "That's as high as our long-necks can reach, and they've eaten everything below it. There's only so much island. My grandmother said the long-necks that first came here were big and hungry, and in the lean years the biggest starved first.",
          "So the small ones lived, and had small young, and those had smaller young still. The island made them small, a little at a time, until they fit it.",
        ],
      },
      fr: {
        title: "Le bois tondu",
        offer: [
          "Tu as rencontré nos long-cous ? Tu les reconnaîtras : ce sont les seuls long-cous au monde qu'on peut regarder dans les yeux.",
          "Ma grand-mère disait que sur le continent, ils deviennent aussi grands que des arbres. Les nôtres, jamais.",
          "Monte jusqu'au Cropwood, à l'est de la colline, là où ils mangent. Regarde les arbres, pas les long-cous. Puis dis-moi ce que tu as vu.",
        ],
        accepted:
          "Prends le sentier et passe les cycas. Attention aux jeunes : pour eux, tout se mange.",
        summary:
          "Ondi veut que tu voies où mangent les petits long-cous de l'île. Rends-toi au Cropwood, à l'est de Shellmound sur Tidewalk Isle, puis retourne voir Ondi.",
        reminder: "Le Cropwood est à l'est de la colline. Regarde les arbres.",
        complete: [
          "Tous les arbres dénudés à la même hauteur, comme le bord d'un toit, et verts au-dessus ? Oui.",
          "C'est la hauteur que nos long-cous peuvent atteindre, et ils ont mangé tout ce qui est en dessous. L'île n'est pas plus grande que ça. Ma grand-mère disait que les premiers long-cous arrivés ici étaient grands et affamés, et que pendant les années maigres, les plus grands mouraient de faim les premiers.",
          "Alors les petits vivaient, et avaient des petits, qui en avaient de plus petits encore. L'île les a rendus petits, un peu à chaque fois, jusqu'à ce qu'ils tiennent dessus.",
        ],
      },
    },
  },
  {
    id: "strangers-on-the-sand",
    giverId: "ondi",
    turnInId: "ondi",
    requires: ["the-cropped-wood"],
    level: 14,
    objectives: [{ kind: "defeat", speciesId: "dilophosaurus", mapId: "tidewalk-isle", count: 3 }],
    reward: { xp: 700, money: 200, items: {} },
    text: {
      en: {
        title: "Strangers on the Sand",
        offer: [
          "Now you see why the tide worries me. The sea was the island's wall. Nothing big could ever cross it.",
          "But now, every dry day, something walks over the tidewalk, just as you did. Last moon it was Dilophosaurus, crested hunters from the mainland. They'd never set foot here before, and our long-necks don't know to run from them.",
          "They're taking the young ones in the scrub. Drive three of them off, before the rest decide this island is theirs.",
        ],
        accepted:
          "They hunt in pairs at the edge of the scrub. Watch the crests: they flash them before they strike.",
        summary:
          "Dilophosaurus have crossed the tidewalk from the mainland and are hunting the island's young long-necks. Beat three Dilophosaurus on Tidewalk Isle, then return to Ondi.",
        reminder: "Three Dilophosaurus. They hunt at the edge of the scrub.",
        complete: [
          "Three driven off. The others have slunk back to the sandbar. Good.",
          "But they'll be back on the next dry day, or their cousins will. I can't drive off the whole mainland.",
          "And there's worse. I saw it at first light, down where the tidewalk comes ashore.",
        ],
      },
      fr: {
        title: "Des étrangers sur le sable",
        offer: [
          "Tu comprends maintenant pourquoi la marée m'inquiète. La mer était le rempart de l'île. Rien de gros ne pouvait la traverser.",
          "Mais maintenant, chaque jour où le sable est sec, quelque chose passe par le chemin des marées, comme toi. La lune dernière, c'étaient des Dilophosaurus, des chasseurs à crête venus du continent. Ils n'avaient jamais mis la patte ici, et nos long-cous ne savent pas qu'il faut les fuir.",
          "Ils attrapent les jeunes dans les broussailles. Chasses-en trois, avant que les autres décident que l'île est à eux.",
        ],
        accepted:
          "Ils chassent par deux à la lisière des broussailles. Surveille leurs crêtes : ils les font briller avant de frapper.",
        summary:
          "Des Dilophosaurus ont traversé le chemin des marées depuis le continent et chassent les jeunes long-cous de l'île. Bats trois Dilophosaurus sur Tidewalk Isle, puis retourne voir Ondi.",
        reminder: "Trois Dilophosaurus. Ils chassent à la lisière des broussailles.",
        complete: [
          "Trois de chassés. Les autres sont repartis vers le banc de sable, la queue basse. Bien.",
          "Mais ils reviendront au prochain jour sec, eux ou leurs cousins. Je ne peux pas chasser tout le continent.",
          "Et il y a pire. Je l'ai vu à l'aube, là où le chemin des marées touche la plage.",
        ],
      },
    },
  },
  {
    id: "the-big-prints",
    giverId: "ondi",
    turnInId: "ondi",
    requires: ["strangers-on-the-sand"],
    level: 16,
    objectives: [{ kind: "setBattle", setBattleId: "tidewalk-megalosaurus", count: 1 }],
    reward: { xp: 1000, money: 300, items: { "amber-lure": 2 } },
    text: {
      en: {
        title: "The Big Prints",
        offer: [
          "Prints in the wet sand where the tidewalk comes ashore. Three toes, each print as long as my arm, coming up out of the sea.",
          "Something big walked over in the night, and it's still here. It's sleeping off the crossing on the north beach, in the driftwood.",
          "If it stays, it'll eat our long-necks one by one until there are none left. I won't ask you to kill it. But if you beat it, and show it this island is hard hunting, it'll go back the way it came.",
        ],
        accepted: "The north beach, east of the landing. Don't wake it before you mean to.",
        summary:
          "A Megalosaurus crossed the tidewalk in the night and is sleeping on the north beach of Tidewalk Isle. Face it, beat it or tame it so it leaves the island's long-necks alone, then return to Ondi.",
        reminder: "The north beach, east of the landing. It's still asleep. For now.",
        complete: [
          "I watched from the mound. When it went down, it lay there a long time, looking at the sea.",
          "Then the tide came in, and it waded out and swam for the mainland. It won't forget this island in a hurry.",
          "Thank you. ...But I read the tide post this morning. The sea went out further again.",
        ],
        completeIfTamed: [
          "I watched from the mound, and I still don't believe it. It came to eat us, and now it follows you like a gull follows a boat.",
          "Keep it close, and keep it fed. On fish, not on our long-necks.",
          "Thank you. ...But I read the tide post this morning. The sea went out further again.",
        ],
      },
      fr: {
        title: "Les grandes empreintes",
        offer: [
          "Des empreintes dans le sable mouillé, là où le chemin des marées touche la plage. Trois doigts, chaque empreinte aussi longue que mon bras, qui sortent de la mer.",
          "Quelque chose de gros a traversé cette nuit, et c'est toujours là. Ça dort sur la plage nord, dans le bois flotté, pour se remettre de la traversée.",
          "S'il reste, il mangera nos long-cous un par un jusqu'au dernier. Je ne te demande pas de le tuer. Mais si tu le bats, si tu lui montres que la chasse est dure sur cette île, il repartira par où il est venu.",
        ],
        accepted: "La plage nord, à l'est du débarcadère. Ne le réveille pas avant d'être prêt.",
        summary:
          "Un Megalosaurus a traversé le chemin des marées cette nuit et dort sur la plage nord de Tidewalk Isle. Affronte-le, bats-le ou apprivoise-le pour qu'il laisse les long-cous de l'île tranquilles, puis retourne voir Ondi.",
        reminder: "La plage nord, à l'est du débarcadère. Il dort encore. Pour l'instant.",
        complete: [
          "J'ai tout vu depuis la colline. Quand il est tombé, il est resté longtemps couché, à regarder la mer.",
          "Puis la marée est montée, il est entré dans l'eau et il a nagé vers le continent. Il n'est pas près d'oublier cette île.",
          "Merci. ... Mais j'ai lu le poteau des marées ce matin. La mer est encore descendue plus loin.",
        ],
        completeIfTamed: [
          "J'ai tout vu depuis la colline, et je n'y crois toujours pas. Il venait nous manger, et maintenant il te suit comme une mouette suit un bateau.",
          "Garde-le près de toi, et nourris-le. De poisson, pas de nos long-cous.",
          "Merci. ... Mais j'ai lu le poteau des marées ce matin. La mer est encore descendue plus loin.",
        ],
      },
    },
  },
  {
    id: "when-the-sea-goes-out",
    giverId: "ondi",
    turnInId: "ketu",
    requires: ["the-big-prints"],
    level: 16,
    objectives: [],
    reward: { xp: 800, money: 400, items: { "cycad-nut": 2 } },
    text: {
      en: {
        title: "When the Sea Goes Out",
        offer: [
          "Look at the tide post with me. One notch every year, at the lowest tide. My mother cut the first ones, and her mother before her.",
          "See how the notches step down the post? Slowly for a long time, and fast now. One day the sea will go out and not come back. The tidewalk will just be a beach, and this won't be an island any more.",
          "Then the big ones will walk over whenever they like, and our long-necks will have to grow big again, or be gone. Nothing you or I do will change that.",
          "But there is one thing you can do. Tell the fisher on the other side what's coming. If the island is going to join the mainland, Shellmound will need neighbours.",
        ],
        accepted: "Back over the tidewalk. Tell him the shell-folk say hello. It's been a while.",
        summary:
          "The tide falls lower every year, and one day Tidewalk Isle will be joined to the mainland. Cross back over the tidewalk and carry Ondi's words to Ketu on the Saltreef Coast.",
        reminder: "Ketu's hut is at the other end of the tidewalk, on the mainland.",
        complete: [
          "So grandfather was telling the truth. Shell-folk, and long-necks you can look in the eye.",
          "And the sea is going out for good... I've felt it in my nets for years. Fewer fish in the shallows, more sand every spring. I just didn't want to know.",
          "If the island is going to be part of the coast, then the shell-folk are my neighbours. I'll take a basket of fish across tomorrow, while the sand is dry. It's a start.",
        ],
      },
      fr: {
        title: "Quand la mer s'en va",
        offer: [
          "Regarde le poteau des marées avec moi. Une encoche chaque année, à la marée la plus basse. Ma mère a taillé les premières, et sa mère avant elle.",
          "Tu vois comme les encoches descendent le long du poteau ? Lentement pendant longtemps, et vite maintenant. Un jour, la mer descendra et ne reviendra pas. Le chemin des marées ne sera plus qu'une plage, et ceci ne sera plus une île.",
          "Alors les gros passeront quand ils voudront, et nos long-cous devront redevenir grands, ou disparaître. Rien de ce que toi ou moi ferons n'y changera rien.",
          "Mais il y a une chose que tu peux faire. Préviens le pêcheur de l'autre côté de ce qui arrive. Si l'île doit rejoindre le continent, Shellmound aura besoin de voisins.",
        ],
        accepted:
          "Repasse par le chemin des marées. Dis-lui que le peuple des coquillages le salue. Ça fait longtemps.",
        summary:
          "La marée descend un peu plus chaque année, et un jour, Tidewalk Isle sera rattachée au continent. Repasse par le chemin des marées et porte le message d'Ondi à Ketu, sur la Saltreef Coast.",
        reminder: "La hutte de Ketu est à l'autre bout du chemin des marées, sur le continent.",
        complete: [
          "Alors grand-père disait vrai. Le peuple des coquillages, et des long-cous qu'on peut regarder dans les yeux.",
          "Et la mer s'en va pour de bon... Je le sens dans mes filets depuis des années. Moins de poissons dans les hauts-fonds, plus de sable à chaque printemps. Je ne voulais pas le savoir, c'est tout.",
          "Si l'île doit faire partie de la côte, alors le peuple des coquillages, ce sont mes voisins. J'apporterai un panier de poissons demain, tant que le sable est sec. C'est un début.",
        ],
      },
    },
  },
  {
    id: "small-wonder",
    giverId: "ondi",
    turnInId: "hadu",
    requires: ["when-the-sea-goes-out", "where-the-giants-went"],
    level: 17,
    objectives: [{ kind: "catch", speciesId: "europasaurus", mapId: "tidewalk-isle", count: 1 }],
    reward: { xp: 900, money: 300, items: {} },
    text: {
      en: {
        title: "Small Wonder",
        offer: [
          "You've been further inland than anyone from this island ever has. Are there people there who keep long-necks? Real herds, of the tall ones?",
          "Then take one of ours to them, if one will follow you. Let them see what an island can do to a giant.",
          "Somebody on the mainland should know our long-necks were here. In case, one day, they aren't.",
        ],
        accepted: "Tame one gently. They're not afraid of anything, which is half their trouble.",
        summary:
          "Ondi wants the mainland's herd-keepers to see the island's small long-necks. Tame a Europasaurus on Tidewalk Isle and show it to Hadu at Drumstone, in the Longneck Plains.",
        reminder: "Tame one of ours, and take it to your herd-keepers.",
        complete: [
          "What's that? Hold still... It's a long-neck. A grown long-neck, no taller than my hut.",
          "Listen. The herd has gone quiet out there. They can smell that it's one of theirs.",
          "Pell! Come and see this. ...No, I don't know where it goes in the knots either.",
          "An island that shrinks giants. Tell your shell-folk the herd-keepers of Drumstone will remember theirs.",
        ],
      },
      fr: {
        title: "Petite merveille",
        offer: [
          "Tu connais l'intérieur des terres mieux que n'importe qui de cette île. Il y a des gens, là-bas, qui gardent des long-cous ? De vrais troupeaux, des grands ?",
          "Alors emmène-leur un des nôtres, si l'un d'eux veut bien te suivre. Qu'ils voient ce qu'une île peut faire d'un géant.",
          "Il faut que quelqu'un, sur le continent, sache que nos long-cous ont vécu ici. Au cas où, un jour, ils n'y seraient plus.",
        ],
        accepted:
          "Apprivoise-en un doucement. Ils n'ont peur de rien, et c'est bien la moitié de leurs ennuis.",
        summary:
          "Ondi veut que les gardiens de troupeaux du continent voient les petits long-cous de l'île. Apprivoise un Europasaurus sur Tidewalk Isle et montre-le à Hadu, à Drumstone dans les Longneck Plains.",
        reminder: "Apprivoise un des nôtres, et emmène-le à tes gardiens de troupeaux.",
        complete: [
          "Qu'est-ce que c'est ? Ne bouge pas... C'est un long-cou. Un long-cou adulte, pas plus haut que ma hutte.",
          "Écoute. Le troupeau s'est tu, là-bas. Ils sentent que c'est l'un des leurs.",
          "Pell ! Viens voir ça. ... Non, je ne sais pas non plus où le mettre dans les nœuds.",
          "Une île qui rapetisse les géants. Dis à ton peuple des coquillages que les gardiens de Drumstone se souviendront des leurs.",
        ],
      },
    },
  },
];

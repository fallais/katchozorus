import type { QuestContent } from "./questContent";

/**
 * Bonehall's errands: a horn worn flat by snow, antlers dropped like leaves, red for the painted wall,
 * a giant beaver that fells no trees, and lions painted without a mane.
 */
export const STEPPE_QUESTS: readonly QuestContent[] = [
  {
    id: "the-worn-horn",
    giverId: "vigg",
    turnInId: "vigg",
    requires: ["the-long-teeth"],
    level: 88,
    objectives: [
      {
        kind: "catch",
        speciesId: "coelodonta",
        mapId: "mammoth-steppe",
        count: 1,
      },
    ],
    reward: {
      xp: 14600,
      money: 3300,
      items: {
        "feather-amber-lure": 1,
      },
    },
    text: {
      en: {
        title: "The Worn Horn",
        offer: [
          "Here. Hold this. It's a horn, but look at the shape: flat, like the blade of a paddle. And the front edge is rubbed smooth.",
          "I took it for a weapon. But you don't wear a weapon down on the front edge. Not like that. That's work, that is. That's years of the same job, every day.",
          "Bring me a live one, and we'll watch what it does when it's hungry.",
        ],
        accepted: "Anywhere on the open steppe. It's the woolly one with its head down.",
        summary:
          "Vigg has a woolly rhino's horn, flat as a paddle and worn smooth along the front. Tame a Coelodonta in the Mammoth Steppe and bring it to Vigg at Bonehall.",
        reminder: "One of the woolly horn-noses, off the steppe.",
        complete: [
          "Wait... it's smelled the grass under the drift. There! Left, right, left. It's sweeping! It's a shovel!",
          "So that's what wears it. A whole winter of clearing its own table.",
          "I've got a bad knee from one hard winter, and this one goes at it every year with its face. I'm keeping this horn. It's not a trophy any more. It's a tool somebody finished with.",
        ],
      },
      fr: {
        title: "La corne usée",
        offer: [
          "Tiens. Prends ça. C'est une corne, mais regarde sa forme : plate, comme une pagaie. Et le bord avant est poli.",
          "Je la prenais pour une arme. Mais une arme ne s'use pas sur le bord avant. Pas comme ça. Ça, c'est du travail. Des années de la même tâche, tous les jours.",
          "Amène-m'en un vivant, et on regardera ce qu'il fait quand il a faim.",
        ],
        accepted: "N'importe où dans la steppe. C'est le laineux qui a la tête baissée.",
        summary:
          "Vigg possède une corne de rhinocéros laineux, plate comme une pagaie et polie sur le devant. Apprivoise un Coelodonta dans la Mammoth Steppe et amène-le à Vigg, à Bonehall.",
        reminder: "Un des nez-à-corne laineux, de la steppe.",
        complete: [
          "Attends... il a senti l'herbe sous la neige. Là ! Gauche, droite, gauche. Il balaie ! C'est une pelle !",
          "Voilà donc ce qui l'use. Tout un hiver à dégager sa propre table.",
          "Moi, un seul hiver rude m'a laissé un mauvais genou, et lui s'y remet chaque année avec la figure. Je garde cette corne. Ce n'est plus un trophée. C'est un outil que quelqu'un a fini d'user.",
        ],
      },
    },
  },
  {
    id: "dropped-antlers",
    giverId: "anouk",
    turnInId: "anouk",
    requires: ["a-house-of-bones"],
    level: 88,
    objectives: [
      {
        kind: "catch",
        speciesId: "megaloceros",
        mapId: "mammoth-steppe",
        count: 1,
      },
    ],
    reward: {
      xp: 14600,
      money: 3300,
      items: {
        "new-grass-wrap": 1,
      },
    },
    text: {
      en: {
        title: "Dropped Antlers",
        offer: [
          "The rack over the store hut is wider than two of me lying down. Nobody killed anything for it. We find them on the flats every spring, just lying there.",
          "Children always ask me who lost them, and whether he misses them. I say what my mother said: that he was tired of carrying them.",
          "I'd like to do better than that before I die. Will you bring me one with its rack still on?",
        ],
        accepted: "The Antler Flats, north-west by the river. Give it room to turn round.",
        summary:
          "Every spring the people of Bonehall find huge antlers lying on the flats. Tame a Megaloceros and bring it to Anouk at Bonehall, in the Mammoth Steppe.",
        reminder: "The great deer, from the Antler Flats.",
        complete: [
          "Feel at the root, just above the skull. There's a seam. That's where it lets go. All that bone, and it drops off like a leaf.",
          "And then it grows another one before the autumn! It must eat like three deer. A hut doesn't go up that fast. No wonder the bucks look so thin.",
          "So: he doesn't miss them, children. He's far too busy making the next pair. That's a better answer.",
        ],
      },
      fr: {
        title: "Les bois tombés",
        offer: [
          "La ramure au-dessus de la réserve est plus large que deux fois moi, couchée. Personne n'a rien tué pour ça. On en trouve chaque printemps dans la plaine, posées là.",
          "Les enfants me demandent toujours qui les a perdues, et si elles lui manquent. Je réponds comme ma mère : qu'il en avait assez de les porter.",
          "J'aimerais trouver mieux avant de mourir. Tu veux bien m'en amener un qui a encore les siennes ?",
        ],
        accepted:
          "Les Antler Flats, au nord-ouest, près de la rivière. Laisse-lui la place de se retourner.",
        summary:
          "Chaque printemps, les gens de Bonehall trouvent d'immenses bois posés dans la plaine. Apprivoise un Megaloceros et amène-le à Anouk, à Bonehall, dans la Mammoth Steppe.",
        reminder: "Le grand cerf, des Antler Flats.",
        complete: [
          "Touche à la racine, juste au-dessus du crâne. Il y a une couture. C'est là que ça lâche. Tout cet os, et ça tombe comme une feuille.",
          "Et il en refait d'autres avant l'automne ! Il doit manger comme trois cerfs. Une hutte ne se monte pas si vite. Pas étonnant que les mâles soient si maigres.",
          "Alors : non, les enfants, ils ne lui manquent pas. Il est bien trop occupé à fabriquer la paire suivante. Voilà une meilleure réponse.",
        ],
      },
    },
  },
  {
    id: "more-red",
    giverId: "etta",
    turnInId: "etta",
    requires: ["the-bear-at-the-cave", "the-root-healers-trial"],
    level: 89,
    objectives: [
      {
        kind: "deliver",
        itemId: "emberroot",
        count: 3,
      },
    ],
    reward: {
      xp: 15200,
      money: 3500,
      items: {
        "feather-amber-lure": 1,
        "bloom-tonic": 1,
      },
    },
    text: {
      en: {
        title: "More Red",
        offer: [
          "I ran out of red because of the bear. He was all shoulders. And now there are cats to do, and the big deer, and the woolly ones, and I've only got black.",
          "There's red in the bank by the river but it's frozen till spring. Grandmother says there's a root in warm places that burns your fingers and stains them. Is that true?",
          "If you brought me three, I could do them all before the light goes.",
        ],
        accepted: "Three! And don't rub your eyes after.",
        summary:
          "Etta has run out of red for the wall. Bring 3 Emberroot to Etta in the Cave of Hands, in the Mammoth Steppe.",
        reminder: "Three emberroots, for red. They grow where the ground is warm.",
        complete: [
          "Ow. Ow. It does burn. It's perfect.",
          "Look, this is how you do a herd. You draw one all the way, and then just the backs, one behind the other, and it looks like they're walking.",
          "I put the legs in twice on that one. Hold the lamp and move it about. See? He's running!",
          "One day somebody'll come in here with a lamp who never saw a mammoth. I want them to know how they moved.",
        ],
      },
      fr: {
        title: "Encore du rouge",
        offer: [
          "Je n'ai plus de rouge à cause de l'ours. Il avait des épaules partout. Et maintenant il y a les chats à faire, et le grand cerf, et les laineux, et il ne me reste que du noir.",
          "Il y a du rouge dans la berge de la rivière, mais il est gelé jusqu'au printemps. Grand-mère dit que dans les pays chauds, il y a une racine qui brûle les doigts et qui les teint. C'est vrai ?",
          "Si tu m'en apportais trois, je pourrais tous les faire avant que la lumière s'en aille.",
        ],
        accepted: "Trois ! Et ne te frotte pas les yeux après.",
        summary:
          "Etta n'a plus de rouge pour le mur. Apporte 3 Braiseracines à Etta, dans la Cave of Hands, dans la Mammoth Steppe.",
        reminder: "Trois Braiseracines, pour le rouge. Elles poussent là où le sol est chaud.",
        complete: [
          "Aïe. Aïe. Ça brûle vraiment. C'est parfait.",
          "Regarde, un troupeau, ça se fait comme ça. Tu en dessines un en entier, et après seulement les dos, l'un derrière l'autre, et on dirait qu'ils marchent.",
          "Celui-là, j'ai mis ses pattes deux fois. Tiens la lampe et bouge-la. Tu vois ? Il court !",
          "Un jour, quelqu'un entrera ici avec une lampe, et il n'aura jamais vu de mammouth. Je veux qu'il sache comment ils bougeaient.",
        ],
      },
    },
  },
  {
    id: "no-stumps",
    giverId: "vigg",
    turnInId: "vigg",
    requires: ["the-worn-horn"],
    level: 88,
    objectives: [
      {
        kind: "show",
        speciesId: "castoroides",
        count: 1,
      },
    ],
    reward: {
      xp: 14700,
      money: 3300,
      items: {
        "new-grass-wrap": 1,
      },
    },
    text: {
      en: {
        title: "No Stumps",
        offer: [
          "Come and see this tooth. I found it in the river gravel. As long as my hand, and curved, and ridged all down the front. You know what has teeth like that? A beaver.",
          "Now think how big the beaver is. And think how much wood I burn in a winter, and how far I walk for it. A beast like that could drop me a tree a day!",
          "I've been up and down that river looking for its stumps. I can't find one. Bring me the beaver, and I'll ask it.",
        ],
        accepted:
          "The river, by the Antler Flats. It sounds like somebody slapping the water with a plank.",
        summary:
          "Vigg found a giant beaver's tooth and hopes its owner can fell trees for him. Tame a Castoroides in the Mammoth Steppe and show it to Vigg at Bonehall.",
        reminder:
          "The big swimmer, from the river by the Antler Flats. I've cleared a space for the wood.",
        complete: [
          "All right, friend. Here's a log. A good one... It sniffed it. It's walked round it. It's gone back in the water, and it's eating weeds.",
          "And look at the end of that tooth. Round and blunt. A little beaver's is like a chisel. You couldn't cut kindling with this one.",
          "So it's as big as a bear, it's got teeth like axes, and all it wants is salad. I had the woodpile all planned out, too. Go on, sit down. We'll burn the log.",
        ],
      },
      fr: {
        title: "Pas une souche",
        offer: [
          "Viens voir cette dent. Je l'ai trouvée dans le gravier de la rivière. Longue comme ma main, courbe, et striée sur tout le devant. Tu sais qui a des dents comme ça ? Un castor.",
          "Maintenant, imagine la taille du castor. Et pense à tout le bois que je brûle en un hiver, et au chemin que je fais pour le trouver. Une bête pareille m'abattrait un arbre par jour !",
          "J'ai longé toute la rivière pour chercher ses souches. Je n'en trouve pas une. Amène-moi le castor, je lui demanderai.",
        ],
        accepted:
          "La rivière, près des Antler Flats. On dirait quelqu'un qui frappe l'eau avec une planche.",
        summary:
          "Vigg a trouvé une dent de castor géant et espère que son propriétaire abattra des arbres pour lui. Apprivoise un Castoroides dans la Mammoth Steppe et montre-le à Vigg, à Bonehall.",
        reminder:
          "Le gros nageur, de la rivière, près des Antler Flats. J'ai fait de la place pour le bois.",
        complete: [
          "Bon, l'ami. Voilà une bûche. Une belle... Il l'a reniflée. Il en a fait le tour. Il est retourné dans l'eau, et il mange des herbes.",
          "Et regarde le bout de cette dent. Rond et émoussé. Celle d'un petit castor, c'est un ciseau. Avec celle-là, on ne couperait pas du petit bois.",
          "Alors il est gros comme un ours, il a des dents comme des haches, et tout ce qu'il veut, c'est de la salade. Moi qui avais déjà prévu le tas de bois. Allez, assieds-toi. On va brûler la bûche.",
        ],
      },
    },
  },
  {
    id: "no-mane",
    giverId: "etta",
    turnInId: "etta",
    requires: ["the-bear-at-the-cave"],
    level: 89,
    objectives: [
      {
        kind: "catch",
        speciesId: "panthera",
        mapId: "mammoth-steppe",
        count: 1,
      },
    ],
    reward: {
      xp: 15300,
      money: 3500,
      items: {
        "nest-stone": 1,
      },
    },
    text: {
      en: {
        title: "No Mane",
        offer: [
          "I did a lion. There, by the crack, see? I made him look fierce. I gave him a big collar of hair all round his head, because a trader told me lions have that.",
          "Then I found an old one. Behind the bear's bed, where nobody's been for ages. Somebody painted lions there, a whole row, all looking the same way. And no hair. Not on any of them.",
          "One of us got it wrong. I have to see a real one. It's all right, I'll hold the lamp very still.",
        ],
        accepted: "The mammoth walk. They're the colour of the snow. If you see eyes, that's one.",
        summary:
          "Etta painted a lion with a mane, but the old paintings in the cave show none. Tame a cave lion, Panthera, in the Mammoth Steppe and bring it to Etta in the Cave of Hands.",
        reminder: "A lion, please. From the mammoth walk. A he-one, if you can tell.",
        complete: [
          "He's a he, and there's no mane. Only a bit of fluff. The old painter was right.",
          "Look at the dark line from his eye to his mouth. That's in the old one too! And the spots where the whiskers go. Whoever it was, they sat this close. They weren't guessing.",
          "I don't know their name, and I know what they saw. I'm going to rub out the collar and put him on the end of their row. So it's their lions, and then mine.",
        ],
      },
      fr: {
        title: "Pas de crinière",
        offer: [
          "J'ai fait un lion. Là, près de la fente, tu vois ? Je lui ai donné l'air féroce. Je lui ai mis un gros collier de poils autour de la tête, parce qu'un marchand m'a dit que les lions en avaient un.",
          "Et puis j'en ai trouvé un vieux. Derrière la couche de l'ours, là où personne n'est allé depuis très longtemps. Quelqu'un y a peint des lions, toute une rangée, qui regardent tous du même côté. Et pas de poils. Sur aucun.",
          "L'un de nous deux s'est trompé. Il faut que j'en voie un vrai. Ne t'inquiète pas, je tiendrai la lampe sans bouger.",
        ],
        accepted:
          "La Mammoth Walk. Ils ont la couleur de la neige. Si tu vois des yeux, c'en est un.",
        summary:
          "Etta a peint un lion à crinière, mais les vieilles peintures de la grotte n'en montrent aucune. Apprivoise un lion des cavernes, Panthera, dans la Mammoth Steppe et amène-le à Etta, dans la Cave of Hands.",
        reminder:
          "Un lion, s'il te plaît. De la Mammoth Walk. Un mâle, si tu sais les reconnaître.",
        complete: [
          "C'est un mâle, et il n'a pas de crinière. Juste un peu de duvet. C'est l'autre qui avait raison.",
          "Regarde le trait sombre, de l'œil à la bouche. Il y est aussi, sur le vieux ! Et les points où poussent les moustaches. Celui qui a fait ça s'est assis aussi près que nous. Il n'inventait pas.",
          "Je ne connais pas son nom, et je sais ce qu'il a vu. Je vais effacer le collier et mettre le mien au bout de sa rangée. Comme ça, il y aura ses lions, et puis le mien.",
        ],
      },
    },
  },
];

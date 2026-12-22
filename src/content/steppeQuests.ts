import type { QuestContent } from "./questContent";

/**
 * Bonehall's errands: a horn worn flat by snow, antlers dropped like leaves, and red for the painted wall.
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
];

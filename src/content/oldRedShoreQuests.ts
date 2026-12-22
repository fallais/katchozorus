import type { QuestContent } from "./questContent";

/**
 * Landfall's errands: a shark with its supper the wrong way round, a claw as long as an arm, a giant with the right
 * bones and the wrong idea, and seven toes on a foot that goes backwards.
 */
export const OLD_RED_SHORE_QUESTS: readonly QuestContent[] = [
  {
    id: "swallowed-tail-first",
    giverId: "reva",
    turnInId: "reva",
    requires: ["where-the-water-turns-red"],
    level: 94,
    objectives: [{ kind: "catch", speciesId: "cladoselache", mapId: "old-red-shore", count: 1 }],
    reward: { xp: 18200, money: 4100, items: { "new-grass-wrap": 1 } },
    text: {
      en: {
        title: "Tail First",
        offer: [
          "I gutted a shark yesterday, and there was a whole fish in it. Not a scratch on it. I nearly put it back in the bay.",
          "What bothers me is that it was in there backwards. Tail first. Every heron I ever saw turns a fish round and swallows it head first, so the fins lie flat.",
          "What's a heron? Never mind. Catch me one of those sharks. I want to see how it does it.",
        ],
        accepted: "Shear Water, down in the bay. You won't tire it out by chasing it.",
        summary:
          "Reva found a whole fish inside a shark, swallowed tail first. Tame a Cladoselache from Shear Water and bring it to Reva at Landfall.",
        reminder: "One of the quick ones, from the bay.",
        complete: [
          "Look at that tail. It's a new moon! Both halves the same. That's a tail for going fast in a straight line.",
          "So that's it. It doesn't wait, and it doesn't turn anything round. It runs the fish down from behind, and the end it reaches first is the tail.",
          "And feel the skin. Hardly a scale on it. Everything else in this bay wears armour, and this one just decided not to be there when the jaws shut.",
        ],
      },
      fr: {
        title: "La queue d'abord",
        offer: [
          "J'ai vidé un requin, hier, et il y avait un poisson entier dedans. Pas une égratignure. J'ai failli le remettre dans la baie.",
          "Ce qui me gêne, c'est qu'il était à l'envers. La queue d'abord. Tous les hérons que j'ai vus retournent le poisson et l'avalent par la tête, pour que les nageoires se couchent.",
          "C'est quoi, un héron ? Laisse tomber. Attrape-moi un de ces requins. Je veux voir comment il fait.",
        ],
        accepted: "Shear Water, en bas, dans la baie. Tu ne le fatigueras pas en le poursuivant.",
        summary:
          "Reva a trouvé un poisson entier dans un requin, avalé par la queue. Apprivoise un Cladoselache de Shear Water et amène-le à Reva, à Landfall.",
        reminder: "Un des rapides, dans la baie.",
        complete: [
          "Regarde cette queue. Un croissant de lune ! Les deux moitiés pareilles. C'est une queue pour aller vite, tout droit.",
          "Alors c'est ça. Il n'attend pas, et il ne retourne rien. Il rattrape le poisson par-derrière, et le premier bout qu'il atteint, c'est la queue.",
          "Et touche la peau. Presque pas d'écailles. Tout le monde porte une armure dans cette baie, et lui a simplement décidé de ne pas être là quand les mâchoires se ferment.",
        ],
      },
    },
  },
  {
    id: "the-claw-in-the-river",
    giverId: "reva",
    turnInId: "reva",
    requires: ["a-fish-on-its-elbows"],
    level: 95,
    objectives: [{ kind: "defeat", speciesId: "jaekelopterus", mapId: "old-red-shore", count: 1 }],
    reward: { xp: 18800, money: 4200, items: { "feather-amber-lure": 1 } },
    text: {
      en: {
        title: "The Claw in the River",
        offer: [
          "People here worry about the bay. I tell them to worry about the pools. That's where we fetch the water.",
          "I found a claw on the bank. Only the claw. It's as long as from my elbow to my fingertips. I measured the rest from a small one, and I didn't like the number, so I measured it again.",
          "There's never more than one to a pool. They don't leave room for a second. Beat the one that's in ours.",
        ],
        accepted:
          "The Claw Pools, south-east. Fill your waterskin first, and from the shallow end.",
        summary:
          "A scorpion of the water, longer than a boat is wide, lives where Landfall fetches its water. Defeat a Jaekelopterus in the Claw Pools, then return to Reva at Landfall.",
        reminder: "The big claw, in the pools to the south-east.",
        complete: [
          "You saw all of it? Longer than Bram's stall? Then my sums were right. I was hoping they weren't.",
          "Skerry has its cousins out in the lilies, down in the salt. This one came up the river into sweet water. Nothing in these pools could bite through that shell, so it just kept growing.",
          "I'll tell the children it's gone. I'll tell them to look first anyway.",
        ],
      },
      fr: {
        title: "La pince dans la rivière",
        offer: [
          "Ici, les gens s'inquiètent de la baie. Moi, je leur dis de s'inquiéter des mares. C'est là qu'on prend l'eau.",
          "J'ai trouvé une pince sur la berge. Rien que la pince. Elle va de mon coude au bout de mes doigts. J'ai calculé le reste d'après une petite, le résultat ne m'a pas plu, alors j'ai recalculé.",
          "Il n'y en a jamais plus d'un par mare. Ils ne laissent pas la place pour un deuxième. Bats celui qui est dans la nôtre.",
        ],
        accepted: "Les Claw Pools, au sud-est. Remplis ta gourde avant, et du côté où on a pied.",
        summary:
          "Un scorpion d'eau, plus long qu'une barque n'est large, vit là où Landfall prend son eau. Bats un Jaekelopterus dans les Claw Pools, puis retourne voir Reva à Landfall.",
        reminder: "La grande pince, dans les mares au sud-est.",
        complete: [
          "Tu l'as vu en entier ? Plus long que l'étal de Bram ? Alors mes calculs étaient bons. J'espérais que non.",
          "Skerry a ses cousins, là-bas, dans les lis, dans le sel. Celui-ci a remonté la rivière jusqu'à l'eau douce. Rien, dans ces mares, ne peut percer cette carapace, alors il a continué à grandir.",
          "Je dirai aux enfants qu'il est parti. Je leur dirai de regarder quand même.",
        ],
      },
    },
  },
  {
    id: "the-wrong-cousin",
    giverId: "bram",
    turnInId: "bram",
    requires: ["the-shears"],
    level: 95,
    objectives: [{ kind: "defeat", speciesId: "hyneria", mapId: "old-red-shore", count: 3 }],
    reward: { xp: 18800, money: 4200, items: { "bloom-tonic": 2 } },
    text: {
      en: {
        title: "The Wrong Cousin",
        offer: [
          "Marl's gone soft over that fish with elbows. Very sweet. I deal with its cousin. Its cousin ate my raft.",
          "It's as long as two of my counters. It lies under the roots, and when anything comes down to drink, half of it comes out after them. Out! On to the bank! Then it wriggles back in with whatever it's got.",
          "I've lost two sacks of salt and a boot. Beat three of them, and I can bring goods up from the pools again.",
        ],
        accepted: "In the Drowned Roots and the Claw Pools both. Stay back from the edge.",
        summary:
          "Huge fish lunge out of the water at Bram's raft and Bram's boots. Defeat 3 Hyneria on the Old Red Shore, then return to Bram at Landfall.",
        reminder: "Three of the lunging ones. One of them has my left boot.",
        complete: [
          "No boot? Ah well.",
          "I had a look at a fin once, from a dead one. It's got the same bones in it as Marl's. Big one, two, then little ones. The very same! It could have had elbows.",
          "It just never needed them. It was the biggest thing in the river, so why change? Funny thing, in business as well. It's never the one on top who invents the new way out.",
        ],
      },
      fr: {
        title: "Le mauvais cousin",
        offer: [
          "Marl s'est pris d'affection pour ce poisson à coudes. Très mignon. Moi, j'ai affaire à son cousin. Son cousin a mangé mon radeau.",
          "Il est long comme deux de mes étals. Il se couche sous les racines, et quand quelqu'un vient boire, la moitié de la bête sort derrière. Elle sort ! Sur la berge ! Puis elle repart en se tortillant avec ce qu'elle a pris.",
          "J'ai perdu deux sacs de sel et une botte. Bats-en trois, et je pourrai de nouveau remonter la marchandise depuis les mares.",
        ],
        accepted: "Dans les Drowned Roots et dans les Claw Pools. Reste loin du bord.",
        summary:
          "D'énormes poissons bondissent hors de l'eau sur le radeau et les bottes de Bram. Bats 3 Hyneria sur l'Old Red Shore, puis retourne voir Bram à Landfall.",
        reminder: "Trois de ceux qui bondissent. L'un d'eux a ma botte gauche.",
        complete: [
          "Pas de botte ? Tant pis.",
          "J'ai regardé une nageoire, une fois, sur un mort. Elle a les mêmes os que celui de Marl. Un gros, deux, puis des petits. Exactement les mêmes ! Il aurait pu avoir des coudes.",
          "Il n'en a jamais eu besoin, c'est tout. C'était le plus gros de la rivière, alors pourquoi changer ? C'est drôle, c'est pareil dans le commerce. Ce n'est jamais celui du dessus qui invente la nouvelle sortie.",
        ],
      },
    },
  },
  {
    id: "seven-behind",
    giverId: "marl",
    turnInId: "marl",
    requires: ["eight-fingers"],
    level: 95,
    objectives: [{ kind: "show", speciesId: "ichthyostega", count: 1 }],
    reward: { xp: 18800, money: 4200, items: { "new-grass-wrap": 1 } },
    text: {
      en: {
        title: "Seven Behind",
        offer: [
          "I've gone wrong somewhere. I've found another trail, right up past the shoots, in the dry. This one really was out of the water. A good long way out.",
          "But it isn't walking. There's no left, right, left, right. It's both arms together, then a smooth place, then both arms together. As if somebody threw themselves up the beach, over and over.",
          "Bring me one. I want to see the back end.",
        ],
        accepted: "In the shoots by the trail, or on the flats. They're heavy. Bend your knees.",
        summary:
          "A trail far up the beach at Landfall shows two arms and no steps. Tame an Ichthyostega on the Old Red Shore and bring it to Marl at Landfall.",
        reminder: "The heavy one that hauls itself along.",
        complete: [
          "There it goes. Heave. Heave. Like a sack trying to get upstairs!",
          "Look behind. The back legs don't push at all. They stick out sideways, like paddles. And seven toes! Eight on the one, seven on the other. Nobody had settled on a number.",
          "I've got five. Why five? Reva says it's because nobody can count higher when they're cold. I think it's just what was left when they stopped trying.",
        ],
      },
      fr: {
        title: "Sept derrière",
        offer: [
          "Il y a une erreur quelque part, et je crois que c'est moi. J'ai trouvé une autre piste, bien après les tiges, au sec. Celle-là était vraiment sortie de l'eau. Et loin.",
          "Mais ce n'est pas de la marche. Pas de gauche, droite, gauche, droite. Ce sont les deux bras ensemble, puis un endroit lisse, puis les deux bras ensemble. Comme si quelqu'un s'était jeté en avant sur la plage, encore et encore.",
          "Amène-m'en un. Je veux voir l'arrière.",
        ],
        accepted:
          "Dans les tiges près du sentier, ou sur les vasières. Ils sont lourds. Plie les genoux.",
        summary:
          "Une piste, tout en haut de la plage de Landfall, montre deux bras et aucun pas. Apprivoise un Ichthyostega sur l'Old Red Shore et amène-le à Marl, à Landfall.",
        reminder: "Le lourd, qui se hisse sur le sable.",
        complete: [
          "Et hop. Et hop. On dirait un sac qui essaie de monter un escalier !",
          "Regarde derrière. Les pattes arrière ne poussent pas du tout. Elles partent sur les côtés, comme des pagaies. Et sept doigts ! Huit chez l'un, sept chez l'autre. Personne ne s'était mis d'accord sur un nombre.",
          "Moi, j'en ai cinq. Pourquoi cinq ? Reva dit que c'est parce qu'on ne sait pas compter plus loin quand on a froid. Je crois que c'est juste ce qui restait quand on a arrêté d'essayer.",
        ],
      },
    },
  },
];

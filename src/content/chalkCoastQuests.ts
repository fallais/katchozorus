import type { QuestContent } from "./questContent";

/**
 * Chalkmouth's errands, round the white cliffs, which give up something new every storm: a fish
 * that died of its last meal, a turtle that lost a flipper to something below, and a flier that
 * hunts on foot.
 */
export const CHALK_COAST_QUESTS: readonly QuestContent[] = [
  {
    id: "a-fish-in-a-fish",
    giverId: "ama",
    turnInId: "ama",
    requires: ["cliffs-of-small-shells"],
    level: 61,
    objectives: [{ kind: "catch", speciesId: "xiphactinus", mapId: "chalk-coast", count: 1 }],
    reward: { xp: 6600, money: 1400, items: { "old-sea-salt": 2 } },
    text: {
      en: {
        title: "A Fish in a Fish",
        offer: [
          "Look what the cliff let go of in the last storm. A fish in the chalk, bones and all, as long as Haru's boat. And inside it, where its belly was, another fish. Whole. Head first.",
          "It swallowed something nearly half its own size, and I think that's what killed it. The big bulldog-faced fish still swim here. Bring me a live one, and I'll show you how wide its mouth goes.",
        ],
        accepted:
          "They hunt in the shallows below the cliffs, and up into the river mouth. Fast, and they jump.",
        summary:
          "Ama found a great fish in the chalk with a whole fish inside it. Tame a Xiphactinus on the Chalk Coast and bring it to Ama.",
        reminder: "One of the bulldog-faced fish, from the shallows. Alive, this time.",
        complete: [
          "Look at that jaw, jutting out past its nose. And it opens... wider than its whole head. I thought so.",
          "It swallows whole, and it doesn't know when to stop. The one in the cliff was too greedy by half a fish.",
        ],
      },
      fr: {
        title: "Un poisson dans un poisson",
        offer: [
          "Regarde ce que la falaise a lâché à la dernière tempête. Un poisson dans la craie, avec tous ses os, aussi long que la barque de Haru. Et dedans, là où était son ventre, un autre poisson. Entier. La tête la première.",
          "Il a avalé quelque chose de presque moitié aussi grand que lui, et je crois que c'est ça qui l'a tué. Les gros poissons à gueule de bouledogue nagent toujours ici. Rapporte-m'en un vivant, et je te montrerai jusqu'où s'ouvre sa gueule.",
        ],
        accepted:
          "Ils chassent dans les hauts-fonds sous les falaises, et jusque dans l'embouchure. Rapides, et ils sautent.",
        summary:
          "Ama a trouvé dans la craie un grand poisson avec un poisson entier dans le ventre. Apprivoise un Xiphactinus sur la Chalk Coast et rapporte-le à Ama.",
        reminder: "Un des poissons à gueule de bouledogue, des hauts-fonds. Vivant, cette fois.",
        complete: [
          "Regarde-moi cette mâchoire, qui dépasse du museau. Et elle s'ouvre... plus grand que sa tête entière. Je m'en doutais.",
          "Il avale tout rond, et il ne sait pas s'arrêter. Celui de la falaise a eu les yeux plus gros que le ventre, d'un demi-poisson.",
        ],
      },
    },
  },
  {
    id: "the-missing-flipper",
    giverId: "haru",
    turnInId: "haru",
    requires: ["stones-in-the-belly"],
    level: 62,
    objectives: [{ kind: "show", speciesId: "archelon", count: 1 }],
    reward: { xp: 7000, money: 1500, items: { "forkfern-wrap": 2 } },
    text: {
      en: {
        title: "The Missing Flipper",
        offer: [
          "There's an old turtle comes up on the dunes to lay, bigger than my boat and older than me, and she has only three flippers. The fourth is gone, clean off. She drags herself up the beach like that every year.",
          "Her young are as big as she is, some of them, and they've all four. Tame one of the great turtles on Turtle Beach and bring it to me. I want to see what she's missing.",
        ],
        accepted: "East, past the end of the cliffs, where the dunes come down to the sea.",
        summary:
          "An old Archelon nests on the dunes with one flipper missing. Tame an Archelon on Turtle Beach and show it to Haru, at Chalkmouth.",
        reminder: "A great turtle from the dunes, east of the cliffs. All four flippers.",
        complete: [
          "There. Feel under the skin on its back: no shell like a tortoise's, only a frame of ribs with tough hide across it. Light, for swimming.",
          "Easy to bite through, too. That's how the old one lost her flipper, I'd bet: a sea lizard, coming up from below.",
          "She got away, though. A hundred years she's been coming up that beach, Ama says. Nobody can count that far, so it may be true.",
        ],
      },
      fr: {
        title: "La nageoire manquante",
        offer: [
          "Il y a une vieille tortue qui monte pondre sur les dunes, plus grande que ma barque et plus vieille que moi, et elle n'a que trois nageoires. La quatrième a disparu, nette. Elle se traîne comme ça sur la plage tous les ans.",
          "Ses petits sont aussi grands qu'elle, certains, et ils en ont quatre. Apprivoise une des grandes tortues de Turtle Beach et amène-la-moi. Je veux voir ce qui lui manque.",
        ],
        accepted: "À l'est, après le bout des falaises, là où les dunes descendent dans la mer.",
        summary:
          "Une vieille Archelon pond sur les dunes avec une nageoire en moins. Apprivoise une Archelon sur Turtle Beach et montre-la à Haru, à Chalkmouth.",
        reminder: "Une grande tortue des dunes, à l'est des falaises. Avec ses quatre nageoires.",
        complete: [
          "Là. Tâte sous la peau du dos : pas de carapace comme celle d'une tortue de terre, rien qu'une charpente de côtes avec un cuir épais par-dessus. Légère, pour nager.",
          "Facile à mordre, aussi. C'est comme ça que la vieille a perdu sa nageoire, je parie : un lézard de mer, monté d'en dessous.",
          "Elle s'en est tirée, quand même. Ça fait cent ans qu'elle remonte cette plage, dit Ama. Personne ne sait compter si loin, alors c'est peut-être vrai.",
        ],
      },
    },
  },
  {
    id: "the-hunter-on-foot",
    giverId: "ama",
    turnInId: "ama",
    requires: ["the-shadow-at-the-river-mouth"],
    level: 63,
    objectives: [{ kind: "catch", speciesId: "hatzegopteryx", mapId: "chalk-coast", count: 1 }],
    reward: { xp: 7400, money: 1600, items: { "black-glass-lure": 2 } },
    text: {
      en: {
        title: "The Hunter on Foot",
        offer: [
          "There's a flier on the downs that hardly flies. It walks, on all fours with its wings folded, and its head is as big as a hut door. It eats whatever it can catch on the ground: lizards, little beasts, the young of anything.",
          "I've only ever watched it from behind a rock. Tame one, will you? I want to see it from the front.",
        ],
        accepted:
          "Up on the downs above the cliffs, in the long grass. If the little fliers all go up at once, it's near.",
        summary:
          "Ama has seen a great flier stalk the downs on foot. Tame a Hatzegopteryx on the Cliff Downs and bring it to Ama.",
        reminder: "The walking flier, on the downs above the cliffs.",
        complete: [
          "Look at the neck on it! Short, and thick as a young tree. The other fliers have long thin necks for picking up fish. This one's built to bite and hold on.",
          "Nothing on the downs is big enough to argue with it. So it walks about as if it owns them. It does, I suppose.",
        ],
      },
      fr: {
        title: "Le chasseur qui marche",
        offer: [
          "Il y a sur les hauteurs un volant qui ne vole presque pas. Il marche, à quatre pattes, les ailes repliées, avec une tête aussi grande qu'une porte de hutte. Il mange tout ce qu'il attrape au sol : lézards, petites bêtes, les petits de n'importe qui.",
          "Je ne l'ai jamais regardé que caché derrière un rocher. Tu veux bien en apprivoiser un ? Je veux le voir de face.",
        ],
        accepted:
          "Là-haut au-dessus des falaises, dans les hautes herbes. Si tous les petits volants s'envolent d'un coup, c'est qu'il est près.",
        summary:
          "Ama a vu un grand volant chasser à pied sur les hauteurs. Apprivoise un Hatzegopteryx sur les Cliff Downs et rapporte-le à Ama.",
        reminder: "Le volant qui marche, sur les hauteurs au-dessus des falaises.",
        complete: [
          "Regarde-moi ce cou ! Court, et épais comme un jeune arbre. Les autres volants ont un long cou fin pour attraper les poissons. Celui-là est fait pour mordre et ne pas lâcher.",
          "Rien sur les hauteurs n'est assez grand pour lui tenir tête. Alors il s'y promène comme s'il en était le maître. Il l'est, j'imagine.",
        ],
      },
    },
  },
];

import type { QuestContent } from "./questContent";

/**
 * A side road in Spraycliff: Imke the beachcomber, whose door is held up by a rib turned to stone,
 * reads the cliff it came from and the driftwood that would not burn.
 */
export const PANTHALASSA_QUESTS: readonly QuestContent[] = [
  {
    id: "the-door-bone",
    giverId: "imke",
    turnInId: "imke",
    requires: ["the-long-shape"],
    level: 53,
    objectives: [{ kind: "visit", mapId: "panthalassa-reach", area: "Bone Cliff", count: 1 }],
    reward: { xp: 4600, money: 950, items: {} },
    text: {
      en: {
        title: "The Door Bone",
        offer: [
          "You keep looking at my door. Everyone does. It's a rib, from something that swam. It fell out of the cliff below in a winter storm.",
          "Wenna says it's from one of the long shapes in the bay. But it's stone all the way through, and the long shapes are flesh.",
          "Go down the gully and look at the cliff west of it, where it's banded. Tell me what you see.",
        ],
        accepted: "Down the gully to the beach, then west under the cliff. Mind the tide.",
        summary:
          "Imke holds her door up with a rib turned to stone, from the cliff below Spraycliff. Look at the Bone Cliff, west of the gully on the beach, then go back to Imke.",
        reminder: "The cliff west of the gully, on the beach. Look at the bands.",
        complete: [
          "Rows of round bones, end to end, like beads on a cord? Those are backs. Whole backs, lying in the rock.",
          "Some a calf's length, some longer than a raft. So the bay has been their calving ground for longer than the cliff has stood over it.",
          "Wenna was right, and so was I: it's one of theirs, and it's stone. If you know how to dig, the bones in that cliff will come out for you.",
        ],
      },
      fr: {
        title: "L'os de la porte",
        offer: [
          "Tu n'arrêtes pas de regarder ma porte. Tout le monde le fait. C'est une côte, de quelque chose qui nageait. Elle est tombée de la falaise d'en bas pendant une tempête d'hiver.",
          "Wenna dit qu'elle vient d'une des longues formes de la baie. Mais elle est en pierre de part en part, et les longues formes sont en chair.",
          "Descends par le ravin et regarde la falaise à l'ouest, là où elle est rayée. Dis-moi ce que tu vois.",
        ],
        accepted:
          "Par le ravin jusqu'à la plage, puis à l'ouest sous la falaise. Attention à la marée.",
        summary:
          "Imke tient sa porte avec une côte changée en pierre, tombée de la falaise sous Spraycliff. Va voir la falaise aux Os, à l'ouest du ravin sur la plage, puis retourne voir Imke.",
        reminder: "La falaise à l'ouest du ravin, sur la plage. Regarde les bandes.",
        complete: [
          "Des rangées d'os ronds, bout à bout, comme des perles sur un cordon ? Ce sont des dos. Des dos entiers, couchés dans la roche.",
          "Certains de la longueur d'un petit, d'autres plus longs qu'un radeau. Alors la baie leur sert à mettre bas depuis plus longtemps que la falaise ne la domine.",
          "Wenna avait raison, et moi aussi : c'est un des leurs, et c'est de la pierre. Si tu sais creuser, les os de cette falaise sortiront pour toi.",
        ],
      },
    },
  },
  {
    id: "little-swimmers",
    giverId: "imke",
    turnInId: "imke",
    requires: ["the-door-bone"],
    level: 54,
    objectives: [{ kind: "catch", speciesId: "mixosaurus", mapId: "panthalassa-reach", count: 1 }],
    reward: { xp: 4900, money: 1000, items: { "disc-lure": 2 } },
    text: {
      en: {
        title: "Little Swimmers",
        offer: [
          "There's something in that cliff I can't make sense of. Among the big backs there are little ones, no longer than my arm. Calves, I thought. But the calves in the bay are bigger than that the day they're born.",
          "There's a small kind of swimmer in the bay, with a fin on its back. Bring me one, and I'll hold it up against the little bones.",
        ],
        accepted:
          "The Calving Bay. The small ones keep to the shallows, away from the big ones' tails.",
        summary:
          "Among the great backbones in the cliff lie little ones, too small for Shonisaurus calves. Tame a Mixosaurus in the Calving Bay and bring it to Imke.",
        reminder: "One of the small swimmers with the fin on its back, from the bay.",
        complete: [
          "Look: the same back, bone for bone, and full grown. It was never a calf. It's another kind, small all its life.",
          "So the cliff isn't one herd. It's everything that ever swam in the bay, the small with the big.",
          "Here. I made these from discs that fell out of it. They turn in the light like fish, and creatures come to look.",
        ],
      },
      fr: {
        title: "Les petits nageurs",
        offer: [
          "Il y a une chose dans cette falaise que je ne comprends pas. Parmi les grands dos, il y en a de petits, pas plus longs que mon bras. Des petits, je me suis dit. Mais les petits de la baie sont plus grands que ça le jour de leur naissance.",
          "Il y a une petite sorte de nageur dans la baie, avec une nageoire sur le dos. Ramène-m'en un, et je le comparerai aux petits os.",
        ],
        accepted:
          "La baie des Naissances. Les petits restent dans les hauts-fonds, loin de la queue des grands.",
        summary:
          "Parmi les grandes colonnes de la falaise, il y en a de petites, trop petites pour des petits de Shonisaurus. Apprivoise un Mixosaurus dans la baie des Naissances et amène-le à Imke.",
        reminder: "Un des petits nageurs à nageoire sur le dos, de la baie.",
        complete: [
          "Regarde : le même dos, os pour os, et adulte. Ce n'était pas un petit. C'est une autre sorte, petite toute sa vie.",
          "Alors la falaise n'est pas un seul troupeau. C'est tout ce qui a jamais nagé dans la baie, les petits avec les grands.",
          "Tiens. Je les ai faits avec des disques tombés de la falaise. Ils tournent dans la lumière comme des poissons, et les bêtes viennent voir.",
        ],
      },
    },
  },
  {
    id: "trees-from-nowhere",
    giverId: "imke",
    turnInId: "imke",
    requires: ["little-swimmers", "the-oldest-seam"],
    level: 55,
    objectives: [{ kind: "deliver", itemId: "stonewood", count: 2 }],
    reward: { xp: 5200, money: 1100, items: {} },
    text: {
      en: {
        title: "Trees From Nowhere",
        offer: [
          "Everything washes up on this beach. Whole trees, roots and all, from lands nobody has seen. I've burned driftwood all my life.",
          "But I found a trunk on the clifftop that wouldn't burn. It rang when I hit it. Stone, red and gold inside, with the rings still in it, and worm holes, like my driftwood.",
          "Bring me two pieces of that stonewood, and I'll lay them beside my driftwood and see.",
        ],
        accepted:
          "There's a stone trunk on the clifftop east of the gully, and Sabu's travellers say there's a whole forest of them in the Dry Heart. Two pieces.",
        summary:
          "Imke has found a tree trunk turned to stone, with rings and worm holes like her driftwood. Mine two Stonewood and bring them to Imke.",
        reminder: "Two pieces of stonewood, mined from a trunk turned to stone.",
        complete: [
          "The same rings. The same holes. This was driftwood once, like mine. A river carried it, and buried it in mud, and the mud turned it to stone.",
          "So the sand out in the Dry Heart was a river bottom once, and that stone forest is driftwood that never reached the sea.",
          "Bones, trees. Leave anything long enough and it turns to stone. Maybe the cliffs too. I'll keep these by the door, next to the rib.",
        ],
      },
      fr: {
        title: "Des arbres venus de nulle part",
        offer: [
          "Tout s'échoue sur cette plage. Des arbres entiers, racines comprises, venus de terres que personne n'a vues. J'ai brûlé du bois flotté toute ma vie.",
          "Mais j'ai trouvé un tronc sur la falaise qui refusait de brûler. Il sonnait quand je le frappais. De la pierre, rouge et or dedans, avec les cernes encore là, et des trous de vers, comme mon bois flotté.",
          "Rapporte-moi deux morceaux de ce bois-pierre, je les poserai à côté de mon bois flotté et je verrai.",
        ],
        accepted:
          "Il y a un tronc de pierre sur la falaise à l'est du ravin, et les voyageurs de Sabu disent qu'il y en a toute une forêt dans le désert. Deux morceaux.",
        summary:
          "Imke a trouvé un tronc d'arbre changé en pierre, avec des cernes et des trous de vers comme son bois flotté. Extrais deux bois-pierre et rapporte-les à Imke.",
        reminder: "Deux morceaux de bois-pierre, extraits d'un tronc changé en pierre.",
        complete: [
          "Les mêmes cernes. Les mêmes trous. C'était du bois flotté, comme le mien. Une rivière l'a porté, l'a enterré dans la boue, et la boue l'a changé en pierre.",
          "Alors le sable du désert était le fond d'une rivière, autrefois, et cette forêt de pierre, c'est du bois flotté qui n'a jamais atteint la mer.",
          "Les os, les arbres. Laisse n'importe quoi assez longtemps, et ça devient pierre. Les falaises aussi, peut-être. Je les garde près de la porte, à côté de la côte.",
        ],
      },
    },
  },
  {
    id: "the-curl-of-teeth",
    giverId: "imke",
    turnInId: "imke",
    requires: ["little-swimmers"],
    level: 55,
    objectives: [
      { kind: "defeat", speciesId: "helicoprion", mapId: "panthalassa-reach", count: 1 },
    ],
    reward: { xp: 5100, money: 1050, items: { "disc-lure": 1 } },
    text: {
      en: {
        title: "The Curl of Teeth",
        offer: [
          "This fell out of the cliff at the last storm. It's a spiral, like the shells some people string. Only run your finger along it. Careful!",
          "They're teeth. A hundred or more, the big ones on the outside, and they get smaller and smaller the further in they go, until they're like sand. Nobody can tell me where on a fish you'd put a thing like that. On its nose? On its tail?",
          "The fishers say there's one at the mouth of the bay. If it comes at you, try to look at its face.",
        ],
        accepted:
          "The Bay Mouth, out where the big swimmers go. Look at the bottom jaw. No, look at everything.",
        summary:
          "Imke has a spiral made of teeth and can't guess where it goes on a fish. Defeat a Helicoprion at the Bay Mouth in Panthalassa Reach, then tell Imke what you saw.",
        reminder: "The fish with the spiral, at the mouth of the bay.",
        complete: [
          "In the bottom jaw? In the middle, standing up, like a wheel in a slot? And none on top at all?",
          "Then I see it. It never drops a tooth. New ones come up behind and push the old ones forward and under, round and round, and it keeps them all. The little ones in the middle are its baby teeth!",
          "Every tooth it ever had, in order. I wish I'd kept mine like that.",
        ],
      },
      fr: {
        title: "La spirale de dents",
        offer: [
          "C'est tombé de la falaise à la dernière tempête. Une spirale, comme les coquilles que certains enfilent. Mais passe ton doigt dessus. Attention !",
          "Ce sont des dents. Une centaine ou plus, les grandes à l'extérieur, et plus on va vers le centre, plus elles sont petites, jusqu'à ressembler à du sable. Personne ne sait me dire où on mettrait ça sur un poisson. Sur le nez ? Sur la queue ?",
          "D'après les pêcheurs, il y en a un à l'entrée de la baie. S'il vient sur toi, essaie de regarder sa tête.",
        ],
        accepted:
          "La Bay Mouth, là où vont les grands nageurs. Regarde la mâchoire du bas. Non, regarde tout.",
        summary:
          "Imke a une spirale faite de dents et ne devine pas où elle va sur un poisson. Bats un Helicoprion à la Bay Mouth, dans Panthalassa Reach, puis raconte à Imke ce que tu as vu.",
        reminder: "Le poisson à la spirale, à l'entrée de la baie.",
        complete: [
          "Dans la mâchoire du bas ? Au milieu, debout, comme une roue dans une fente ? Et rien du tout en haut ?",
          "Alors je vois. Il ne perd jamais une dent. Les nouvelles poussent derrière et repoussent les vieilles vers l'avant et en dessous, en rond, encore et encore, et il les garde toutes. Les petites du milieu, ce sont ses dents de lait !",
          "Toutes les dents qu'il a jamais eues, dans l'ordre. J'aurais aimé garder les miennes comme ça.",
        ],
      },
    },
  },
];

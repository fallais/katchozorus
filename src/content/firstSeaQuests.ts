import type { QuestContent } from "./questContent";

/**
 * Errands in the first water: three animals that turn out to be one, a crawler that leaves its coat behind, a puzzle
 * of Maren's seen alive at last, and a thief with paddles for back legs.
 */
export const FIRST_SEA_QUESTS: readonly QuestContent[] = [
  {
    id: "a-coat-left-behind",
    giverId: "skerry",
    turnInId: "skerry",
    requires: ["the-bottom-of-the-book"],
    level: 91,
    objectives: [{ kind: "catch", speciesId: "paradoxides", mapId: "first-sea", count: 1 }],
    reward: { xp: 16400, money: 3700, items: { "new-grass-wrap": 1 } },
    text: {
      en: {
        title: "A Coat Left Behind",
        offer: [
          "I keep finding dead crawlers on the bar. Dozens, big ones, long as my forearm. All lying the same way, all empty. I thought there was a sickness.",
          "But there's no smell. And they're split across the front, very neatly, like a coat undone at the collar.",
          "Catch me a live one. I want to look it in the eye and ask.",
        ],
        accepted: "They walk along the bottom, all over the shallows. Feel for the ridges.",
        summary:
          "Skerry finds empty crawlers on the sandbar and fears a sickness. Tame a Paradoxides in the First Sea and bring it to Skerry.",
        reminder: "A live one, with somebody still in it.",
        complete: [
          "Oh, it's soft! Feel under the edge. The old coat's hanging off the back of it. It's getting changed!",
          "So nobody died. One crawler leaves ten or twenty coats behind it in a lifetime. I've been mourning somebody's laundry.",
          "And I did look it in the eye. Do you know what they're made of? Stone! Clear stone, like the crystal in a split pebble, hundreds of tiny pieces. The first eyes there ever were, and they're windows.",
        ],
      },
      fr: {
        title: "Un manteau laissé derrière",
        offer: [
          "Je n'arrête pas de trouver des rampants morts sur le banc de sable. Des dizaines, des gros, longs comme mon avant-bras. Tous couchés pareil, tous vides. J'ai cru à une maladie.",
          "Mais ça ne sent rien. Et ils sont fendus sur le devant, très proprement, comme un manteau ouvert au col.",
          "Attrape-m'en un vivant. Je veux le regarder dans les yeux et lui demander.",
        ],
        accepted:
          "Ils marchent sur le fond, partout dans les hauts-fonds. Cherche les crêtes du bout du pied.",
        summary:
          "Skerry trouve des rampants vides sur le banc de sable et craint une maladie. Apprivoise un Paradoxides dans la First Sea et amène-le à Skerry.",
        reminder: "Un vivant, avec encore quelqu'un dedans.",
        complete: [
          "Oh, il est tout mou ! Touche sous le bord. Le vieux manteau pend encore derrière. Il est en train de se changer !",
          "Donc personne n'est mort. Un seul rampant laisse dix ou vingt manteaux derrière lui dans sa vie. Je portais le deuil d'une lessive.",
          "Et je l'ai bien regardé dans les yeux. Tu sais en quoi ils sont ? En pierre ! De la pierre claire, comme le cristal dans un galet fendu, des centaines de petits morceaux. Parmi les tout premiers yeux du monde, et ce sont des fenêtres.",
        ],
      },
    },
  },
  {
    id: "three-beasts-in-one",
    giverId: "corin",
    turnInId: "corin",
    requires: ["a-string-down-the-back"],
    level: 91,
    objectives: [{ kind: "catch", speciesId: "anomalocaris", mapId: "first-sea", count: 1 }],
    reward: { xp: 16600, money: 3700, items: { "feather-amber-lure": 1 } },
    text: {
      en: {
        title: "Three Beasts in One",
        offer: [
          "Rusk brings me bits out of the wall. Look. This one's a shrimp with no head. I've got nine of those, and never a head.",
          "This one's a jellyfish, flat, with a square hole in the middle. And this one's a sort of squashed cushion. Three beasts, all common, and I've never once seen any of them alive.",
          "But there's a hunter out in the deeper water, and yesterday it turned over in front of me. Catch it. I've had a terrible thought.",
        ],
        accepted: "Hunter's Water, south of the bar. It comes from behind.",
        summary:
          "Corin has pieces of three creatures from the page stone and has never seen one alive. Tame an Anomalocaris from Hunter's Water and bring it to Corin at Stairfoot.",
        reminder: "The big hunter with the fins down its sides, from the south.",
        complete: [
          "Turn it over. There. Two arms in front... those are my shrimps. Nine shrimps with no heads! And its mouth, there's my jellyfish, hole and all. And all the rest of it is the cushion.",
          "One beast. I had one beast in three boxes, with three names.",
          "Don't tell Rusk. No, do. It's a good lesson. If you keep finding a thing that's always missing its head, maybe it was never the whole thing.",
        ],
      },
      fr: {
        title: "Trois bêtes en une",
        offer: [
          "Rusk me rapporte des morceaux du mur. Regarde. Ça, c'est une crevette sans tête. J'en ai neuf, et jamais une tête.",
          "Ça, c'est une méduse, plate, avec un trou carré au milieu. Et ça, une sorte de coussin écrasé. Trois bêtes, toutes courantes, et je n'en ai jamais vu une seule vivante.",
          "Mais il y a un chasseur dans l'eau plus profonde, et hier il s'est retourné devant moi. Attrape-le. J'ai une pensée affreuse.",
        ],
        accepted: "Hunter's Water, au sud du banc de sable. Il arrive par-derrière.",
        summary:
          "Corin a des morceaux de trois créatures sorties de la pierre à pages et n'en a jamais vu une vivante. Apprivoise un Anomalocaris de Hunter's Water et amène-le à Corin, à Stairfoot.",
        reminder: "Le grand chasseur aux nageoires sur les côtés, au sud.",
        complete: [
          "Retourne-le. Là. Deux bras devant... voilà mes crevettes. Neuf crevettes sans tête ! Et sa bouche, voilà ma méduse, avec le trou. Et tout le reste, c'est le coussin.",
          "Une seule bête. J'avais une seule bête dans trois boîtes, avec trois noms.",
          "Ne le dis pas à Rusk. Si, dis-le. C'est une bonne leçon. Si tu trouves toujours une chose à qui il manque la tête, c'est peut-être qu'elle n'a jamais été entière.",
        ],
      },
    },
  },
  {
    id: "on-its-own-feet",
    giverId: "rusk",
    turnInId: "maren",
    requires: ["which-way-up", "the-bottom-of-the-book"],
    level: 92,
    objectives: [{ kind: "show", speciesId: "hallucigenia", count: 1 }],
    reward: { xp: 17000, money: 3800, items: { "new-grass-wrap": 1, "stone-page": 2 } },
    text: {
      en: {
        title: "On Its Own Feet",
        offer: [
          "I cut this stair through a wall of animals. I've seen them all flat. You get used to flat. You start to think they were always like that.",
          "Then I came out at the bottom, and there it was in the sponges, the one with the spikes. Walking! I sat down on the last step and laughed until Corin came to see what was wrong.",
          "Maren has only ever met it as a stain on a stone. She's too old for my stair. Take her a live one. Somebody ought to see her face, and it can't be me, I'd cry.",
        ],
        accepted: "The Sponge Garden, south of Stairfoot. They hang on to the sponges.",
        summary:
          "Maren once drew a spiny creature from the page stone upside down, and has never seen one alive. Tame a Hallucigenia from the Sponge Garden and bring it to Maren at Flatstone.",
        reminder: "A living one, spikes on top. Put it on the table and don't say a word.",
        complete: [
          "What's in the... Oh. Oh, put it down. Put it down here, in the wet.",
          "Spikes up. Legs down. Little claws on the feet. Ilka was right, and I had it walking on its own spears for a month.",
          "I've read about these creatures for forty years, one page at a time. Nobody ever told me it would look so busy.",
          "Leave it with me until the sun's off the slabs, would you? I'd like to draw it again. The right way up.",
        ],
      },
      fr: {
        title: "Sur ses propres pieds",
        offer: [
          "J'ai taillé cet escalier à travers un mur d'animaux. Je les ai tous vus plats. On s'habitue au plat. On finit par croire qu'ils ont toujours été comme ça.",
          "Et puis j'ai débouché en bas, et il était là, dans les éponges, celui avec les piquants. Il marchait ! J'ai ri sur la dernière marche jusqu'à ce que Corin vienne voir ce qui n'allait pas.",
          "Maren ne l'a jamais connu que comme une tache sur une pierre. Mon escalier n'est plus de son âge. Apporte-lui-en un vivant. Il faut que quelqu'un voie sa tête, et pas moi, je pleurerais.",
        ],
        accepted: "Le Sponge Garden, au sud de Stairfoot. Ils s'accrochent aux éponges.",
        summary:
          "Maren a un jour dessiné à l'envers une créature à piquants de la pierre à pages, et n'en a jamais vu de vivante. Apprivoise un Hallucigenia du Sponge Garden et amène-le à Maren, à Flatstone.",
        reminder: "Un vivant, les piquants en haut. Pose-le sur la table et ne dis rien.",
        complete: [
          "Qu'est-ce qu'il y a dans ton... Oh. Oh, pose-le. Pose-le ici, dans l'eau.",
          "Les piquants en haut. Les pattes en bas. De petites griffes au bout des pieds. Ilka avait raison, et moi, je l'ai fait marcher sur ses propres lances pendant un mois.",
          "Je lis ces créatures depuis quarante ans, une page à la fois. Personne ne m'avait dit qu'elles auraient l'air si affairées.",
          "Laisse-le-moi jusqu'à ce que le soleil quitte les dalles, tu veux bien ? J'aimerais le redessiner. À l'endroit.",
        ],
      },
    },
  },
  {
    id: "paddles-at-the-back",
    giverId: "skerry",
    turnInId: "skerry",
    requires: ["the-long-shell"],
    level: 92,
    objectives: [{ kind: "defeat", speciesId: "pterygotus", mapId: "first-sea", count: 3 }],
    reward: { xp: 17000, money: 3800, items: { "new-grass-wrap": 1 } },
    text: {
      en: {
        title: "Paddles at the Back",
        offer: [
          "With the long shell gone, I thought I'd have the lilies to myself. I set six baskets. I got back six handles.",
          "It's a scorpion, near enough, only longer than you are. Eyes like bowls. It hangs in the lilies, dead still, then the claws come out to twice the length you'd planned for.",
          "There's a whole gang of them. Beat three, and the rest might learn some manners.",
        ],
        accepted:
          "The Lily Beds, north of here. If the lilies lean and there's no current, stand back.",
        summary:
          "Something with long claws is robbing Skerry's baskets. Defeat 3 Pterygotus in the First Sea, then return to Skerry on the sandbar.",
        reminder: "Three of the basket-robbers, in the Lily Beds.",
        complete: [
          "Quiet as a pond out there. I've already got supper.",
          "Did you see how it swims? The back legs have gone flat, like paddles, and the tail's a rudder. The front's all grab.",
          "I've seen little ones walking about in the wet sand at low tide, too. Only for a moment. You don't suppose they're thinking about it?",
        ],
      },
      fr: {
        title: "Des pagaies à l'arrière",
        offer: [
          "Une fois la longue coquille partie, je croyais avoir les lis pour moi. J'ai posé six paniers. J'ai récupéré six anses.",
          "C'est un scorpion, à peu de chose près, mais plus long que toi. Des yeux comme des bols. Il reste dans les lis sans bouger, puis les pinces s'allongent deux fois plus loin que prévu.",
          "Il y en a toute une bande. Bats-en trois, et les autres apprendront peut-être les bonnes manières.",
        ],
        accepted: "Les Lily Beds, au nord d'ici. Si les lis penchent sans courant, recule.",
        summary:
          "Quelque chose aux longues pinces vole les paniers de Skerry. Bats 3 Pterygotus dans la First Sea, puis retourne voir Skerry sur le banc de sable.",
        reminder: "Trois des voleurs de paniers, dans les Lily Beds.",
        complete: [
          "Calme comme une mare, là-bas. J'ai déjà mon dîner.",
          "Tu as vu comme il nage ? Les pattes arrière sont devenues plates, comme des pagaies, et la queue sert de gouvernail. Tout l'avant, c'est pour attraper.",
          "J'en ai aussi vu de petits marcher sur le sable mouillé, à marée basse. Juste un instant. Tu crois qu'ils y pensent ?",
        ],
      },
    },
  },
];

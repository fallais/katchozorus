import type { QuestContent } from "./questContent";

/**
 * The First Wall shows a second line of giants going west into the waves. Ysa sends the player to
 * the tide-reader, who knows the line's dots for the islets the year's lowest tide uncovers, and
 * her brother leads the way across to a younger land.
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
];

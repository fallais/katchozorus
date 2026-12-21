import type { QuestContent } from "./questContent";

/**
 * A side road in Redcrag: Tarn, one of Varga's hunters, takes the player's word over the fire's on
 * the creatures of the badlands: the tail that broke a spear, the armour that is hollow and still
 * too hard to pierce, and the fliers' crest that Tarn and a sister have argued over for twenty summers.
 */
export const REDCRAG_QUESTS: readonly QuestContent[] = [
  {
    id: "the-tail-that-swings",
    giverId: "tarn",
    turnInId: "tarn",
    requires: ["share-of-the-fire"],
    level: 13,
    objectives: [
      {
        kind: "defeat",
        speciesId: "kentrosaurus",
        mapId: "redcrag-badlands",
        count: 2,
      },
    ],
    reward: {
      xp: 600,
      money: 200,
      items: {
        "fern-salve": 2,
      },
    },
    text: {
      en: {
        title: "The Tail That Swings",
        offer: [
          "You've got a seat at the fire now, so here's what nobody at the fire will say. Yesterday, one of the spiked grazers broke my spear in half.",
          "I didn't even see the tail move. One moment it was eating, the next my spear was in two pieces and I was on my back.",
          "Face two of them for me. Watch the tail, not the head, and tell me what you see.",
        ],
        accepted: "They graze along Scar Gully. Keep to their front. Never stand beside one.",
        summary:
          "Tarn's spear was broken by the tail of a spiked grazer before Tarn even saw it move. Beat two Kentrosaurus in the Redcrag Badlands, then return to Tarn.",
        reminder: "Two spiked grazers, in Scar Gully. Watch the tail.",
        complete: [
          "It swings from the hips, then? The whole back end turns, and the tail comes round faster than you can step away.",
          "And the long spikes over the shoulders cover the side the tail can't reach. Front, side, back: there's no good place to stand.",
          "So I'll stop standing next to them. My spear was too short anyway.",
        ],
      },
      fr: {
        title: "La queue qui fauche",
        offer: [
          "Tu as ta place au feu maintenant, alors voilà ce que personne au feu ne dira. Hier, un des brouteurs à pointes a cassé ma lance en deux.",
          "Je n'ai même pas vu la queue bouger. Un instant il mangeait, l'instant d'après ma lance était en deux morceaux et moi sur le dos.",
          "Affronte-en deux pour moi. Regarde la queue, pas la tête, et dis-moi ce que tu vois.",
        ],
        accepted: "Ils broutent le long de Scar Gully. Reste devant eux. Ne te mets jamais à côté.",
        summary:
          "La lance de Tarn a été cassée par la queue d'un brouteur à pointes, sans que Tarn la voie bouger. Bats deux Kentrosaurus dans les Redcrag Badlands, puis retourne voir Tarn.",
        reminder: "Deux brouteurs à pointes, dans Scar Gully. Regarde la queue.",
        complete: [
          "Elle part des hanches, alors ? Tout l'arrière tourne, et la queue arrive plus vite qu'on ne peut reculer.",
          "Et les longues pointes au-dessus des épaules couvrent le côté que la queue n'atteint pas. Devant, sur le côté, derrière : il n'y a nulle part où se mettre.",
          "Alors je ne me mettrai plus à côté d'eux. De toute façon, ma lance était trop courte.",
        ],
      },
    },
  },
  {
    id: "hollow-armour",
    giverId: "tarn",
    turnInId: "tarn",
    requires: ["the-tail-that-swings"],
    level: 14,
    objectives: [
      {
        kind: "catch",
        speciesId: "gargoyleosaurus",
        mapId: "redcrag-badlands",
        count: 1,
      },
    ],
    reward: {
      xp: 680,
      money: 220,
      items: {
        "amber-lure": 2,
      },
    },
    text: {
      en: {
        title: "Hollow Armour",
        offer: [
          "There's a dead armoured one at the bottom of the gully, picked clean. I knocked one of its plates off with a stone, and it broke open. Hollow inside, like a dried gourd.",
          "The young hunters say that means the living ones are soft, and they're already sharpening spears.",
          "Before someone gets hurt finding out, tame me a living one. I want to put my hand on it.",
        ],
        accepted:
          "Low and wide, in the brush between the mesas. It won't run, so don't let that fool you.",
        summary:
          "Tarn broke open a plate from a dead armoured grazer and found it hollow, and the young hunters think the living ones are soft. Tame a Gargoyleosaurus in the Redcrag Badlands and bring it to Tarn.",
        reminder: "A living armoured one, from the brush between the mesas.",
        complete: [
          "Knock on it. Go on. ...Hard as the cliff.",
          "Hollow, but only inside. The outside is a shell of bone, and a shell is strong. That's how it can wear a whole hide of plates and still walk the hills all day.",
          "I'll tell the young ones. A hollow pot is still a pot: try putting a spear through one.",
        ],
      },
      fr: {
        title: "Une armure creuse",
        offer: [
          "Il y a une bête cuirassée morte au fond du ravin, nettoyée jusqu'à l'os. J'ai fait sauter une de ses plaques avec une pierre, et elle s'est cassée. Creuse dedans, comme une gourde séchée.",
          "Les jeunes chasseurs disent que ça veut dire que les vivantes sont molles, et ils aiguisent déjà leurs lances.",
          "Avant que quelqu'un se blesse pour le découvrir, apprivoise-m'en une vivante. Je veux poser la main dessus.",
        ],
        accepted:
          "Basse et large, dans les broussailles entre les mesas. Elle ne fuit pas, alors ne t'y trompe pas.",
        summary:
          "Tarn a cassé une plaque d'une bête cuirassée morte et l'a trouvée creuse, et les jeunes chasseurs croient que les vivantes sont molles. Apprivoise un Gargoyleosaurus dans les Redcrag Badlands et amène-le à Tarn.",
        reminder: "Une bête cuirassée vivante, des broussailles entre les mesas.",
        complete: [
          "Frappe dessus. Vas-y. ...Dur comme la falaise.",
          "Creuse, mais seulement dedans. Le dehors est une coque d'os, et une coque, c'est solide. C'est comme ça qu'elle peut porter tout un cuir de plaques et marcher dans les collines toute la journée.",
          "Je le dirai aux jeunes. Un pot creux reste un pot : essaie donc d'y passer une lance.",
        ],
      },
    },
  },
  {
    id: "the-crest-that-grows",
    giverId: "tarn",
    turnInId: "tarn",
    requires: ["hollow-armour"],
    level: 15,
    objectives: [
      {
        kind: "catch",
        speciesId: "pterodactylus",
        mapId: "redcrag-badlands",
        count: 1,
      },
    ],
    reward: {
      xp: 760,
      money: 250,
      items: {
        "horsetail-poultice": 1,
      },
    },
    text: {
      en: {
        title: "The Crest That Grows",
        offer: [
          "My sister and I have been arguing since we were children. She says the little fliers over the mesas have a crest on their heads. I say they don't.",
          "We've both watched them all our lives. One of us must be blind.",
          "Tame me one and settle it. Don't tell her I asked.",
        ],
        accepted: "They hang over the mesa tops in the morning and come down to the brush to feed.",
        summary:
          "Tarn has argued for years with a sister about whether the little fliers over the mesas have a crest. Tame a Pterodactylus in the Redcrag Badlands and bring it to Tarn.",
        reminder: "One of the little fliers, from the mesas.",
        complete: [
          "No crest. Ha! ...Wait. Look at that one, up on the ledge. That one has a crest. A soft one, like a comb of skin along the top of its head.",
          "Yours is young. The grown ones have the crest, and the young ones don't, and grow it later.",
          "So she was right, and I was right, and we were both watching different fliers for twenty summers. I'm not telling her.",
        ],
      },
      fr: {
        title: "La crête qui pousse",
        offer: [
          "Ma sœur et moi, on se dispute depuis qu'on est petits. Elle dit que les petits volants au-dessus des mesas ont une crête sur la tête. Moi, je dis que non.",
          "On les regarde tous les deux depuis toujours. L'un de nous doit être aveugle.",
          "Apprivoise-m'en un, et qu'on en finisse. Ne lui dis pas que je te l'ai demandé.",
        ],
        accepted:
          "Ils planent au-dessus des mesas le matin et descendent manger dans les broussailles.",
        summary:
          "Tarn se dispute depuis des années avec sa sœur pour savoir si les petits volants des mesas ont une crête. Apprivoise un Pterodactylus dans les Redcrag Badlands et amène-le à Tarn.",
        reminder: "Un des petits volants, des mesas.",
        complete: [
          "Pas de crête. Ha ! ...Attends. Regarde celui-là, sur la corniche. Lui, il en a une. Une crête molle, comme un peigne de peau sur le dessus de la tête.",
          "Le tien est jeune. Les adultes ont la crête, les jeunes n'en ont pas, elle leur pousse plus tard.",
          "Alors elle avait raison, j'avais raison, et on regardait des volants différents depuis vingt étés. Je ne lui dirai rien.",
        ],
      },
    },
  },
];

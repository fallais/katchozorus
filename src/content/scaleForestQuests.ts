import type { QuestContent } from "./questContent";

/**
 * Hollowlog's errands: wings with nothing to chase them, a black stone carried up through all the ages to someone who
 * burns peat, and a beast that had legs once and gave them back.
 */
export const SCALE_FOREST_QUESTS: readonly QuestContent[] = [
  {
    id: "nothing-chases-it",
    giverId: "lorn",
    turnInId: "lorn",
    requires: ["stings-in-the-litter"],
    level: 97,
    objectives: [{ kind: "catch", speciesId: "meganeura", mapId: "scale-forest", count: 1 }],
    reward: { xp: 20000, money: 4500, items: { "feather-amber-lure": 1 } },
    text: {
      en: {
        title: "Nothing Chases It",
        offer: [
          "I look up a lot, for the maps. There's only ever one kind of thing up there. Four wings, and each pair as wide as my two arms, nearly.",
          "It goes round and round the pools, low, all afternoon. In no hurry at all. Where I come from, anything that flies is always looking behind it.",
          "Can you get one down? I'd like to know how it lives. Nobody else is up there to ask.",
        ],
        accepted:
          "The Wing Pools, south-west. You'll hear it before you see it, like someone shaking out a hide.",
        summary:
          "Huge four-winged fliers have the air of the forest to themselves. Tame a Meganeura from the Wing Pools and bring it to Lorn, near Hollowlog.",
        reminder: "One of the great fliers, from the pools to the south-west.",
        complete: [
          "Listen to it! I can feel the wind off it from here. Look at the legs, all spikes, held out like a basket. It scoops things out of the air and eats without landing.",
          "And no bird. No leather-wing. Nothing on the whole of the world that flies, except its own kind and its dinner. It isn't slow because it's lazy. It's slow because nobody has ever chased it.",
          "I'll put it on the map. I'll write: \"Sky. Taken.\"",
        ],
      },
      fr: {
        title: "Rien ne le poursuit",
        offer: [
          "Je regarde souvent en l'air, pour les cartes. Il n'y a jamais qu'une seule sorte de chose, là-haut. Quatre ailes, et chaque paire presque aussi large que mes deux bras.",
          "Ça tourne au-dessus des mares, bas, tout l'après-midi. Sans se presser. Là d'où je viens, tout ce qui vole regarde toujours derrière soi.",
          "Tu pourrais en faire descendre un ? J'aimerais savoir comment il vit. Il n'y a personne d'autre là-haut à qui demander.",
        ],
        accepted:
          "Les Wing Pools, au sud-ouest. Tu l'entendras avant de le voir, comme quelqu'un qui secoue une peau.",
        summary:
          "D'immenses bêtes à quatre ailes ont l'air de la forêt pour elles seules. Apprivoise un Meganeura des Wing Pools et amène-le à Lorn, près de Hollowlog.",
        reminder: "Un des grands volants, des mares au sud-ouest.",
        complete: [
          "Écoute ça ! Je sens le vent de ses ailes d'ici. Regarde les pattes, pleines d'épines, tendues comme un panier. Il ramasse ses proies en l'air et mange sans se poser.",
          "Et pas un oiseau. Pas une aile de cuir. Rien au monde ne vole, à part les siens et son dîner. Il n'est pas lent par paresse. Il est lent parce que personne ne l'a jamais poursuivi.",
          "Je vais le mettre sur la carte. J'écrirai : « Ciel. Déjà pris. »",
        ],
      },
    },
  },
  {
    id: "old-sunlight",
    giverId: "oona",
    turnInId: "fenn",
    requires: ["stings-in-the-litter"],
    level: 97,
    objectives: [],
    reward: { xp: 19600, money: 4400, items: { "bloom-tonic": 2 } },
    text: {
      en: {
        title: "Old Sunlight",
        offer: [
          "Bram told me there's someone up above, a long way up, who cuts swamp into bricks and burns it. I like the sound of them.",
          "Look at this. Rusk brought it to me, from the wall of the stair, higher than my forest and lower than your giants. Black, light, and it leaves your hands dirty. Turn it over.",
          "You see the marks? Diamonds. I look at those diamonds every morning. That's one of my trees. Take it to your peat-cutter and ask if they know what they're cutting.",
        ],
        accepted: "Don't leave it near the fire. You'll see why.",
        summary:
          "Oona has a black stone with the bark of a scale tree printed on it. Take it to Fenn the peat-cutter at Peatlight, in Coalwater, in Beringia.",
        reminder: "Fenn, at Peatlight, in the hot swamp past the grey clay.",
        complete: [
          "Black, light, dirty... here, let me hold a corner of it in the fire. Ha! Look at that go! That's twice the heat of my best brick!",
          "And it's got bark on it. So it was a swamp too. Same as mine: things fell in, and nothing rotted. Only then it was buried, and squeezed, and left, for longer than I can think.",
          "So that's what my bank's doing. It isn't old swamp at all. It's young stone. I'll put some bricks aside for whoever comes next. They'll have to be patient.",
        ],
      },
      fr: {
        title: "Du vieux soleil",
        offer: [
          "Bram m'a parlé de quelqu'un, là-haut, très haut, qui découpe le marais en briques et le brûle. Ça me plaît bien.",
          "Regarde ça. Rusk me l'a rapporté du mur de l'escalier, plus haut que ma forêt et plus bas que tes géants. C'est noir, c'est léger, et ça salit les mains. Retourne-le.",
          "Tu vois les marques ? Des losanges. Je regarde ces losanges tous les matins. C'est un de mes arbres. Apporte-le à ton ami de la tourbe, et demande-lui s'il sait ce qu'il coupe.",
        ],
        accepted: "Ne le laisse pas près du feu. Tu verras pourquoi.",
        summary:
          "Oona a une pierre noire où l'écorce d'un arbre à écailles est imprimée. Apporte-la à Fenn, coupeur de tourbe, à Peatlight, dans Coalwater, en Beringia.",
        reminder: "Fenn, à Peatlight, dans le marais chaud après l'argile grise.",
        complete: [
          "Noir, léger, sale... attends, je mets un coin dans le feu. Ha ! Regarde comme ça part ! Deux fois la chaleur de ma meilleure brique !",
          "Et il y a de l'écorce dessus. Alors c'était un marais aussi. Comme le mien : des choses sont tombées dedans, et rien n'a pourri. Sauf qu'ensuite il a été enterré, écrasé, et laissé là, plus longtemps que je ne peux l'imaginer.",
          "Voilà donc ce que fait ma tourbière. Ce n'est pas du vieux marais. C'est de la jeune pierre. Je vais mettre quelques briques de côté pour ceux qui viendront après. Il leur faudra de la patience.",
        ],
      },
    },
  },
  {
    id: "gone-back",
    giverId: "oona",
    turnInId: "oona",
    requires: ["stings-in-the-litter"],
    level: 97,
    objectives: [{ kind: "catch", speciesId: "crassigyrinus", mapId: "scale-forest", count: 1 }],
    reward: { xp: 20000, money: 4500, items: { "new-grass-wrap": 1 } },
    text: {
      en: {
        title: "Gone Back",
        offer: [
          "You think it all went one way, don't you? Out of the water, up the bank, off into the trees, and never a look behind.",
          "Go and lie on your front by the Wing Pools at dusk. There's something in there as long as a bed, all mouth and eyes. It rolls over, and just for a moment you see its arms.",
          "Catch it and bring it to me. I want you to see those arms.",
        ],
        accepted: "The Wing Pools, south-west. Keep your own arms out of the water.",
        summary:
          "Something in the forest's black pools has arms that puzzle Oona. Tame a Crassigyrinus from the Wing Pools and bring it to Oona at Hollowlog.",
        reminder: "The big mouth, from the pools to the south-west.",
        complete: [
          "There. Lift it, look. Is that an arm? It's no longer than my finger, on a beast that could swallow a dog.",
          "Its grandmothers had good arms. They stood up on them. Then one of them looked at the land, and looked at the pool, and thought: no. The pool. And every child after that needed them a bit less.",
          "It didn't fail at anything. It's fat, it's fast, and nothing bothers it. There's no up and down to it, you know. Only places, and who fits them.",
        ],
      },
      fr: {
        title: "Le retour",
        offer: [
          "Tu crois que tout est allé dans un seul sens, hein ? Hors de l'eau, en haut de la berge, puis dans les arbres, sans un regard en arrière.",
          "Va t'allonger à plat ventre près des Wing Pools, au crépuscule. Il y a là-dedans quelque chose de long comme un lit, tout en gueule et en yeux. Ça se retourne, et un instant, on voit ses bras.",
          "Attrape-le et amène-le-moi. Je veux que tu voies ces bras.",
        ],
        accepted: "Les Wing Pools, au sud-ouest. Garde tes bras à toi hors de l'eau.",
        summary:
          "Dans les mares noires de la forêt, une bête a des bras qui intriguent Oona. Apprivoise un Crassigyrinus des Wing Pools et amène-le à Oona, à Hollowlog.",
        reminder: "La grande gueule, des mares au sud-ouest.",
        complete: [
          "Voilà. Soulève-le, regarde. C'est un bras, ça ? Pas plus long que mon doigt, sur une bête qui pourrait avaler un chien.",
          "Ses grands-mères avaient de bons bras. Elles se tenaient debout dessus. Puis l'une d'elles a regardé la terre, elle a regardé la mare, et elle s'est dit : non. La mare. Et chaque petit, après elle, en a eu un peu moins besoin.",
          "Il n'a rien raté du tout. Il est gras, il est rapide, et personne ne l'embête. Il n'y a pas de haut ni de bas là-dedans, tu sais. Seulement des endroits, et ceux qui s'y sentent bien.",
        ],
      },
    },
  },
];

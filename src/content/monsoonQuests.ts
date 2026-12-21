import type { QuestContent } from "./questContent";

/**
 * A side road in Rainmark: Ubo, who fishes with a digging stick since the pools dried, finds a
 * fish asleep in the mud, and stone burrows under it where others slept and never woke. When the
 * rain comes back he sets his traps again, and meets what the fen's old swimmers are built for.
 */
export const MONSOON_QUESTS: readonly QuestContent[] = [
  {
    id: "a-fish-that-breathes",
    giverId: "ubo",
    turnInId: "ubo",
    requires: ["late-rains"],
    level: 47,
    objectives: [{ kind: "catch", speciesId: "ceratodus", mapId: "monsoon-fens", count: 1 }],
    reward: { xp: 3900, money: 820, items: {} },
    text: {
      en: {
        title: "A Fish That Breathes",
        offer: [
          "I told you I fish with a digging stick now. I wasn't joking. Look in this pot.",
          "I dug it out of the Packed Pool yesterday, two arms down in the dry mud: a fish, curled up in a case of its own dried slime, with a little hole going up to the air. Still alive.",
          "There are more of them, I'm sure. Get me one that's awake, from the wet mud of the pool, so I can see how it does it.",
        ],
        accepted:
          "The Packed Pool, west of the village, where the flat-heads lay. Look for a fish with a mouth like a beak.",
        summary:
          "Ubo dug a living fish out of the dry mud, curled in a case of dried slime. Tame a Ceratodus at the Packed Pool, west of Rainmark, and bring it to Ubo.",
        reminder: "A lungfish, from the wet mud of the Packed Pool.",
        complete: [
          "There, see it come up and gulp? It breathes air, like you and me. The gill-fish die when the pools dry. This one doesn't need the water to breathe.",
          "When the mud goes hard, it digs down, wraps itself up, keeps a hole open for air, and sleeps until the rain. For months, maybe.",
          "My father said the fish fall out of the sky with the first storm. They don't. They were under our feet the whole time.",
        ],
      },
      fr: {
        title: "Un poisson qui respire",
        offer: [
          "Je t'ai dit que je pêchais avec un bâton à fouir. Je ne plaisantais pas. Regarde dans ce pot.",
          "Je l'ai sorti de la mare Tassée hier, à deux bras de profondeur dans la boue sèche : un poisson, roulé dans un étui de sa propre bave séchée, avec un petit trou qui remonte vers l'air. Encore vivant.",
          "Il y en a d'autres, j'en suis sûr. Trouve-m'en un réveillé, dans la boue mouillée de la mare, que je voie comment il fait.",
        ],
        accepted:
          "La mare Tassée, à l'ouest du village, là où étaient les têtes-plates. Cherche un poisson avec une bouche comme un bec.",
        summary:
          "Ubo a sorti un poisson vivant de la boue sèche, roulé dans un étui de bave séchée. Apprivoise un Ceratodus à la mare Tassée, à l'ouest de Rainmark, et amène-le à Ubo.",
        reminder: "Un poisson à poumons, de la boue mouillée de la mare Tassée.",
        complete: [
          "Là, tu le vois remonter et avaler une goulée ? Il respire l'air, comme toi et moi. Les poissons à branchies meurent quand les mares sèchent. Lui, il n'a pas besoin de l'eau pour respirer.",
          "Quand la boue durcit, il s'enfonce, s'enroule, garde un trou ouvert pour l'air, et dort jusqu'à la pluie. Des mois, peut-être.",
          "Mon père disait que les poissons tombent du ciel avec le premier orage. C'est faux. Ils étaient sous nos pieds depuis le début.",
        ],
      },
    },
  },
  {
    id: "stone-burrows",
    giverId: "ubo",
    turnInId: "ubo",
    requires: ["a-fish-that-breathes"],
    level: 48,
    objectives: [{ kind: "visit", mapId: "monsoon-fens", area: "Cracked Pool", count: 1 }],
    reward: { xp: 4200, money: 880, items: { "horsetail-poultice": 3 } },
    text: {
      en: {
        title: "Stone Burrows",
        offer: [
          "I went to dig at the Cracked Pool too. Further down, where the old mud has turned to stone, there are tubes. Stone tubes as long as my arm, standing straight up.",
          "I broke one open. There was a fish inside. Only its bones, curled the same way as the one in my pot.",
          "Go and look at them for me. I don't want to be the only one who's seen it.",
        ],
        accepted: "The Cracked Pool, south of the reeds. Where the cracks go deepest, look down.",
        summary:
          "Ubo has found stone tubes standing in the old mud under the Cracked Pool, each with a fish's bones curled inside. Look at them at the Cracked Pool, then go back to Ubo.",
        reminder: "The stone tubes under the Cracked Pool. Look at them, then tell me.",
        complete: [
          "Dozens of them? Packed together, all the way down, layer under layer?",
          "Then it has gone like this here since before anyone. A dry year, the fish go down to sleep, and most of them wake when the rain comes. Some don't, and the mud keeps them.",
          "I'm putting back the ones I dug up, every one, with a reed to breathe through. I'll catch crayfish till the rain comes. Here, take these. I won't need them.",
        ],
      },
      fr: {
        title: "Des terriers de pierre",
        offer: [
          "Je suis allé creuser à la mare Craquelée aussi. Plus bas, là où la vieille boue est devenue pierre, il y a des tubes. Des tubes de pierre longs comme mon bras, tout droits.",
          "J'en ai cassé un. Il y avait un poisson dedans. Rien que ses os, roulés de la même façon que celui de mon pot.",
          "Va les voir pour moi. Je ne veux pas être le seul à les avoir vus.",
        ],
        accepted:
          "La mare Craquelée, au sud des roseaux. Là où les fentes sont les plus profondes, regarde en bas.",
        summary:
          "Ubo a trouvé des tubes de pierre plantés dans la vieille boue sous la mare Craquelée, chacun avec les os d'un poisson roulés dedans. Va les voir à la mare Craquelée, puis retourne voir Ubo.",
        reminder: "Les tubes de pierre sous la mare Craquelée. Regarde-les, puis raconte-moi.",
        complete: [
          "Des dizaines ? Serrés les uns contre les autres, jusqu'en bas, couche sous couche ?",
          "Alors ça se passe comme ça ici depuis avant tout le monde. Une année sèche, les poissons descendent dormir, et la plupart se réveillent quand la pluie vient. Certains non, et la boue les garde.",
          "Je remets ceux que j'ai déterrés, tous, avec un roseau pour respirer. Je pêcherai des écrevisses jusqu'à la pluie. Tiens, prends ça. Je n'en aurai pas besoin.",
        ],
      },
    },
  },
  {
    id: "a-head-like-a-spearhead",
    giverId: "ubo",
    turnInId: "ubo",
    requires: ["stone-burrows"],
    level: 48,
    objectives: [
      {
        kind: "catch",
        speciesId: "diplocaulus",
        mapId: "monsoon-fens",
        count: 1,
      },
    ],
    reward: {
      xp: 4200,
      money: 880,
      items: {
        "horsetail-poultice": 2,
      },
    },
    text: {
      en: {
        title: "A Head Like a Spearhead",
        offer: [
          "The rain's coming back to the pools, and the fish with it, so I've set my traps again. Reed cones: in at the wide end, and no way out through the narrow one.",
          "This morning something was stuck in the mouth of a trap. It couldn't get in and couldn't back out. Its head was wider than its whole body, swept back at the corners like a spearhead.",
          "It wriggled free before I could look properly. Tame me one, will you? I'd like to know what my traps are up against.",
        ],
        accepted:
          "In the pools that have water again. Look for a flat head with horns at its corners.",
        summary:
          "A creature with a head like a spearhead got stuck in the mouth of Ubo's fish trap. Tame a Diplocaulus in Monsoon Fens and bring it to Ubo.",
        reminder: "The one with the wide head. In the pools that have filled again.",
        complete: [
          "Look at it. Nothing in the fen could swallow that head, and it knows it. It doesn't even hide.",
          "And watch it swim: it tips the head up and rises, like a leaf on the wind, then tips it down to sink. The head steers it.",
          "I'll weave the mouths of my traps rounder. The fish get in, and the spearheads stay outside.",
        ],
      },
      fr: {
        title: "Une tête en fer de lance",
        offer: [
          "La pluie revient dans les mares, et les poissons avec, alors j'ai reposé mes nasses. Des cônes de roseau : on entre par le grand bout, et on ne ressort pas par le petit.",
          "Ce matin, quelque chose était coincé dans l'entrée d'une nasse. Ça ne pouvait ni entrer, ni reculer. Sa tête était plus large que tout son corps, avec les coins tirés en arrière comme un fer de lance.",
          "Il s'est dégagé avant que j'aie pu bien regarder. Tu m'en apprivoises un ? J'aimerais savoir contre quoi mes nasses se battent.",
        ],
        accepted:
          "Dans les mares qui ont retrouvé de l'eau. Cherche une tête plate avec des cornes aux coins.",
        summary:
          "Une créature à la tête en fer de lance s'est coincée dans l'entrée d'une nasse d'Ubo. Apprivoise un Diplocaulus à Monsoon Fens et amène-le à Ubo.",
        reminder: "Celui à la tête large. Dans les mares qui se sont remplies.",
        complete: [
          "Regarde-le. Rien dans le marais ne pourrait avaler cette tête, et il le sait. Il ne se cache même pas.",
          "Et regarde-le nager : il lève la tête et il monte, comme une feuille dans le vent, puis il la baisse et il descend. C'est sa tête qui le dirige.",
          "Je tresserai l'entrée de mes nasses plus ronde. Les poissons entreront, et les fers de lance resteront dehors.",
        ],
      },
    },
  },
  {
    id: "the-mouth-that-opens-up",
    giverId: "ubo",
    turnInId: "ubo",
    requires: ["a-head-like-a-spearhead"],
    level: 49,
    objectives: [
      {
        kind: "catch",
        speciesId: "gerrothorax",
        mapId: "monsoon-fens",
        count: 1,
      },
    ],
    reward: {
      xp: 4300,
      money: 900,
      items: {
        "cone-flower-nectar": 2,
      },
    },
    text: {
      en: {
        title: "The Mouth That Opens Up",
        offer: [
          "I stepped on a stone in the packed pool, and the stone opened its mouth.",
          "Flat as a plate, the colour of mud, with red frills behind its head. And when it opened, it didn't drop its jaw like a fish. The whole top of its head lifted.",
          "I didn't believe it either. Tame one at the packed pool, and I'll show you.",
        ],
        accepted:
          "The packed pool, where the fish crowded in. Watch where you put your feet. Or don't, and you'll find one sooner.",
        summary:
          "Ubo stepped on a flat creature that opened its mouth by lifting the top of its head. Tame a Gerrothorax at the Packed Pool in Monsoon Fens and bring it to Ubo.",
        reminder: "A flat one, from the packed pool. It looks like a stone until it doesn't.",
        complete: [
          "Watch. It lies flat on the bottom and lets the fish swim over it. Then the head tips up, the water rushes in, and the fish with it.",
          "It can't drop its jaw: it's lying on it. So it lifts everything else instead.",
          "And those red frills are gills, like a tadpole's. It keeps them all its life. Some creatures never quite leave the water, do they?",
        ],
      },
      fr: {
        title: "La bouche qui s'ouvre par le haut",
        offer: [
          "J'ai marché sur une pierre dans la mare bondée, et la pierre a ouvert la bouche.",
          "Plate comme une assiette, couleur de boue, avec des franges rouges derrière la tête. Et quand elle s'est ouverte, elle n'a pas baissé la mâchoire comme un poisson. C'est tout le dessus de la tête qui s'est levé.",
          "Moi non plus, je n'y croyais pas. Apprivoises-en une à la mare bondée, et je te montrerai.",
        ],
        accepted:
          "La mare bondée, là où les poissons se sont entassés. Fais attention où tu mets les pieds. Ou pas : tu en trouveras une plus vite.",
        summary:
          "Ubo a marché sur une créature plate qui ouvre la bouche en levant le dessus de sa tête. Apprivoise un Gerrothorax au Packed Pool de Monsoon Fens et amène-le à Ubo.",
        reminder:
          "Une plate, de la mare bondée. On dirait une pierre, jusqu'à ce que ça n'en soit plus une.",
        complete: [
          "Regarde. Elle se couche à plat au fond et laisse les poissons passer au-dessus. Puis la tête bascule vers le haut, l'eau s'engouffre, et les poissons avec.",
          "Elle ne peut pas baisser la mâchoire : elle est couchée dessus. Alors elle lève tout le reste.",
          "Et ces franges rouges, ce sont des branchies, comme celles d'un têtard. Elle les garde toute sa vie. Il y a des créatures qui ne quittent jamais tout à fait l'eau, hein ?",
        ],
      },
    },
  },
  {
    id: "the-folded-tooth",
    giverId: "ubo",
    turnInId: "ubo",
    requires: ["the-mouth-that-opens-up"],
    level: 50,
    objectives: [
      {
        kind: "catch",
        speciesId: "eryops",
        mapId: "monsoon-fens",
        count: 1,
      },
    ],
    reward: {
      xp: 4500,
      money: 950,
      items: {
        "emberroot-tonic": 2,
      },
    },
    text: {
      en: {
        title: "The Folded Tooth",
        offer: [
          "Digging for sleeping fish, I turned up a tooth. Broken, and as long as my thumb. Look at the broken end.",
          "Inside, it's folded. Layer on layer, like the edge of a leaf crumpled in your fist.",
          "Kiri says the heavy beasts on the banks have teeth like that, the ones that sun themselves and slide in when you come close. Tame one, and we'll see if this is its tooth.",
        ],
        accepted:
          "On the banks between the pools. They're slow on land, but don't get between one and the water.",
        summary:
          "Ubo dug up a broken tooth whose inside is folded like a crumpled leaf. Tame an Eryops in Monsoon Fens and bring it to Ubo.",
        reminder: "One of the heavy ones that bask on the banks.",
        complete: [
          "Open wide... Yes. Every tooth in that mouth is folded inside the same way.",
          "The folds hold the tooth fast in the jaw, so it can grip a thrashing fish and not snap. A tooth like that lasts.",
          "Heavy legs for the bank, a wide mouth for the pool, and teeth that don't break. It isn't the fastest thing in the fen. It doesn't need to be.",
        ],
      },
      fr: {
        title: "La dent pliée",
        offer: [
          "En creusant pour trouver des poissons endormis, j'ai déterré une dent. Cassée, et longue comme mon pouce. Regarde le bout cassé.",
          "Dedans, elle est pliée. Couche sur couche, comme le bord d'une feuille froissée dans le poing.",
          "Kiri dit que les grosses bêtes des berges ont des dents comme ça, celles qui se chauffent au soleil et glissent à l'eau quand on approche. Apprivoises-en une, et on verra si c'est sa dent.",
        ],
        accepted:
          "Sur les berges entre les mares. Elles sont lentes sur la terre, mais ne te mets pas entre l'une d'elles et l'eau.",
        summary:
          "Ubo a déterré une dent cassée dont l'intérieur est plié comme une feuille froissée. Apprivoise un Eryops à Monsoon Fens et amène-le à Ubo.",
        reminder: "Une des lourdes qui se chauffent sur les berges.",
        complete: [
          "Ouvre grand... Oui. Chaque dent de cette gueule est pliée dedans de la même façon.",
          "Les plis tiennent la dent bien serrée dans la mâchoire, pour qu'elle garde un poisson qui se débat sans casser. Une dent pareille, ça dure.",
          "De grosses pattes pour la berge, une large gueule pour la mare, et des dents qui ne cassent pas. Ce n'est pas la bête la plus rapide du marais. Elle n'en a pas besoin.",
        ],
      },
    },
  },
];

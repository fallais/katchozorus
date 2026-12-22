import type { QuestContent } from "./questContent";

/**
 * Firstbloom's errands: a fisher on the river finds who robs his traps, a child proves a bird has
 * four wings, a herder finds one young creature minding thirty-four and then loses one of them, and
 * something brighter than a flower opens in the canopy.
 */
export const WEALDWOOD_QUESTS: readonly QuestContent[] = [
  {
    id: "fish-in-the-claws",
    giverId: "kobi",
    turnInId: "kobi",
    requires: ["up-the-river"],
    level: 63,
    objectives: [{ kind: "catch", speciesId: "baryonyx", mapId: "wealdwood", count: 1 }],
    reward: { xp: 6800, money: 1400, items: { "rainbow-lure": 2 } },
    text: {
      en: {
        title: "Fish in the Claws",
        offer: [
          "Something's taking fish out of my traps on the far bank. Not a bird: the prints are three-toed and as long as my arm, and it leaves the heads.",
          "Over the ford, in the reeds, there's a hunter with a snout like a crocodile's and a great hooked claw on each thumb. It gaffs the fish right out of the water. Catch me one, so I know who I'm sharing the river with.",
        ],
        accepted: "Across the ford south of the palisade, and along the reeds on the far bank.",
        summary:
          "Something is robbing Kobi's fish traps on the river's far bank. Tame a Baryonyx on the Fishing Banks of the Wealdwood and bring it to Kobi, by the ford.",
        reminder: "The hook-clawed fisher, in the reeds across the ford.",
        complete: [
          "Look at that snout: narrow, full of teeth like fish hooks, and the nostrils set far back, so it can push its face into the water and still breathe. And that thumb claw: a gaff.",
          "Fish, mostly, I'd say. But it's not fussy. I found the bones of a grazer's calf in its leavings once.",
        ],
      },
      fr: {
        title: "Du poisson dans les griffes",
        offer: [
          "Quelque chose vide mes nasses sur l'autre rive. Pas un oiseau : les empreintes ont trois doigts et sont aussi longues que mon bras, et il laisse les têtes.",
          "Après le gué, dans les roseaux, il y a un chasseur au museau de crocodile, avec une grande griffe crochue à chaque pouce. Il gaffe les poissons hors de l'eau. Attrape-m'en un, que je sache avec qui je partage la rivière.",
        ],
        accepted: "Traverse le gué au sud de la palissade, et longe les roseaux sur l'autre rive.",
        summary:
          "Quelque chose pille les nasses de Kobi sur l'autre rive. Apprivoise un Baryonyx sur les Fishing Banks du Wealdwood et rapporte-le à Kobi, près du gué.",
        reminder: "Le pêcheur à griffe crochue, dans les roseaux après le gué.",
        complete: [
          "Regarde-moi ce museau : étroit, plein de dents comme des hameçons, et les narines placées loin en arrière, pour mettre la tête sous l'eau et respirer quand même. Et cette griffe au pouce : une gaffe.",
          "Du poisson, surtout, je dirais. Mais il n'est pas difficile. Un jour, j'ai trouvé les os d'un petit de brouteur dans ce qu'il avait laissé.",
        ],
      },
    },
  },
  {
    id: "four-wings",
    giverId: "pip",
    turnInId: "pip",
    requires: ["up-the-river"],
    level: 64,
    objectives: [{ kind: "catch", speciesId: "microraptor", mapId: "wealdwood", count: 1 }],
    reward: { xp: 7000, money: 1500, items: { "lily-root-broth": 2 } },
    text: {
      en: {
        title: "Four Wings",
        offer: [
          "There's a bird in the canopy with four wings! Two on its arms and two on its legs! Nobody believes me.",
          "Catch one! Then they'll have to.",
        ],
        accepted:
          "Up in the big trees north-east of the palisade. They glide from trunk to trunk. Look up!",
        summary:
          "Pip says there's a bird with four wings in the canopy, and nobody believes it. Tame a Microraptor in the Feather Canopy and bring it to Pip.",
        reminder: "A four-winged one, from the canopy. Then they'll believe me.",
        complete: [
          "See? SEE? Feathers on its legs, long ones, all the way down. Four wings!",
          "And look how it shines in the light: not just black, blue-black, like oil on water. Like a crow's back.",
          "I'm going to show everyone. Twice.",
        ],
      },
      fr: {
        title: "Quatre ailes",
        offer: [
          "Il y a un oiseau dans la canopée avec quatre ailes ! Deux aux bras et deux aux jambes ! Personne ne me croit.",
          "Attrape-en un ! Ils seront bien obligés.",
        ],
        accepted:
          "Dans les grands arbres au nord-est de la palissade. Ils planent d'un tronc à l'autre. Regarde en l'air !",
        summary:
          "Pip affirme qu'il y a un oiseau à quatre ailes dans la canopée, et personne ne le croit. Apprivoise un Microraptor dans la Feather Canopy et rapporte-le à Pip.",
        reminder: "Un à quatre ailes, de la canopée. Comme ça, ils me croiront.",
        complete: [
          "Tu vois ? TU VOIS ? Des plumes sur les jambes, des longues, jusqu'en bas. Quatre ailes !",
          "Et regarde comme il brille à la lumière : pas juste noir, noir bleuté, comme de l'huile sur l'eau. Comme le dos d'un corbeau.",
          "Je vais le montrer à tout le monde. Deux fois.",
        ],
      },
    },
  },
  {
    id: "the-nest-of-thirty-four",
    giverId: "mabe",
    turnInId: "mabe",
    requires: ["where-the-flowers-begin"],
    level: 64,
    objectives: [{ kind: "show", speciesId: "psittacosaurus", count: 1 }],
    reward: { xp: 7000, money: 1500, items: { "magnolia-salve": 2 } },
    text: {
      en: {
        title: "The Nest of Thirty-Four",
        offer: [
          "Under the bank at the edge of the glade I found a nest dug into the earth, with thirty-four little parrot-beaks packed in it and one bigger one curled round them all. Thirty-four! Nobody lays thirty-four.",
          "Bring me a grown one, tame. Let's see if they're all as soft-hearted as that.",
        ],
        accepted:
          "They're all over the forest floor. You'll hear them before you see them: they chatter.",
        summary:
          "Mabe found a nest of 34 young Psittacosaurus with one older one curled round them. Tame a Psittacosaurus and show it to Mabe, at the edge of the Iguanodon Glade.",
        reminder: "A parrot-beak, tame. Any of them will do.",
        complete: [
          "It lets me pick it up, look. And the bristles all along the top of its tail, like a brush.",
          "Thirty-four can't all be one mother's. Maybe the mothers leave their young with one older minder while they feed, the way we leave ours with the old ones.",
          "Dark on the back and pale underneath, too, so it's hard to see in the shade. Clever little thing.",
        ],
      },
      fr: {
        title: "Le nid des trente-quatre",
        offer: [
          "Sous le talus, au bord de la clairière, j'ai trouvé un nid creusé dans la terre, avec trente-quatre petits becs-de-perroquet entassés dedans et un plus grand enroulé autour de tous. Trente-quatre ! Personne ne pond trente-quatre œufs.",
          "Amène-m'en un adulte, apprivoisé. Voyons s'ils ont tous le cœur aussi tendre.",
        ],
        accepted:
          "Il y en a partout sur le sol de la forêt. Tu les entendras avant de les voir : ils jacassent.",
        summary:
          "Mabe a trouvé un nid de 34 jeunes Psittacosaurus avec un plus âgé enroulé autour d'eux. Apprivoise un Psittacosaurus et montre-le à Mabe, au bord de l'Iguanodon Glade.",
        reminder: "Un bec-de-perroquet, apprivoisé. N'importe lequel.",
        complete: [
          "Il se laisse prendre, regarde. Et ces soies tout le long du dessus de sa queue, comme une brosse.",
          "Trente-quatre, ça ne peut pas être d'une seule mère. Peut-être que les mères laissent leurs petits à un plus âgé pendant qu'elles mangent, comme nous on laisse les nôtres aux anciens.",
          "Sombre sur le dos et clair dessous, en plus, pour qu'on le voie mal à l'ombre. Malin, le petit.",
        ],
      },
    },
  },
  {
    id: "thirty-three",
    giverId: "mabe",
    turnInId: "mabe",
    requires: ["the-nest-of-thirty-four"],
    level: 65,
    objectives: [
      {
        kind: "defeat",
        speciesId: "repenomamus",
        mapId: "wealdwood",
        count: 3,
      },
    ],
    reward: {
      xp: 7400,
      money: 1600,
      items: {
        "magnolia-salve": 2,
      },
    },
    text: {
      en: {
        title: "Thirty-Three",
        offer: [
          "I went back to count the little parrot-beaks. I always count. Thirty-three.",
          "There were prints by the bank, five toes, low to the ground. Not a sickle-claw. And a tuft of hair. Hair! I've only ever seen hair on things that hide from the big ones.",
          "Whatever it is, it knows where the nest is now. Drive a few of them off for me. I'll sit here tonight with a stick.",
        ],
        accepted:
          "On the forest floor, round the glade. Look down, not up. It's no bigger than a dog and it doesn't back away.",
        summary:
          "Something with hair and five toes took a young Psittacosaurus from Mabe's nest. Beat 3 Repenomamus in the Wealdwood, then return to Mabe by the Iguanodon Glade.",
        reminder: "Three of the hairy ones, round the glade. I'm still counting.",
        complete: [
          "Thirty-three. Still thirty-three. Thank you.",
          "One of them came right past me in the night. I had the stick up. Then I saw she had four of her own behind her, all holding on to each other's tails.",
          "So the furry things aren't only what gets eaten. I'd had that wrong all my life. I put the stick down. But I moved the nest closer to my hut.",
        ],
      },
      fr: {
        title: "Trente-trois",
        offer: [
          "J'ai recompté les petits becs-de-perroquet. Je recompte toujours. Trente-trois.",
          "Il y avait des empreintes près du talus, cinq doigts, au ras du sol. Pas une griffe-faucille. Et une touffe de poils. Des poils ! Je n'en ai jamais vu que sur des bêtes qui se cachent des grosses.",
          "Quoi que ce soit, ça sait où est le nid, maintenant. Chasse-m'en quelques-uns. Cette nuit, je reste ici avec un bâton.",
        ],
        accepted:
          "Au sol, autour de la clairière. Regarde en bas, pas en l'air. Ce n'est pas plus gros qu'un chien, et ça ne recule pas.",
        summary:
          "Une bête à poils et à cinq doigts a pris un jeune Psittacosaurus dans le nid de Mabe. Bats 3 Repenomamus dans le Wealdwood, puis retourne voir Mabe près de l'Iguanodon Glade.",
        reminder: "Trois des poilus, autour de la clairière. Je compte toujours.",
        complete: [
          "Trente-trois. Toujours trente-trois. Merci.",
          "Il y en a une qui est passée juste devant moi cette nuit. J'avais levé le bâton. Et puis j'ai vu ses quatre petits derrière elle, chacun accroché à la queue du précédent.",
          "Alors les bêtes à poils ne sont pas seulement celles qu'on mange. J'ai eu tort là-dessus toute ma vie. J'ai baissé le bâton. Mais j'ai rapproché le nid de ma hutte.",
        ],
      },
    },
  },
  {
    id: "a-sail-in-the-branches",
    giverId: "ivi",
    turnInId: "ivi",
    requires: ["where-the-flowers-begin"],
    level: 65,
    objectives: [
      {
        kind: "show",
        speciesId: "tupandactylus",
        count: 1,
      },
    ],
    reward: {
      xp: 7300,
      money: 1600,
      items: {
        "lily-root-broth": 2,
      },
    },
    text: {
      en: {
        title: "A Sail in the Branches",
        offer: [
          "Sit. Look up, past the third branch. No, it's gone. Every evening, when the light comes in low, something opens up there. Orange, wide as a door. I took it for a flower.",
          "I have known this tree for sixty years, and it does not grow a flower like that.",
          "Pip tells me it has a beak. Will you bring it down where an old woman can see it?",
        ],
        accepted:
          "High in the canopy, north-east of the palisade. It shows itself when the sun is behind it.",
        summary:
          "Something as bright as a flower opens in Firstbloom's canopy every evening. Tame a Tupandactylus and show it to Ivi, under the flowering tree.",
        reminder:
          "The bright one from the canopy. I'm in no hurry. I've waited sixty years for less.",
        complete: [
          "Ah. It's a sail. A beast with a sail on its face, and it turns it to the sun so that everyone will look.",
          "A flower does just the same. Colour, held up where it can be seen, and it means: come here. The flower says it to the beetles. I wonder who this one says it to.",
          "See, it has fruit pulp on its beak, and seeds on its chin. It'll drop them somewhere I will never walk. So it is a gardener too. Let it go back up. I like to have it there in the evenings.",
        ],
      },
      fr: {
        title: "Une voile dans les branches",
        offer: [
          "Assieds-toi. Regarde là-haut, après la troisième branche. Non, c'est parti. Chaque soir, quand la lumière est basse, quelque chose s'ouvre là. Orange, large comme une porte. Je croyais que c'était une fleur.",
          "Je connais cet arbre depuis soixante ans, et il ne fait pas de fleur comme ça.",
          "Pip me dit que ça a un bec. Veux-tu le faire descendre, qu'une vieille femme puisse le voir ?",
        ],
        accepted:
          "Tout en haut de la canopée, au nord-est de la palissade. Il se montre quand le soleil est derrière lui.",
        summary:
          "Chaque soir, quelque chose d'aussi vif qu'une fleur s'ouvre dans la canopée de Firstbloom. Apprivoise un Tupandactylus et montre-le à Ivi, sous l'arbre en fleurs.",
        reminder:
          "Celui qui brille, dans la canopée. Je ne suis pas pressée. J'ai attendu soixante ans pour moins que ça.",
        complete: [
          "Ah. C'est une voile. Une bête avec une voile sur la figure, qui la tourne vers le soleil pour que tout le monde regarde.",
          "Une fleur fait exactement pareil. De la couleur, tenue bien haut, et ça veut dire : viens. La fleur le dit aux scarabées. Je me demande à qui celui-là le dit.",
          "Tu vois, il a de la pulpe de fruit sur le bec, et des graines au menton. Il les laissera tomber là où je ne marcherai jamais. Alors il est jardinier, lui aussi. Laisse-le remonter. J'aime bien l'avoir là-haut, le soir.",
        ],
      },
    },
  },
];

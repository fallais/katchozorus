import type { QuestContent } from "./questContent";

/**
 * Firstbloom's errands: a fisher on the river finds who robs his traps, a child proves a bird has
 * four wings, and a herder finds one young creature minding thirty-four.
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
];

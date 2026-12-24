import type { QuestContent } from "./questContent";

/**
 * Mary of Redfold has an air in her head, learned with a friend who has gone north, and a split
 * pipe in her hands. A new one is bored from a flier's wing bone, and the air is played where it
 * always was: at the water holes, at dusk, where the little fliers whistle back.
 */
export const PIPE_QUESTS: readonly QuestContent[] = [
  {
    id: "the-split-pipe",
    giverId: "mary",
    turnInId: "pesa",
    requires: ["a-road-older-than-songs"],
    level: 48,
    objectives: [],
    reward: { xp: 3500, money: 0, items: { "hollow-wing-bone": 1 } },
    text: {
      en: {
        title: "The Split Pipe",
        offer: [
          "You've come a long way to stand in Redfold's dust. Sit, if you like. I'm Mary. I'd play you something, but look.",
          "My pipe. It split from end to end last dry season. My friend Sevan and I learned an old air on it when we were girls, and played it at the water holes every dusk, until the little fliers whistled back. She went north with the herd. I have the air in my head, and nothing to play it on.",
          "A pipe like this is the long bone of a flier's wing, and I would never take one from the fliers that drink here. The reef-gatherers of Stilthaven find drowned ones under their stilts, though. Will you ask Pesa for a wing bone? A whole one, without a crack.",
        ],
        accepted:
          "North to the Fens, then east to the warm sea. Stilthaven stands in the water; you can't miss it.",
        summary:
          "Mary of Redfold has an old air in her head and a split pipe in her hands. A new pipe needs a flier's wing bone. Ask Pesa at Stilthaven, in the Tethys Shallows.",
        reminder: "Pesa, at Stilthaven, on the warm sea. A wing bone, whole.",
        complete: [
          "A wing bone? For a pipe? We pull them out of the nets every moon and throw them back.",
          "The little fliers fish off our ladders, and now and then one misjudges a wave. Here, this one is dry. It's the long bone, from the finger that holds the wing.",
          "Look down the end of it. Hollow, and the wall no thicker than a shell. And see the little struts across the inside, like the braces under our huts? That's why it doesn't snap.",
          "Light enough to fly with. I suppose that's light enough to sing with.",
        ],
      },
      fr: {
        title: "La flûte fendue",
        offer: [
          "Tu as fait une longue route pour venir te tenir dans la poussière de Redfold. Assieds-toi, si tu veux. Je suis Mary. Je te jouerais bien quelque chose, mais regarde.",
          "Ma flûte. Elle s'est fendue d'un bout à l'autre à la dernière saison sèche. Mon amie Sevan et moi, on a appris un vieil air dessus quand on était petites, et on le jouait aux points d'eau chaque soir, jusqu'à ce que les petits volants sifflent en retour. Elle est partie au nord avec le troupeau. J'ai l'air dans la tête, et rien pour le jouer.",
          "Une flûte comme celle-ci, c'est l'os long d'une aile de volant, et jamais je n'en prendrais un aux volants qui boivent ici. Mais ceux qui cueillent le récif, à Stilthaven, en trouvent des noyés sous leurs pilotis. Tu veux bien demander un os d'aile à Pesa ? Un os entier, sans fêlure.",
        ],
        accepted:
          "Au nord jusqu'aux marais, puis à l'est jusqu'à la mer chaude. Stilthaven se tient dans l'eau, tu ne peux pas le manquer.",
        summary:
          "Mary, de Redfold, a un vieil air dans la tête et une flûte fendue dans les mains. Pour une nouvelle flûte, il faut un os d'aile de volant. Demande à Pesa, à Stilthaven, à Tethys Shallows.",
        reminder: "Pesa, à Stilthaven, sur la mer chaude. Un os d'aile, entier.",
        complete: [
          "Un os d'aile ? Pour une flûte ? On en sort des filets à chaque lune, et on les rejette.",
          "Les petits volants pêchent depuis nos échelles, et de temps en temps l'un d'eux juge mal une vague. Tiens, celui-ci est sec. C'est l'os long, celui du doigt qui porte l'aile.",
          "Regarde par le bout. Creux, et la paroi pas plus épaisse qu'une coquille. Et tu vois les petits étais en travers, au-dedans, comme les croisillons sous nos huttes ? C'est pour ça qu'il ne casse pas.",
          "Assez léger pour voler. J'imagine que c'est assez léger pour chanter.",
        ],
      },
    },
  },
  {
    id: "seven-holes",
    giverId: "mary",
    turnInId: "mary",
    requires: ["the-split-pipe"],
    level: 46,
    objectives: [
      { kind: "deliver", itemId: "hollow-wing-bone", count: 1 },
      { kind: "deliver", itemId: "flint", count: 2 },
    ],
    reward: { xp: 3600, money: 0, items: { "bone-pipe": 1 } },
    text: {
      en: {
        title: "Seven Holes",
        offer: [
          "Is that it? Let me see. Oh, it's a good one. Hold it to your ear: you can hear the air moving in it already.",
          "Now it needs holes, and a bone this thin cracks if you so much as look at it hard. I bore them with a flint point, turning, never pushing. I've worn my last point round.",
          "There's flint in the red rock where the mesas meet the flat. Bring me two good pieces with the bone, and I'll show you how a wing learns to sing.",
        ],
        accepted:
          "Look along the foot of the mesas. The flint sits in the rock like eggs in a nest.",
        summary:
          "Mary bores her pipes with flint points, and hers are worn out. Bring her the Hollow Wing Bone and 2 Flint. Flint nodules sit beside the mesas of the Redbed Flats.",
        reminder: "The wing bone, and two pieces of flint from the foot of the mesas.",
        complete: [
          "Good flint. Sit down; this takes as long as it takes.",
          "Turn, and turn, and blow the dust out. Seven holes. I measure with my own fingers, the way Sevan and I did the first time. We got it wrong twice.",
          "The plug for the mouth is a sliver of tusk. The tusked herd chips them digging in the mud at the water holes, and I've kept this one since I was small.",
          "There. Listen... Yes. That's the voice. A little brighter than the old one, that's all.",
        ],
      },
      fr: {
        title: "Sept trous",
        offer: [
          "C'est lui ? Fais voir. Oh, il est beau. Porte-le à ton oreille : on entend déjà l'air bouger dedans.",
          "Maintenant il lui faut des trous, et un os aussi fin se fend rien qu'à le regarder de travers. Je les perce avec une pointe de silex, en tournant, sans jamais appuyer. Ma dernière pointe est usée toute ronde.",
          "Il y a du silex dans la roche rouge, là où les mesas rejoignent la plaine. Apporte-m'en deux beaux morceaux avec l'os, et je te montrerai comment une aile apprend à chanter.",
        ],
        accepted:
          "Cherche au pied des mesas. Le silex est posé dans la roche comme des œufs dans un nid.",
        summary:
          "Mary perce ses flûtes avec des pointes de silex, et les siennes sont usées. Apporte-lui l'os d'aile creux et 2 silex. On trouve des rognons de silex au pied des mesas de Redbed Flats.",
        reminder: "L'os d'aile, et deux morceaux de silex du pied des mesas.",
        complete: [
          "Du bon silex. Assieds-toi : ça prend le temps que ça prend.",
          "Tourner, tourner encore, et souffler la poussière. Sept trous. Je mesure avec mes doigts, comme Sevan et moi la première fois. On s'était trompées deux fois.",
          "Le bouchon de l'embouchure, c'est un éclat de défense. Le troupeau aux défenses en casse en fouillant la boue des points d'eau, et je garde celui-ci depuis que je suis petite.",
          "Voilà. Écoute... Oui. C'est la voix. Un peu plus claire que l'ancienne, c'est tout.",
        ],
      },
    },
  },
  {
    id: "the-dusk-air",
    giverId: "mary",
    turnInId: "mary",
    requires: ["seven-holes"],
    level: 46,
    objectives: [
      {
        kind: "perform",
        tuneId: "dusk-air",
        mapId: "redbed-flats",
        area: "Water Holes",
        count: 1,
      },
    ],
    reward: { xp: 4200, money: 900, items: {} },
    text: {
      en: {
        title: "The Dusk Air",
        offer: [
          "I could play it here by the fire, and I will. But this air was never meant for a fire.",
          "Sevan and I took turns. One played at the water holes, at dusk, and the other listened from the gate. Since she went north, I've only ever heard it from inside the playing. Will you play it there, so that I can listen?",
          "It's easy to follow. Where the air climbs, go up. Where it falls, go down. Where it stays, hold. If your fingers slip, breathe, and start the line again.",
        ],
        accepted: "Take the pipe out of your bag when you stand at the water. I'll be at the gate.",
        summary:
          "Mary wants to hear her air from the gate, the way she did when her friend Sevan played it. Stand at the Water Holes, south-east of Redfold, open your bag and play the Bone Pipe to the end. Then go back to Mary.",
        reminder: "At the water holes. Open your bag and take out the pipe. I'm listening.",
        complete: [
          "I heard it. Every line of it, carried on the wind the way it used to be.",
          "And then the fliers. Did you hear them? They come in from the coast to drink at dusk, and they have always whistled back at that air. I never found out why.",
          "Keep the pipe. No, keep it. I have the air in my head, and now I know it still carries. A pipe should travel.",
          "Play it wherever you like. But they'll only answer at the water.",
        ],
      },
      fr: {
        title: "L'Air du soir",
        offer: [
          "Je pourrais le jouer ici, près du feu, et je le ferai. Mais cet air n'a jamais été fait pour un feu.",
          "Sevan et moi, on jouait chacune notre tour. L'une jouait aux points d'eau, au crépuscule, et l'autre écoutait depuis la porte. Depuis qu'elle est partie au nord, je ne l'entends plus que de l'intérieur, en le jouant. Tu veux bien le jouer là-bas, pour que j'écoute ?",
          "Il est facile à suivre. Là où l'air monte, monte. Là où il descend, descends. Là où il reste, tiens. Si tes doigts glissent, respire, et reprends la ligne.",
        ],
        accepted: "Sors la flûte de ton sac quand tu seras au bord de l'eau. Je serai à la porte.",
        summary:
          "Mary veut entendre son air depuis la porte, comme quand son amie Sevan le jouait. Va aux Water Holes, au sud-est de Redfold, ouvre ton sac et joue de la flûte d'os jusqu'au bout. Puis retourne voir Mary.",
        reminder: "Aux points d'eau. Ouvre ton sac et sors la flûte. J'écoute.",
        complete: [
          "Je l'ai entendu. Chaque ligne, portée par le vent comme autrefois.",
          "Et puis les volants. Tu les as entendus ? Ils viennent de la côte boire au crépuscule, et ils ont toujours sifflé en retour sur cet air. Je n'ai jamais su pourquoi.",
          "Garde la flûte. Si, garde-la. J'ai l'air dans la tête, et maintenant je sais qu'il porte encore. Une flûte, ça doit voyager.",
          "Joue-le où tu veux. Mais ils ne répondront qu'au bord de l'eau.",
        ],
      },
    },
  },
];

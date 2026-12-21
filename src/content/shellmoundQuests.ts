import type { QuestContent } from "./questContent";

/**
 * A side road on Tidewalk Isle: Suli, who weaves Shellmound's fish traps, finds that the long-tailed
 * fliers carry a trap in their jaws, and that the sea's traps catch the catchers too. On land, a
 * thief leaves her both scales and fuzz.
 */
export const SHELLMOUND_QUESTS: readonly QuestContent[] = [
  {
    id: "teeth-like-a-trap",
    giverId: "suli",
    turnInId: "suli",
    requires: ["the-cropped-wood"],
    level: 14,
    objectives: [{ kind: "catch", speciesId: "rhamphorhynchus", mapId: "tidewalk-isle", count: 1 }],
    reward: { xp: 700, money: 250, items: { "fern-salve": 2 } },
    text: {
      en: {
        title: "Teeth Like a Trap",
        offer: [
          "The long-tailed fliers skim the shallows off the north beach and come up with a fish every time. Every time! I lift my traps and find half of them empty.",
          "I've watched them from the mound. They don't dive, they don't stop. They just drag their jaws through the water, and the fish is in.",
          "Tame me one. I want to see what's in its mouth.",
        ],
        accepted: "They fish off the north beach. Look for the long tails.",
        summary:
          "The long-tailed fliers off Tidewalk's north beach never miss a fish, and Suli the trap-weaver wants to know how. Tame a Rhamphorhynchus on Tidewalk Isle and bring it to Suli at Shellmound.",
        reminder: "A long-tailed flier, off the north beach. I want to see its teeth.",
        complete: [
          "Open up, little one. Look! Its teeth don't stand up straight like yours or mine. They lean forward, long and thin, and when it shuts its jaws they cross over each other.",
          "That's my trap. Spikes pointing in, so what goes in stays in. It drags its mouth through the water, and any fish it touches is caught on the spikes.",
          "And see the end of its tail? A little flat vane, like a leaf, to turn sharp over the water. I'll never call them thieves again. They're trap-weavers, same as me.",
        ],
      },
      fr: {
        title: "Des dents comme une nasse",
        offer: [
          "Les volants à longue queue rasent les hauts-fonds au large de la plage nord et remontent avec un poisson à chaque fois. À chaque fois ! Moi, je relève mes nasses et la moitié sont vides.",
          "Je les ai regardés depuis le tertre. Ils ne plongent pas, ils ne s'arrêtent pas. Ils traînent juste leur mâchoire dans l'eau, et le poisson est dedans.",
          "Apprivoise-m'en un. Je veux voir ce qu'il a dans la bouche.",
        ],
        accepted: "Ils pêchent au large de la plage nord. Cherche les longues queues.",
        summary:
          "Les volants à longue queue de la plage nord de Tidewalk ne ratent jamais un poisson, et Suli la tresseuse de nasses veut savoir comment. Apprivoise un Rhamphorhynchus sur Tidewalk Isle et amène-le à Suli, à Shellmound.",
        reminder: "Un volant à longue queue, au large de la plage nord. Je veux voir ses dents.",
        complete: [
          "Ouvre, petit. Regarde ! Ses dents ne sont pas droites comme les tiennes ou les miennes. Elles penchent vers l'avant, longues et fines, et quand il ferme la mâchoire elles se croisent.",
          "C'est ma nasse. Des pointes tournées vers l'intérieur : ce qui entre reste dedans. Il traîne sa bouche dans l'eau, et tout poisson qu'il touche reste pris sur les pointes.",
          "Et tu vois le bout de sa queue ? Une petite palette plate, comme une feuille, pour tourner sec au-dessus de l'eau. Je ne les traiterai plus jamais de voleurs. Ce sont des tresseurs de nasses, comme moi.",
        ],
      },
    },
  },
  {
    id: "the-fish-that-bit-back",
    giverId: "suli",
    turnInId: "suli",
    requires: ["teeth-like-a-trap"],
    level: 15,
    objectives: [{ kind: "visit", mapId: "tidewalk-isle", area: "North Beach", count: 1 }],
    reward: { xp: 800, money: 300, items: { "amber-lure": 2 } },
    text: {
      en: {
        title: "The Fish That Bit Back",
        offer: [
          "The tide left something on the north beach this morning, and nobody on the mound will go and look. They say it's bad luck.",
          "A long fish with a snout like a spear, bigger than me. And caught in its teeth, a flier. Wings and all.",
          "Go and see it for me before the crabs do. I want to know who caught whom.",
        ],
        accepted: "Up the path to the north beach. You'll smell it before you see it.",
        summary:
          "The tide has left a spear-snouted fish on Tidewalk's north beach with a flier caught in its teeth. Look at it on the North Beach, then go back to Suli at Shellmound.",
        reminder: "The north beach. Who caught whom?",
        complete: [
          "Both, then. The flier was dragging its jaws through the water, and the big fish came up under it and bit.",
          "But a wing is all skin and thin bone. It caught in the fish's teeth and wouldn't come free, and the flier was too big to swallow. So they went down together, and the sea gave them both back.",
          "Every trap catches something it shouldn't. Even the ones with teeth.",
        ],
      },
      fr: {
        title: "Le poisson qui a mordu",
        offer: [
          "La marée a laissé quelque chose sur la plage nord ce matin, et personne sur le tertre ne veut aller voir. Ils disent que ça porte malheur.",
          "Un long poisson au museau comme une lance, plus grand que moi. Et pris dans ses dents, un volant. Ailes et tout.",
          "Va le voir pour moi avant les crabes. Je veux savoir qui a attrapé qui.",
        ],
        accepted: "Monte le sentier jusqu'à la plage nord. Tu le sentiras avant de le voir.",
        summary:
          "La marée a laissé sur la plage nord de Tidewalk Isle un poisson au museau de lance, avec un volant pris dans les dents. Va le voir sur la plage nord, puis retourne voir Suli à Shellmound.",
        reminder: "La plage nord. Qui a attrapé qui ?",
        complete: [
          "Les deux, alors. Le volant traînait sa mâchoire dans l'eau, et le gros poisson est monté sous lui et a mordu.",
          "Mais une aile, ce n'est que de la peau et de l'os fin. Elle s'est prise dans les dents du poisson sans pouvoir se dégager, et le volant était trop gros pour être avalé. Alors ils ont coulé ensemble, et la mer nous les a rendus tous les deux.",
          "Toute nasse attrape quelque chose qu'elle ne devrait pas. Même celles qui ont des dents.",
        ],
      },
    },
  },
  {
    id: "scales-and-fuzz",
    giverId: "suli",
    turnInId: "suli",
    requires: ["the-fish-that-bit-back"],
    level: 16,
    objectives: [
      {
        kind: "catch",
        speciesId: "juravenator",
        mapId: "tidewalk-isle",
        count: 1,
      },
    ],
    reward: {
      xp: 850,
      money: 300,
      items: {
        "fern-salve": 2,
      },
    },
    text: {
      en: {
        title: "Scales and Fuzz",
        offer: [
          "Something's been robbing the traps I set on land, in the Cropwood. Small, quick, and it eats the bait without springing the trap.",
          "Last night it caught on a spike on the way out. It left this: a strip of skin with scales on it, like a lizard's. And stuck to the same spike, a tuft of fuzz.",
          "Two thieves, or one strange one? Tame it and bring it to me, whatever it is.",
        ],
        accepted:
          "The Cropwood, where the little long-necks have eaten the trees short. It hunts at the edges.",
        summary:
          "Something robs Suli's land traps and left behind a strip of scaly skin and a tuft of fuzz. Tame a Juravenator in Tidewalk's Cropwood and bring it to Suli at Shellmound.",
        reminder: "The trap-robber, from the Cropwood.",
        complete: [
          "Look at its tail. Scales, all the way down, little bumpy ones. Now run your hand along its back. Fuzz, soft as moss.",
          "One thief, then. Wearing both.",
          "I'll weave the spikes closer on the land traps. Scales slip through a gap that fuzz would catch on, it seems.",
        ],
      },
      fr: {
        title: "Écailles et duvet",
        offer: [
          "Quelque chose pille les pièges que je pose à terre, dans le Cropwood. Petit, rapide, et il mange l'appât sans déclencher le piège.",
          "Cette nuit, il s'est accroché à une pointe en ressortant. Il a laissé ça : une bande de peau couverte d'écailles, comme celle d'un lézard. Et collée à la même pointe, une touffe de duvet.",
          "Deux voleurs, ou un seul, bizarre ? Apprivoise-le et amène-le-moi, quoi qu'il soit.",
        ],
        accepted:
          "Le Cropwood, là où les petits long-cous ont brouté les arbres ras. Il chasse sur les bords.",
        summary:
          "Quelque chose pille les pièges à terre de Suli et a laissé une bande de peau écailleuse et une touffe de duvet. Apprivoise un Juravenator dans le Cropwood de Tidewalk et amène-le à Suli, à Shellmound.",
        reminder: "Le pilleur de pièges, du Cropwood.",
        complete: [
          "Regarde sa queue. Des écailles, jusqu'au bout, des petites bosselées. Maintenant passe la main sur son dos. Du duvet, doux comme de la mousse.",
          "Un seul voleur, alors. Qui porte les deux.",
          "Je tresserai les pointes plus serrées sur les pièges à terre. Les écailles glissent dans un trou où le duvet resterait accroché, on dirait.",
        ],
      },
    },
  },
];

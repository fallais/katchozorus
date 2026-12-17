import type { QuestContent } from "./questContent";

/**
 * Hornwatch's errands: a child counting the spikes on a frill made for showing, and a hunter who
 * finally gets close to the beast nothing on the plain will hunt.
 */
export const HORNFIELD_QUESTS: readonly QuestContent[] = [
  {
    id: "a-crown-of-spikes",
    giverId: "wren",
    turnInId: "wren",
    requires: ["out-of-the-trees"],
    level: 70,
    objectives: [{ kind: "catch", speciesId: "styracosaurus", mapId: "hornfield", count: 1 }],
    reward: { xp: 8200, money: 1800, items: { "eggshell-grit": 2 } },
    text: {
      en: {
        title: "A Crown of Spikes",
        offer: [
          "The frilly ones have one big horn on the nose, and six long spikes all round the top of the frill, like a crown. But some have fewer! I think they break them fighting.",
          "Catch one and I'll count its spikes properly, close up.",
        ],
        accepted:
          "They graze with the three-horns, in the middle of the plain. Count them for me while you're there!",
        summary:
          "Wren counts horns, and wants to count a Styracosaurus's frill spikes up close. Tame a Styracosaurus in Hornfield and bring it to Wren.",
        reminder: "A frilly one with spikes, from the plain. I need to count.",
        complete: [
          "One, two, three, four, five, six! All six, and the big one on the nose. None broken.",
          "The spikes aren't sharp at the ends, though. Feel. Too thin to fight with, I think: they're for showing. Like Brisa's necklace.",
          "Four thousand and seven.",
        ],
      },
      fr: {
        title: "Une couronne de pointes",
        offer: [
          "Ceux à collerette ont une grande corne sur le nez, et six longues pointes tout autour du haut de la collerette, comme une couronne. Mais certains en ont moins ! Je crois qu'ils les cassent en se battant.",
          "Attrapes-en un et je compterai ses pointes comme il faut, de près.",
        ],
        accepted:
          "Ils broutent avec les trois-cornes, au milieu de la plaine. Compte-les pour moi pendant que tu y es !",
        summary:
          "Wren compte les cornes, et veut compter de près les pointes de la collerette d'un Styracosaurus. Apprivoise un Styracosaurus à Hornfield et rapporte-le à Wren.",
        reminder: "Un à collerette avec des pointes, de la plaine. Il faut que je compte.",
        complete: [
          "Une, deux, trois, quatre, cinq, six ! Les six, et la grande sur le nez. Aucune cassée.",
          "Mais les pointes ne sont pas aiguisées au bout. Touche. Trop fines pour se battre, je crois : c'est pour se montrer. Comme le collier de Brisa.",
          "Quatre mille sept.",
        ],
      },
    },
  },
  {
    id: "the-club-tail",
    giverId: "tor",
    turnInId: "tor",
    requires: ["bitten-horns"],
    level: 71,
    objectives: [{ kind: "catch", speciesId: "ankylosaurus", mapId: "hornfield", count: 1 }],
    reward: { xp: 8600, money: 1900, items: { "stonewood-lure": 2 } },
    text: {
      en: {
        title: "The Club Tail",
        offer: [
          "Even the tyrant leaves the club-tails alone. I saw one swing its tail at a young one once, and the young one limped off on three legs.",
          "Armour all over, plates down its back, spikes at the sides, and that club of bone at the end of its tail. I've never been closer than a spear's throw. Tame one, and let me see it close.",
        ],
        accepted:
          "In the thicket south-east of the plain, under the ferns. Stay out of reach of the tail.",
        summary:
          "Tor has never been close to an Ankylosaurus. Tame an Ankylosaurus in the Club Thicket and bring it to Tor at Hornwatch.",
        reminder: "A club-tail, from the thicket south-east. Mind the tail.",
        complete: [
          "Look at that: even its eyelids have armour. Bone plates on the eyelids!",
          "And the club's not one bone, it's a lump of them, grown together, on a tail stiffened like a spear shaft. It swings the whole thing from the hips.",
          "Nobody hunts the club-tails. Now I know why.",
        ],
      },
      fr: {
        title: "La queue-à-massue",
        offer: [
          "Même le tyran laisse les queues-à-massue tranquilles. J'en ai vu un donner un coup de queue à un jeune, un jour, et le jeune est reparti sur trois pattes.",
          "De l'armure partout, des plaques sur le dos, des pointes sur les flancs, et cette massue d'os au bout de la queue. Je ne m'en suis jamais approché à moins d'un jet de lance. Apprivoises-en un, que je le voie de près.",
        ],
        accepted:
          "Dans le fourré au sud-est de la plaine, sous les fougères. Reste hors de portée de la queue.",
        summary:
          "Tor ne s'est jamais approché d'un Ankylosaurus. Apprivoise un Ankylosaurus dans le Club Thicket et rapporte-le à Tor, à Hornwatch.",
        reminder: "Une queue-à-massue, du fourré au sud-est. Attention à la queue.",
        complete: [
          "Regarde ça : même ses paupières ont une armure. Des plaques d'os sur les paupières !",
          "Et la massue n'est pas un seul os, c'est un bloc de plusieurs, soudés ensemble, au bout d'une queue raidie comme un manche de lance. Il balance le tout depuis les hanches.",
          "Personne ne chasse les queues-à-massue. Maintenant je sais pourquoi.",
        ],
      },
    },
  },
];

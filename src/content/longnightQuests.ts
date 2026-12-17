import type { QuestContent } from "./questContent";

/**
 * Longhearth's errands: an armoured beast in the stone that kept the colours of its skin, and a
 * horned face with a lump of bone where a horn should be.
 */
export const LONGNIGHT_QUESTS: readonly QuestContent[] = [
  {
    id: "the-armour-that-kept-its-colour",
    giverId: "taavi",
    turnInId: "taavi",
    requires: ["the-long-night"],
    level: 67,
    objectives: [{ kind: "show", speciesId: "borealopelta", count: 1 }],
    reward: { xp: 7400, money: 1600, items: { "rainbow-lure": 2 } },
    text: {
      en: {
        title: "The Armour That Kept Its Colour",
        offer: [
          "Downriver, where the bank fell in, I found an armoured beast in the stone. Not just bones: its skin, its plates, all of it, and still coloured. Red-brown on top, pale underneath.",
          "Something that big, covered in spikes, and it still hid itself like a fawn? I don't believe it. Bring me a live one.",
        ],
        accepted:
          "They grub in the bracken all over the forest. Slow, and they don't care who's watching.",
        summary:
          "Taavi found a Borealopelta in the stone that kept the colours of its skin. Tame a Borealopelta and show it to Taavi at Longhearth.",
        reminder: "One of the armoured grubbers, from the bracken.",
        complete: [
          "It's true, then. Dark on the back, pale on the belly. In the shade under the pines it just... goes.",
          "So even a beast in armour hides. Then there's something out there that can bite through armour. I'd rather not meet it.",
        ],
      },
      fr: {
        title: "L'armure qui a gardé sa couleur",
        offer: [
          "En aval, là où la berge s'est effondrée, j'ai trouvé une bête cuirassée dans la pierre. Pas seulement des os : sa peau, ses plaques, tout, et encore colorée. Brun-roux dessus, pâle dessous.",
          "Une bête si grosse, couverte de pointes, et elle se cachait quand même comme un faon ? Je n'y crois pas. Amène-m'en une vivante.",
        ],
        accepted:
          "Elles fouillent les fougères partout dans la forêt. Lentes, et elles se moquent qu'on les regarde.",
        summary:
          "Taavi a trouvé dans la pierre un Borealopelta qui a gardé les couleurs de sa peau. Apprivoise un Borealopelta et montre-le à Taavi, à Longhearth.",
        reminder: "Une des fouilleuses cuirassées, des fougères.",
        complete: [
          "C'est donc vrai. Sombre sur le dos, pâle sous le ventre. À l'ombre des pins, elle... disparaît.",
          "Alors même une bête en armure se cache. C'est qu'il y a quelque chose, quelque part, qui sait mordre à travers une armure. J'aime autant ne pas le croiser.",
        ],
      },
    },
  },
  {
    id: "the-lump-on-its-nose",
    giverId: "lumi",
    turnInId: "lumi",
    requires: ["the-herd-that-stays"],
    level: 68,
    objectives: [
      { kind: "catch", speciesId: "pachyrhinosaurus", mapId: "longnight-forest", count: 1 },
    ],
    reward: { xp: 7800, money: 1700, items: { "lily-root-broth": 2 } },
    text: {
      en: {
        title: "The Lump on Its Nose",
        offer: [
          "The horned beasts down in the valley don't have a horn on their nose. They have a lump, flat on top and rough like bark. Taavi says they lost their horns. I don't think you can lose a horn.",
          "Catch one, please? I want to touch the lump.",
        ],
        accepted: "In the valley, and at the ford. They're grumpy, so be careful.",
        summary:
          "Lumi wants to know what the lump on a Pachyrhinosaurus's nose is. Tame a Pachyrhinosaurus in the Longnight Forest and bring it to Lumi.",
        reminder: "A lump-nosed one, please. From the valley or the ford.",
        complete: [
          "It's bone! Thick and rough, like a stone grew on its nose. It isn't a lost horn at all. It's something else instead.",
          "I bet they shove each other with it, like the herders' rams. My uncle has a lump like that too, from the time he walked into a pine.",
        ],
      },
      fr: {
        title: "La bosse sur son nez",
        offer: [
          "Les bêtes à cornes de la vallée n'ont pas de corne sur le nez. Elles ont une bosse, plate dessus et rugueuse comme de l'écorce. Taavi dit qu'elles ont perdu leurs cornes. Moi, je ne crois pas qu'on puisse perdre une corne.",
          "Tu veux bien en attraper une ? Je voudrais toucher la bosse.",
        ],
        accepted: "Dans la vallée, et au gué. Elles sont grincheuses, alors fais attention.",
        summary:
          "Lumi veut savoir ce qu'est la bosse sur le nez d'un Pachyrhinosaurus. Apprivoise un Pachyrhinosaurus dans la Longnight Forest et rapporte-le à Lumi.",
        reminder: "Une au nez bosselé, s'il te plaît. De la vallée ou du gué.",
        complete: [
          "C'est de l'os ! Épais et rugueux, comme si une pierre lui avait poussé sur le nez. Ce n'est pas du tout une corne perdue. C'est autre chose, à la place.",
          "Je parie qu'elles se poussent avec, comme les béliers des bergers. Mon oncle a une bosse comme ça, lui aussi, depuis qu'il est rentré dans un pin.",
        ],
      },
    },
  },
];

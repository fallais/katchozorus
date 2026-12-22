import type { QuestContent } from "./questContent";

/**
 * Longhearth's errands: an armoured beast in the stone that kept the colours of its skin, and a
 * horned face with a lump of bone where a horn should be, small eyes in the dark, and the silent
 * hunter the armour is for.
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
  {
    id: "eyes-for-the-long-night",
    giverId: "lumi",
    turnInId: "lumi",
    requires: ["the-lump-on-its-nose"],
    level: 67,
    objectives: [
      {
        kind: "show",
        speciesId: "leaellynasaura",
        count: 1,
      },
    ],
    reward: {
      xp: 7700,
      money: 1700,
      items: {
        "lily-root-broth": 2,
      },
    },
    text: {
      en: {
        title: "Eyes for the Long Night",
        offer: [
          "When the sun's gone, I weave by the fire, and past the last hut there are lights. Two and two, low down. They look at me and I look at them.",
          "Hesk says they're only little grazers. But the big herds shiver, and we shiver, and those small ones come out and eat in the dark as if it were noon.",
          "I'd like to know how they do it. Bring me one and I'll look at it properly, up close.",
        ],
        accepted:
          "The moss heaps, mostly. Go slowly, and look for a tail. There's a great deal of tail.",
        summary:
          "Small grazers feed round Longhearth in the dark and never seem cold. Tame a Leaellynasaura and show it to Lumi at Longhearth.",
        reminder: "One of the little ones with the big eyes, from the moss heaps.",
        complete: [
          "Oh, look at you. Your eyes take up half your head! That's how. You just let more of the dark in.",
          "And the tail, it's three times the rest of her. She's put it round herself, once, twice... and tucked in her nose. She brought her own blanket!",
          "I've been weaving the wrong shape. Never mind wide. Long! I'm going to make one you can wrap round yourself three times.",
        ],
      },
      fr: {
        title: "Des yeux pour la longue nuit",
        offer: [
          "Quand le soleil est parti, je tisse près du feu, et après la dernière hutte il y a des lumières. Deux par deux, au ras du sol. Elles me regardent et je les regarde.",
          "Hesk dit que ce sont juste de petits brouteurs. Mais les grands troupeaux grelottent, nous aussi, et ces petits-là sortent manger dans le noir comme en plein midi.",
          "J'aimerais savoir comment ils font. Amène-m'en un, que je le regarde bien, de tout près.",
        ],
        accepted:
          "Dans les tas de mousse, surtout. Va doucement, et cherche une queue. Il y a beaucoup de queue.",
        summary:
          "De petits brouteurs mangent dans le noir autour de Longhearth sans jamais avoir l'air d'avoir froid. Apprivoise un Leaellynasaura et montre-le à Lumi, à Longhearth.",
        reminder: "Un des petits aux grands yeux, des tas de mousse.",
        complete: [
          "Oh, regarde-toi. Tes yeux te prennent la moitié de la tête ! C'est donc ça. Tu laisses entrer plus de noir.",
          "Et la queue, elle fait trois fois le reste. Elle l'enroule autour d'elle, un tour, deux tours... et elle rentre le nez dedans. Elle a apporté sa couverture !",
          "Je tissais la mauvaise forme. Tant pis pour la largeur. Il faut du long ! Je vais en faire une qu'on enroule trois fois autour de soi.",
        ],
      },
    },
  },
  {
    id: "what-bites-through-armour",
    giverId: "taavi",
    turnInId: "taavi",
    requires: ["the-armour-that-kept-its-colour"],
    level: 68,
    objectives: [
      {
        kind: "catch",
        speciesId: "nanuqsaurus",
        mapId: "longnight-forest",
        count: 1,
      },
    ],
    reward: {
      xp: 8000,
      money: 1800,
      items: {
        "rainbow-lure": 2,
      },
    },
    text: {
      en: {
        title: "What Bites Through Armour",
        offer: [
          "You remember I said I'd rather not meet the thing those armoured beasts hide from. It walked past my hut last night.",
          "I didn't see it. I heard the snow. One step, then a long wait, then one step. Forty nights I've listened to these pines, and I've never heard anything that heavy be that quiet.",
          "It isn't passing through. The prints go back weeks. Tame it, if you can. I'd sleep better if it had a face.",
        ],
        accepted:
          "The dark pines. If the bush goes silent, stand still. Then you'll be the only one who's scared of the right thing.",
        summary:
          "Something huge and silent has been hunting round Longhearth all winter. Tame a Nanuqsaurus in the Longnight Forest and bring it to Taavi at Longhearth.",
        reminder: "The quiet one, in the dark pines. Take your strongest with you.",
        complete: [
          "So that's the face. Pale as a drift. It could stand between two trees and I'd have hung my coat on it.",
          "Look what I found under the bank where it sleeps. A tooth, no longer than my fingernail. Same shape as those. It has young here. In this! In the dark!",
          "I thought it came for the winter, like bad weather. It never leaves. It was born here, same as me. I'll still bar the door. But I'll nod to it first.",
        ],
      },
      fr: {
        title: "Ce qui mord à travers l'armure",
        offer: [
          "Tu te souviens, je disais que je préférais ne pas rencontrer ce que fuient ces bêtes cuirassées. C'est passé devant ma hutte la nuit dernière.",
          "Je n'ai rien vu. J'ai entendu la neige. Un pas, puis une longue attente, puis un pas. Quarante longues nuits que j'écoute ces pins, et je n'ai jamais rien entendu d'aussi lourd être aussi discret.",
          "Ça ne fait pas que passer. Les empreintes remontent à des semaines. Apprivoise-le, si tu peux. Je dormirais mieux s'il avait un visage.",
        ],
        accepted:
          "Les pins noirs. Si tout se tait autour de toi, ne bouge plus. C'est qu'il est là.",
        summary:
          "Une bête énorme et silencieuse chasse autour de Longhearth depuis le début de l'hiver. Apprivoise un Nanuqsaurus dans la Longnight Forest et amène-le à Taavi, à Longhearth.",
        reminder: "Le silencieux, dans les pins noirs. Emmène ta bête la plus forte.",
        complete: [
          "Le voilà donc, ce visage. Pâle comme une congère. Entre deux arbres, j'y aurais accroché mon manteau.",
          "Regarde ce que j'ai trouvé sous le talus où il dort. Une dent, pas plus longue que mon ongle. La même forme que celles-là. Il a des petits ici. Là-dedans ! Dans le noir !",
          "Je croyais qu'il venait avec l'hiver, comme le mauvais temps. Il ne part jamais. Il est né ici, comme moi. Je barrerai quand même la porte. Mais je le saluerai d'abord.",
        ],
      },
    },
  },
];

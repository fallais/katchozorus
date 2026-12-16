import type { QuestContent } from "./questContent";

/**
 * The oldest stone, for those who dig: under Asi's band of spirals on the Saltreef headland lies a
 * dark stone, older still, with straight shells and sea scorpions in it, and under Stillwater's reef
 * the oldest pages of all, where Maren reads creatures like nothing alive.
 */
export const STONE_QUESTS: readonly QuestContent[] = [
  {
    id: "the-stone-under-the-spirals",
    giverId: "asi",
    turnInId: "asi",
    requires: ["a-string-for-the-tide-reader", "marks-that-last"],
    level: 15,
    objectives: [{ kind: "dig", speciesId: "cameroceras", count: 1 }],
    reward: { xp: 820, money: 250, items: { "cycad-nut": 2 } },
    text: {
      en: {
        title: "The Stone Under the Spirals",
        offer: [
          "Since I strung Ondi's necklace, I can't stop looking at the headland. The spiral band doesn't go all the way down. Under it the rock turns dark, nearly black, and the band lies on it the way a mat lies on a floor.",
          "So the dark stone was there first. Older than the spirals. And there are shells in it too, but they're wrong. They're straight.",
          "Hanno says you've learned to dig with his marks. Get one out of the dark blocks at the foot of the headland, a whole one, and bring it to me.",
        ],
        accepted: "The dark blocks lie in the sand below the pale ones. Mind your fingers.",
        summary:
          "Under Asi's band of spirals, the Saltreef headland is an older, dark stone with straight shells in it. Dig a Cameroceras out of the dark blocks at the Spiral Rocks, then return to Asi.",
        reminder: "A straight one, and whole. They're in the dark blocks, under the pale.",
        complete: [
          "Look at the length of it. Longer than the canoe, and straight as a spear.",
          "And the broken end: rooms, one behind the other, each one sealed off, just like my spirals. It's the same kind of animal, living in its last room and floating on the rest.",
          "It just never curled up. Its kind hadn't learned to yet. The spirals came after, in the pale stone on top. I'll string this one by itself. It won't sit with the others.",
        ],
      },
      fr: {
        title: "La pierre sous les spirales",
        offer: [
          "Depuis que j'ai enfilé le collier d'Ondi, je n'arrête pas de regarder le promontoire. La bande de spirales ne descend pas jusqu'en bas. En dessous, la roche devient sombre, presque noire, et la bande est posée dessus comme une natte sur un sol.",
          "Donc la pierre sombre était là d'abord. Plus vieille que les spirales. Et il y a des coquilles dedans aussi, mais elles ne vont pas. Elles sont droites.",
          "Hanno dit que tu as appris à creuser avec ses marques. Sors-en une des blocs sombres au pied du promontoire, une entière, et apporte-la-moi.",
        ],
        accepted: "Les blocs sombres sont dans le sable, sous les pâles. Attention à tes doigts.",
        summary:
          "Sous la bande de spirales d'Asi, le promontoire du Saltreef Coast est fait d'une pierre sombre, plus vieille, avec des coquilles droites dedans. Dégage un Cameroceras des blocs sombres aux Spiral Rocks, puis retourne voir Asi.",
        reminder: "Une droite, et entière. Elles sont dans les blocs sombres, sous les pâles.",
        complete: [
          "Regarde la longueur. Plus longue que la pirogue, et droite comme une lance.",
          "Et le bout cassé : des chambres, l'une derrière l'autre, chacune fermée, exactement comme mes spirales. C'est la même sorte de bête, qui vit dans sa dernière chambre et flotte grâce aux autres.",
          "Elle ne s'est jamais enroulée, c'est tout. Les siennes n'avaient pas encore appris. Les spirales sont venues après, dans la pierre pâle, au-dessus. Je vais enfiler celle-ci toute seule. Elle n'irait pas avec les autres.",
        ],
      },
    },
  },
  {
    id: "a-claw-in-the-stone",
    giverId: "asi",
    turnInId: "ketu",
    requires: ["the-stone-under-the-spirals"],
    level: 16,
    objectives: [{ kind: "dig", speciesId: "pterygotus", count: 1 }],
    reward: { xp: 900, money: 300, items: { "salt-lick": 1 } },
    text: {
      en: {
        title: "A Claw in the Stone",
        offer: [
          "Another block, another thing that shouldn't be there. A claw as long as my hand, on a jointed stalk.",
          "Ketu came to look and says it's a crab's. Ketu has fished this coast for thirty summers and never pulled up a crab that size, and he knows it.",
          "Dig out the rest of whatever it belonged to, and take it to Ketu. Let him call it a crab then.",
        ],
        accepted: "Take it straight to Ketu. I want to hear about his face.",
        summary:
          "Asi found a great claw in the dark stone, and Ketu says it is only a crab's. Dig a Pterygotus out of the dark blocks at the Spiral Rocks and take it to Ketu by his hut.",
        reminder: "The rest of the claw. Then Ketu.",
        complete: [
          "Asi sent you, didn't she. Put it down, then. ...Huh.",
          "That's no crab. That's a whole scorpion, longer than I am, with tongs on the front and a tail like a paddle. A sea scorpion. In my sea.",
          "Thirty summers I've told her she counts wrong. Tell her... no. I'll tell her myself, tonight, with fish. She's counted right about all of it.",
        ],
      },
      fr: {
        title: "Une pince dans la pierre",
        offer: [
          "Encore un bloc, encore une chose qui ne devrait pas être là. Une pince aussi longue que ma main, au bout d'une tige articulée.",
          "Ketu est venu voir et dit que c'est celle d'un crabe. Ketu pêche sur cette côte depuis trente étés et n'a jamais remonté un crabe de cette taille, et il le sait.",
          "Dégage le reste de la bête à qui elle appartenait, et porte-la à Ketu. Qu'il dise encore que c'est un crabe.",
        ],
        accepted: "Porte-la tout droit à Ketu. Je veux qu'on me raconte sa tête.",
        summary:
          "Asi a trouvé une grande pince dans la pierre sombre, et Ketu dit que ce n'est qu'une pince de crabe. Dégage un Pterygotus des blocs sombres aux Spiral Rocks et porte-le à Ketu, près de sa hutte.",
        reminder: "Le reste de la pince. Ensuite, Ketu.",
        complete: [
          "C'est Asi qui t'envoie, hein. Pose ça, alors. ...Ça alors.",
          "Ce n'est pas un crabe. C'est un scorpion entier, plus long que moi, avec des tenailles devant et une queue comme une pagaie. Un scorpion de mer. Dans ma mer.",
          "Trente étés que je lui dis qu'elle compte de travers. Dis-lui... non. Je le lui dirai moi-même, ce soir, avec du poisson. Elle a bien compté, pour tout.",
        ],
      },
    },
  },
  {
    id: "the-oldest-page",
    giverId: "maren",
    turnInId: "maren",
    requires: ["stone-and-colour", "marks-that-last"],
    level: 27,
    objectives: [{ kind: "dig", speciesId: null, count: 2 }],
    reward: { xp: 1600, money: 300, items: { "horsetail-stem": 3 } },
    text: {
      en: {
        title: "The Oldest Page",
        offer: [
          "I have read the lagoon floor and the Hollow's bones, and every stone the traders carry in. The reef itself I never touched. It is alive on top, and you don't split the living.",
          "But where the sea has eaten under the reef, along its foot, there is a grey stone that splits into pages thinner than a fingernail. My hands shake too much for it now. I break more than I open.",
          "You dig. Split two pages along the reef's foot without breaking what is in them, and bring them to me.",
        ],
        accepted: "Along the foot of the reef, north of the lagoon. Gently. Like turning a leaf.",
        summary:
          "Maren has read every stone but the grey ledge under the reef, which splits into pages too thin for her hands. Dig two creatures out of the page stone along the reef's foot in Stillwater Lagoon, then return to Maren.",
        reminder: "Two pages, whole. The grey ledge under the reef.",
        complete: [
          "Let me see. ...No. These aren't fish. They aren't crawlers either. They aren't anything.",
          "Look at the grain: the reef sits on this, and the lagoon's floor sits on the reef. Every stone I have ever read was laid down after it.",
          "This is the bottom of the book, little one. Before the fish, before the first leg. And it is full.",
        ],
      },
      fr: {
        title: "La plus vieille page",
        offer: [
          "J'ai lu le fond du lagon et les os du Hollow, et toutes les pierres que les marchands apportent. Le récif lui-même, je n'y ai jamais touché. Il est vivant par-dessus, et on ne fend pas le vivant.",
          "Mais là où la mer a creusé sous le récif, tout le long de son pied, il y a une pierre grise qui se fend en pages plus fines qu'un ongle. Mes mains tremblent trop maintenant. J'en casse plus que je n'en ouvre.",
          "Toi, tu creuses. Fends deux pages au pied du récif sans casser ce qu'il y a dedans, et apporte-les-moi.",
        ],
        accepted: "Au pied du récif, au nord du lagon. Doucement. Comme on tourne une feuille.",
        summary:
          "Maren a lu toutes les pierres sauf la corniche grise sous le récif, qui se fend en pages trop fines pour ses mains. Dégage deux créatures de la pierre-page au pied du récif, à Stillwater Lagoon, puis retourne voir Maren.",
        reminder: "Deux pages, entières. La corniche grise sous le récif.",
        complete: [
          "Fais voir. ...Non. Ce ne sont pas des poissons. Pas des rampants non plus. Ce ne sont rien de connu.",
          "Regarde le grain : le récif repose dessus, et le fond du lagon repose sur le récif. Toutes les pierres que j'ai lues se sont posées après celle-ci.",
          "C'est le bas du livre, petit. Avant les poissons, avant la première patte. Et il est plein.",
        ],
      },
    },
  },
  {
    id: "five-eyes",
    giverId: "maren",
    turnInId: "maren",
    requires: ["the-oldest-page"],
    level: 28,
    objectives: [{ kind: "dig", speciesId: "opabinia", count: 1 }],
    reward: { xp: 1700, money: 350, items: { "clear-amber": 1 } },
    text: {
      en: {
        title: "Five Eyes",
        offer: [
          "One of the pages you split has an animal on it that I have drawn three times, and I still don't believe my drawing.",
          "Find me another. A whole one, on its own page. If it has what this one has, then I am not old and dreaming, and the stone is telling the truth.",
        ],
        accepted: "Don't tell me what it has. I want to count for myself.",
        summary:
          "Maren cannot believe one of the creatures in the reef's page stone. Dig an Opabinia out of the page stone in Stillwater Lagoon so she can count for herself, then return to her.",
        reminder: "Another one, whole, on its own page.",
        complete: [
          "One, two, three, four... five. Five eyes, on stalks. And in front, that hose, with a claw at the end.",
          "I wasn't dreaming. Nothing alive has five eyes. Nothing alive eats through a hose. But this did, and it was not the only odd one down there.",
          "The world tried things back then that it never tried again. It kept what worked, and these pages are full of what didn't.",
        ],
      },
      fr: {
        title: "Cinq yeux",
        offer: [
          "Sur une des pages que tu as fendues, il y a une bête que j'ai dessinée trois fois, et je ne crois toujours pas mon dessin.",
          "Trouve-m'en une autre. Entière, sur sa propre page. Si elle a ce que celle-ci a, alors je ne suis pas une vieille qui rêve, et la pierre dit vrai.",
        ],
        accepted: "Ne me dis pas ce qu'elle a. Je veux compter moi-même.",
        summary:
          "Maren n'arrive pas à croire l'une des créatures de la pierre-page du récif. Dégage un Opabinia de la pierre-page à Stillwater Lagoon pour qu'elle compte elle-même, puis retourne la voir.",
        reminder: "Une autre, entière, sur sa propre page.",
        complete: [
          "Un, deux, trois, quatre... cinq. Cinq yeux, sur des tiges. Et devant, cette trompe, avec une pince au bout.",
          "Je ne rêvais pas. Rien de vivant n'a cinq yeux. Rien de vivant ne mange par une trompe. Mais celle-là, si, et ce n'était pas la seule bizarre là-dessous.",
          "Le monde essayait alors des choses qu'il n'a plus jamais essayées. Il a gardé ce qui marchait, et ces pages sont pleines de ce qui n'a pas marché.",
        ],
      },
    },
  },
  {
    id: "which-way-up",
    giverId: "maren",
    turnInId: "ilka",
    requires: ["five-eyes"],
    level: 28,
    objectives: [{ kind: "dig", speciesId: "hallucigenia", count: 1 }],
    reward: { xp: 1800, money: 400, items: { "cone-flower-nectar": 2 } },
    text: {
      en: {
        title: "Which Way Up",
        offer: [
          "I sent Ilka my drawing of the spiny one from the pages, so she could paint it on her wall with the others. She sent it back with two words scratched on it: which way up?",
          "I drew it walking on its spines, with its soft legs waving above it. It looked strange, but everything down there looks strange.",
          "Dig her a whole one and take it to her on the heights. A body in stone is easier to read than my scratchings.",
        ],
        accepted: "Ilka's at Coldspring, up on the heights. She'll want it whole.",
        summary:
          "Ilka asked which way up Maren's drawing of a spiny creature from the reef's pages should go. Dig a Hallucigenia out of the page stone in Stillwater Lagoon and take it to Ilka on Greypine Heights.",
        reminder: "A whole spiny one, from the reef's pages, for Ilka.",
        complete: [
          "From Maren? Let me see it in the light. ...There. Where the stone is darker, at this end, that's its head. And the legs come down from the belly, in pairs, soft as a grub's.",
          "The spines are on its back! She drew it walking on its spines with its feet in the air.",
          "I'll paint it the right way up. And I'll paint hers next to it, so people see how easy it is to read a stone wrong, even for the best reader there is. Tell her I said that last part.",
        ],
      },
      fr: {
        title: "Dans quel sens",
        offer: [
          "J'ai envoyé à Ilka mon dessin de la bête épineuse des pages, pour qu'elle la peigne sur son mur avec les autres. Elle me l'a renvoyé avec trois mots gravés dessus : dans quel sens ?",
          "Je l'ai dessinée marchant sur ses épines, ses pattes molles agitées au-dessus d'elle. Ça avait l'air étrange, mais tout a l'air étrange là-dessous.",
          "Dégage-lui une bête entière et porte-la-lui sur les hauteurs. Un corps dans la pierre se lit mieux que mes gribouillis.",
        ],
        accepted: "Ilka est à Coldspring, sur les hauteurs. Elle la voudra entière.",
        summary:
          "Ilka a demandé dans quel sens mettre le dessin que Maren a fait d'une bête épineuse des pages du récif. Dégage un Hallucigenia de la pierre-page à Stillwater Lagoon et porte-le à Ilka, sur Greypine Heights.",
        reminder: "Une bête épineuse entière, des pages du récif, pour Ilka.",
        complete: [
          "De la part de Maren ? Montre-la-moi à la lumière. ...Là. Où la pierre est plus sombre, à ce bout, c'est la tête. Et les pattes descendent du ventre, par paires, molles comme celles d'une larve.",
          "Les épines sont sur son dos ! Elle l'a dessinée marchant sur ses épines, les pieds en l'air.",
          "Je vais la peindre dans le bon sens. Et je peindrai la sienne à côté, pour qu'on voie comme il est facile de lire une pierre de travers, même pour la meilleure liseuse qui soit. Dis-lui que j'ai dit ça, cette dernière partie.",
        ],
      },
    },
  },
];

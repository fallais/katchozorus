import type { QuestContent } from "./questContent";

/**
 * The oldest stone, for those who dig: under Asi's band of spirals on the Saltreef headland lies a
 * dark stone, older still, with straight shells and sea scorpions in it.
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
];

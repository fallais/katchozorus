import type { QuestContent } from "./questContent";

/**
 * Stonestep's errands: a wing-beast as tall as a hut that vaults into the air, and the looping nose
 * inside an armoured grazer's skull.
 */
export const TITAN_PLAINS_QUESTS: readonly QuestContent[] = [
  {
    id: "the-leap",
    giverId: "olu",
    turnInId: "olu",
    requires: ["the-giants-country"],
    level: 79,
    objectives: [{ kind: "catch", speciesId: "quetzalcoatlus", mapId: "titan-plains", count: 1 }],
    reward: { xp: 10600, money: 2400, items: { "lily-root-broth": 3 } },
    text: {
      en: {
        title: "The Leap",
        offer: [
          "Up on the mesa rim there are wing-beasts as tall as a giraffe-neck... as tall as a hut, standing up. They walk around on their folded wings, picking off lizards like storks.",
          "But they fly too. I've seen them, high as the clouds. How does something that big get off the ground? Catch one, and make it show you.",
        ],
        accepted: "The mesa rim, north-east. They stalk the dry grass on all fours.",
        summary:
          "Olu wants to know how a Quetzalcoatlus as tall as a hut gets off the ground. Tame a Quetzalcoatlus on the Mesa Rim and bring it to Olu at Stonestep.",
        reminder: "One of the tall wing-beasts, from the mesa rim.",
        complete: [
          "It crouched down on its folded wings... and pushed! With its arms, like jumping over a log! Straight up, and then the wings opened.",
          "It doesn't run to take off. It vaults. Its arms are so strong it throws itself into the air.",
          "And its bones are hollow, like a bird's, so it isn't half as heavy as it looks. I'm going to try that. Off the hut roof.",
        ],
      },
      fr: {
        title: "Le bond",
        offer: [
          "Là-haut, au bord de la mesa, il y a des bêtes ailées aussi hautes qu'une hutte, debout. Elles marchent sur leurs ailes repliées et attrapent les lézards comme des cigognes.",
          "Mais elles volent aussi. Je les ai vues, aussi haut que les nuages. Comment une bête aussi grande quitte-t-elle le sol ? Attrapes-en une, et fais-lui te montrer.",
        ],
        accepted: "Le bord de la mesa, au nord-est. Elles arpentent l'herbe sèche à quatre pattes.",
        summary:
          "Olu veut savoir comment un Quetzalcoatlus aussi haut qu'une hutte quitte le sol. Apprivoise un Quetzalcoatlus sur le Mesa Rim et rapporte-le à Olu, à Stonestep.",
        reminder: "Une des grandes bêtes ailées, du bord de la mesa.",
        complete: [
          "Elle s'est accroupie sur ses ailes repliées... et elle a poussé ! Avec ses bras, comme pour sauter par-dessus un tronc ! Tout droit vers le haut, puis les ailes se sont ouvertes.",
          "Elle ne court pas pour décoller. Elle bondit. Ses bras sont si forts qu'elle se lance en l'air.",
          "Et ses os sont creux, comme ceux d'un oiseau, alors elle est deux fois moins lourde qu'elle n'en a l'air. Je vais essayer. Depuis le toit de la hutte.",
        ],
      },
    },
  },
  {
    id: "the-nose-in-the-armour",
    giverId: "kai",
    turnInId: "kai",
    requires: ["the-giants-walk"],
    level: 80,
    objectives: [{ kind: "show", speciesId: "euoplocephalus", count: 1 }],
    reward: { xp: 11000, money: 2500, items: { "stonewood-lure": 2 } },
    text: {
      en: {
        title: "The Nose in the Armour",
        offer: [
          "The armoured grazers out on the flats have a head like a box of bone, with a nose inside that's all loops and bends. I opened an old skull once, and the air passages wind round inside it like a snail's shell.",
          "Why would anything need a nose like that? Tame one and let me watch it breathe.",
        ],
        accepted: "Anywhere on the plains. They're the ones nothing bothers.",
        summary:
          "Kai found that a Euoplocephalus skull has looping air passages inside its nose. Tame a Euoplocephalus and show it to Kai at Stonestep.",
        reminder: "One of the box-headed armoured grazers.",
        complete: [
          "Listen to it breathe: in through those loops, slow and deep. And it smells everything. It turned toward the nests before I knew there was anything there.",
          "Out here in the sun, under all that armour, it must cook. I think the loops cool the air, and the blood with it, before it reaches the brain.",
          "A nose for smelling and a nose for cooling, all in one box. No wonder nothing bothers it.",
        ],
      },
      fr: {
        title: "Le nez dans l'armure",
        offer: [
          "Les brouteurs cuirassés des plaines ont une tête comme une boîte d'os, avec à l'intérieur un nez tout en boucles et en virages. J'ai ouvert un vieux crâne, un jour, et les passages de l'air s'y enroulent comme une coquille d'escargot.",
          "Pourquoi une bête aurait-elle besoin d'un nez pareil ? Apprivoises-en une et laisse-moi la regarder respirer.",
        ],
        accepted: "N'importe où dans les plaines. Ce sont celles que rien ne dérange.",
        summary:
          "Kai a découvert que le crâne d'un Euoplocephalus cache des passages d'air en boucles dans son nez. Apprivoise un Euoplocephalus et montre-le à Kai, à Stonestep.",
        reminder: "Un des brouteurs cuirassés à tête de boîte.",
        complete: [
          "Écoute-la respirer : par ces boucles, lentement et profondément. Et elle sent tout. Elle s'est tournée vers les nids avant même que je sache qu'il y avait quelque chose.",
          "Ici, en plein soleil, sous toute cette armure, elle doit cuire. Je crois que les boucles rafraîchissent l'air, et le sang avec, avant qu'il arrive au cerveau.",
          "Un nez pour sentir et un nez pour se rafraîchir, tout dans une même boîte. Pas étonnant que rien ne la dérange.",
        ],
      },
    },
  },
];

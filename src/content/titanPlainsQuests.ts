import type { QuestContent } from "./questContent";

/**
 * Stonestep's errands: a wing-beast as tall as a hut that vaults into the air, the looping nose
 * inside an armoured grazer's skull, a giant that started as small as anything on the plains, and a
 * long-neck that bluffs with its spines.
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
  {
    id: "the-smallest-start",
    giverId: "ume",
    turnInId: "ume",
    requires: ["nests-in-the-dust"],
    level: 80,
    objectives: [
      {
        kind: "visit",
        mapId: "titan-plains",
        area: "Giants' Walk",
        count: 1,
      },
    ],
    reward: {
      xp: 11000,
      money: 2500,
      items: {
        "lily-root-broth": 3,
      },
    },
    text: {
      en: {
        title: "The Smallest Start",
        offer: [
          "I count the hatchlings. I can hold one in two hands. The grown giants I only see from far off, walking the line, the ground shaking under them.",
          "Every year I tell myself the same thing: one comes out of the other. And every year I don't believe it.",
          "Go out to the Giants' Walk and stand next to one. Then come back and tell me how big it is, next to you.",
        ],
        accepted:
          "West of the village, where the ground is trodden flat. Stand still and let one pass.",
        summary:
          "Ume can hold a hatchling in two hands and can't believe it grows into a giant. Go to the Giants' Walk in the Titan Plains, stand next to one, then return to Ume at Stonestep.",
        reminder: "The Giants' Walk, west of the village. Stand next to one.",
        complete: [
          "Its knee above your head? Here. Hold this one. Now think of that knee.",
          "An egg can't grow big. The shell would have to be too thick for the chick to breathe through, or to break out of. So the biggest beast that walks starts out no bigger than a lizard, and grows the rest out here in the dust, alone.",
          "I'll keep counting. Every one I count, one day, might shake the ground.",
        ],
      },
      fr: {
        title: "Le plus petit départ",
        offer: [
          "Je compte les nouveau-nés. J'en tiens un dans mes deux mains. Les géants adultes, je ne les vois que de loin, sur la ligne, le sol qui tremble sous eux.",
          "Chaque année, je me répète la même chose : l'un sort de l'autre. Et chaque année, je n'y crois pas.",
          "Va sur le Giants' Walk et tiens-toi à côté de l'un d'eux. Puis reviens me dire quelle taille il a, à côté de toi.",
        ],
        accepted:
          "À l'ouest du village, là où le sol est piétiné à plat. Reste immobile et laisse-en passer un.",
        summary:
          "Ume tient un nouveau-né dans ses deux mains et n'arrive pas à croire qu'il devient un géant. Va sur le Giants' Walk, dans les Titan Plains, tiens-toi à côté de l'un d'eux, puis retourne voir Ume à Stonestep.",
        reminder: "Le Giants' Walk, à l'ouest du village. Tiens-toi à côté de l'un d'eux.",
        complete: [
          "Son genou au-dessus de ta tête ? Tiens. Prends celui-ci. Maintenant, pense à ce genou.",
          "Un œuf ne peut pas être grand. La coquille devrait être trop épaisse pour que le petit respire à travers, ou pour qu'il la casse. Alors la plus grande bête qui marche commence pas plus grosse qu'un lézard, et fait tout le reste de sa croissance ici, dans la poussière, seule.",
          "Je continuerai à compter. Chacun de ceux que je compte fera peut-être un jour trembler le sol.",
        ],
      },
    },
  },
  {
    id: "the-neck-of-spears",
    giverId: "kai",
    turnInId: "kai",
    requires: ["the-nose-in-the-armour"],
    level: 80,
    objectives: [
      {
        kind: "catch",
        speciesId: "amargasaurus",
        mapId: "titan-plains",
        count: 1,
      },
    ],
    reward: {
      xp: 11200,
      money: 2550,
      items: {
        "frill-splint": 2,
      },
    },
    text: {
      en: {
        title: "The Neck of Spears",
        offer: [
          "I followed a horned one yesterday. It was stalking a long-neck, a small one, on its own by the mesa. Easy meat. I'd have bet my knife on it.",
          "Then the long-neck put its head down, and there were spears all along its neck. Two rows. The horned one looked at that, and it turned round and left.",
          "I've never seen one of those walk away hungry from anything. Bring me the one with the spears.",
        ],
        accepted: "Up by the mesa rim. Come at it from the side. You'll see why.",
        summary:
          "Kai saw a small long-neck turn away a Carnotaurus with two rows of spines on its neck. Tame an Amargasaurus on the Titan Plains and bring it to Kai at Stonestep.",
        reminder: "The long-neck with the spears, by the mesa rim.",
        complete: [
          "Easy, easy. Let me touch one. Huh. It bends! It's thin as a reed. You couldn't stab a lizard with that.",
          "So it never fought at all. It bowed, and the horned one saw a wall of spears, and that was enough.",
          "My father used to stand on a rock and hold his cloak open when a hunter came. He was a small man. Nothing ever tried him. I should have known this trick when I saw it.",
        ],
      },
      fr: {
        title: "Le cou aux lances",
        offer: [
          "Hier, j'ai suivi un cornu. Il traquait un long-cou, un petit, seul près de la mesa. Une proie facile. J'aurais parié mon couteau.",
          "Et puis le long-cou a baissé la tête, et il y avait des lances tout le long de son cou. Deux rangées. Le cornu a regardé ça, il a fait demi-tour et il est parti.",
          "Je n'en ai jamais vu un renoncer à un repas. Amène-moi celui qui porte les lances.",
        ],
        accepted: "Là-haut, près du bord de la mesa. Approche-le par le côté. Tu verras pourquoi.",
        summary:
          "Kai a vu un petit long-cou faire fuir un Carnotaurus avec les deux rangées d'épines de son cou. Apprivoise un Amargasaurus dans les Titan Plains et amène-le à Kai, à Stonestep.",
        reminder: "Le long-cou aux lances, près du bord de la mesa.",
        complete: [
          "Doucement, doucement. Laisse-moi en toucher une. Tiens. Ça plie ! C'est fin comme un roseau. On ne percerait pas un lézard avec ça.",
          "Alors il ne s'est pas battu du tout. Il s'est incliné, le cornu a vu un mur de lances, et ça a suffi.",
          "Mon père montait sur un rocher et ouvrait grand son manteau quand un chasseur approchait. C'était un petit homme. Rien ne s'est jamais frotté à lui. J'aurais dû reconnaître le truc.",
        ],
      },
    },
  },
];

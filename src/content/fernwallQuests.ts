import type { QuestContent } from "./questContent";

/**
 * Side roads in Highnest: Nilo, too young to sit up with the nests, wants to see how the small
 * creatures of the highlands get off the ground, and then every other way to fly the player has met.
 * Teru looks at why the early giants walk on two legs or on four.
 */
export const FERNWALL_QUESTS: readonly QuestContent[] = [
  {
    id: "the-leaf-that-falls-up",
    giverId: "nilo",
    turnInId: "nilo",
    requires: ["up-the-fernwall"],
    level: 58,
    objectives: [
      { kind: "catch", speciesId: "sharovipteryx", mapId: "fernwall-highlands", count: 1 },
    ],
    reward: { xp: 5600, money: 1200, items: {} },
    text: {
      en: {
        title: "The Leaf That Falls Up",
        offer: [
          "Have you seen the leaf-gliders? They sit on a fern, and then they jump, and they open out like a leaf, and they don't fall. They go across.",
          "Teru won't let me catch one. She says I'll squash it. You won't squash it. Will you get me one?",
        ],
        accepted: "They're all over the ferns. Look for a leaf that jumps.",
        summary:
          "Nilo wants to see a leaf-glider up close. Tame a Sharovipteryx in Fernwall Highlands and bring it to Nilo.",
        reminder: "A leaf-glider. Please don't squash it.",
        complete: [
          "Oh. Oh, look at its legs! It isn't its arms. The wing is on its back legs, all the way to its tail. Its arms are tiny.",
          "So you can fly with your legs. I'm going to try it. Off a very low rock. Don't tell Teru.",
        ],
      },
      fr: {
        title: "La feuille qui tombe vers le haut",
        offer: [
          "Tu as vu les planeurs-feuilles ? Ils sont assis sur une fougère, et puis ils sautent, et ils s'ouvrent comme une feuille, et ils ne tombent pas. Ils traversent.",
          "Teru ne veut pas que j'en attrape un. Elle dit que je vais l'écraser. Toi, tu ne l'écraseras pas. Tu m'en attrapes un ?",
        ],
        accepted: "Il y en a partout dans les fougères. Cherche une feuille qui saute.",
        summary:
          "Nilo veut voir un planeur-feuille de près. Apprivoise un Sharovipteryx dans les Fernwall Highlands et amène-le à Nilo.",
        reminder: "Un planeur-feuille. S'il te plaît, ne l'écrase pas.",
        complete: [
          "Oh. Oh, regarde ses pattes ! Ce n'est pas avec ses bras. L'aile est sur ses pattes de derrière, jusqu'à la queue. Ses bras sont tout petits.",
          "Alors on peut voler avec ses jambes. Je vais essayer. D'un tout petit rocher. Ne le dis pas à Teru.",
        ],
      },
    },
  },
  {
    id: "hands-for-wings",
    giverId: "nilo",
    turnInId: "nilo",
    requires: ["the-leaf-that-falls-up"],
    level: 59,
    objectives: [
      { kind: "catch", speciesId: "preondactylus", mapId: "fernwall-highlands", count: 1 },
    ],
    reward: { xp: 6000, money: 1300, items: {} },
    text: {
      en: {
        title: "Hands for Wings",
        offer: [
          "Teru says the little fliers at the tarn don't fly like the leaf-gliders. She says they fly with their hands. Hands!",
          "I'm not allowed past the ledges. Bring me one, and I'll look at its hands.",
        ],
        accepted: "The tarn, south-west, under the ledges. They drop off the rocks at dusk.",
        summary:
          "Teru told Nilo that the small fliers at the tarn fly with their hands. Tame a Preondactylus at the Tarn Ledges and bring it to Nilo.",
        reminder: "A flier from the tarn. I want to see its hands.",
        complete: [
          "One finger! One long finger, longer than its whole body, and the wing hangs off it like a hide off a pole.",
          "So that's two ways up. Legs, or one finger. And the giants don't fly at all, and they walked further than anyone.",
          "When I'm grown, I'm going to walk the other line on the wall. Teru says nobody has. I'll be the first.",
        ],
      },
      fr: {
        title: "Des mains pour ailes",
        offer: [
          "Teru dit que les petits voleurs du lac ne volent pas comme les planeurs-feuilles. Elle dit qu'ils volent avec leurs mains. Leurs mains !",
          "Je n'ai pas le droit d'aller plus loin que les corniches. Ramène-m'en un, et je regarderai ses mains.",
        ],
        accepted:
          "Le lac, au sud-ouest, sous les corniches. Ils se laissent tomber des rochers au crépuscule.",
        summary:
          "Teru a dit à Nilo que les petits voleurs du lac volent avec leurs mains. Apprivoise un Preondactylus aux corniches du Lac et amène-le à Nilo.",
        reminder: "Un voleur du lac. Je veux voir ses mains.",
        complete: [
          "Un doigt ! Un seul long doigt, plus long que tout son corps, et l'aile pend dessus comme une peau sur un bâton.",
          "Alors ça fait deux façons de monter. Les jambes, ou un seul doigt. Et les géants ne volent pas du tout, et ce sont eux qui ont marché le plus loin.",
          "Quand je serai grand, je marcherai l'autre file du mur. Teru dit que personne ne l'a fait. Je serai le premier.",
        ],
      },
    },
  },
  {
    id: "every-way-up",
    giverId: "nilo",
    turnInId: "nilo",
    requires: ["hands-for-wings"],
    level: 60,
    objectives: [
      { kind: "show", speciesId: "yi", count: 1 },
      { kind: "show", speciesId: "coelurosauravus", count: 1 },
      { kind: "show", speciesId: "archaeopteryx", count: 1 },
    ],
    reward: { xp: 6400, money: 1400, items: { "clear-amber": 2 } },
    text: {
      en: {
        title: "Every Way Up",
        offer: [
          "You came from the other side of the smoke, didn't you? Teru says there are fliers there too.",
          "I've got two ways up now. Legs, and one finger. Are there more? If there are, bring them to me. All of them, so I can see them side by side.",
        ],
        accepted: "Bring them here. I'll wait. I'm very good at waiting. Teru says I'm not.",
        summary:
          "Nilo knows two ways to fly and wants to see the others side by side. Bring a Yi, a Coelurosauravus and an Archaeopteryx in your team to Nilo at Highnest.",
        reminder: "All of them, side by side. Please.",
        complete: [
          "One, two, three... five! Five ways!",
          "Legs. One long finger. A rod of bone out of the wrist. A row of rods out of the sides. And feathers, all along the arms.",
          "None of them copied anybody. They each found their own way up.",
          "So there must be a sixth, somewhere nobody's looked yet. I'm going to find it.",
        ],
      },
      fr: {
        title: "Toutes les façons de monter",
        offer: [
          "Tu viens de l'autre côté de la fumée, hein ? Teru dit qu'il y a des voleurs là-bas aussi.",
          "Moi, j'ai deux façons de monter, maintenant. Les jambes, et un seul doigt. Il y en a d'autres ? S'il y en a, amène-les-moi. Toutes, que je les voie côte à côte.",
        ],
        accepted: "Amène-les ici. J'attendrai. Je suis très fort pour attendre. Teru dit que non.",
        summary:
          "Nilo connaît deux façons de voler et veut voir les autres côte à côte. Amène à Nilo, à Highnest, un Yi, un Coelurosauravus et un Archaeopteryx dans ton équipe.",
        reminder: "Toutes, côte à côte. S'il te plaît.",
        complete: [
          "Un, deux, trois... cinq ! Cinq façons !",
          "Les jambes. Un seul long doigt. Une tige d'os au poignet. Une rangée de tiges sur les flancs. Et des plumes, tout le long des bras.",
          "Aucun n'a copié personne. Chacun a trouvé sa façon à lui de monter.",
          "Alors il doit y en avoir une sixième, quelque part où personne n'a encore regardé. Je vais la trouver.",
        ],
      },
    },
  },
  {
    id: "hands-that-wont-turn",
    giverId: "teru",
    turnInId: "teru",
    requires: ["mouse-small"],
    level: 59,
    objectives: [
      {
        kind: "catch",
        speciesId: "plateosaurus",
        mapId: "fernwall-highlands",
        count: 1,
      },
    ],
    reward: {
      xp: 6600,
      money: 1400,
      items: {
        "forkfern-tea": 2,
      },
    },
    text: {
      en: {
        title: "Hands That Won't Turn",
        offer: [
          "You've seen the little ones on the Hatchling Slope: they hatch on four legs, and the grown ones walk on two. I've counted that all my life without asking why.",
          "Then yesterday a two-legged one fell by the tarns, and it couldn't put its hands down to get up. It rolled, and kicked, and got up on its back legs alone.",
          "Tame me one of the two-legged ones. I want to look at those hands.",
        ],
        accepted: "They browse along the Tarn Ledges and the Oldest Slope. Tall, when they stand.",
        summary:
          "Teru saw a fallen two-legged giant that couldn't put its hands down to get up. Tame a Plateosaurus in the Fernwall Highlands and bring it to Teru.",
        reminder: "One of the two-legged ones, from the Tarn Ledges or the Oldest Slope.",
        complete: [
          "Hold its arm. Gently. Now try to turn the hand flat to the ground. ...It won't go.",
          "The palms face each other, always, as if it were about to clap. It can hold a branch, but it can't stand on those hands.",
          "So when it grows up, it can't walk on its hands. It has to rise onto its back legs and stay there. The hands decided, not the creature.",
        ],
      },
      fr: {
        title: "Des mains qui ne tournent pas",
        offer: [
          "Tu as vu les petits sur la Hatchling Slope : ils naissent sur quatre pattes, et les adultes marchent sur deux. J'ai compté ça toute ma vie sans jamais demander pourquoi.",
          "Puis hier, un des deux-pattes est tombé près des lacs, et il n'a pas pu poser les mains pour se relever. Il a roulé, il a donné des coups de pattes, et il s'est relevé sur ses pattes arrière seules.",
          "Apprivoise-moi un des deux-pattes. Je veux regarder ces mains.",
        ],
        accepted:
          "Ils broutent le long des Tarn Ledges et sur l'Oldest Slope. Grands, quand ils se dressent.",
        summary:
          "Teru a vu un géant à deux pattes tombé qui ne pouvait pas poser les mains pour se relever. Apprivoise un Plateosaurus dans les Fernwall Highlands et amène-le à Teru.",
        reminder: "Un des deux-pattes, des Tarn Ledges ou de l'Oldest Slope.",
        complete: [
          "Tiens-lui le bras. Doucement. Maintenant, essaie de tourner la main à plat vers le sol. ...Elle ne va pas.",
          "Les paumes se font face, toujours, comme s'il allait applaudir. Il peut tenir une branche, mais pas se tenir sur ces mains-là.",
          "Alors une fois grand, il ne peut pas marcher sur les mains. Il doit se dresser sur ses pattes arrière et y rester. Ce sont les mains qui ont décidé, pas la bête.",
        ],
      },
    },
  },
  {
    id: "down-on-all-fours",
    giverId: "teru",
    turnInId: "teru",
    requires: ["hands-that-wont-turn"],
    level: 60,
    objectives: [
      {
        kind: "catch",
        speciesId: "riojasaurus",
        mapId: "fernwall-highlands",
        count: 1,
      },
    ],
    reward: {
      xp: 7000,
      money: 1500,
      items: {
        "forkfern-balm": 3,
      },
    },
    text: {
      en: {
        title: "Down on All Fours",
        offer: [
          "Then there's the other kind on the Oldest Slope. Heavier, longer in the neck, and it never gets up on two legs at all. Four, always, like the giants in the painting.",
          "If the two-legged ones can't walk on their hands, how does this one manage? Something has to be different.",
          "Tame me one from the Oldest Slope. Then I'll know what to write in the count.",
        ],
        accepted: "The Oldest Slope. It'll be the biggest thing up there that isn't a hill.",
        summary:
          "On the Oldest Slope a heavier giant walks only on four legs. Tame a Riojasaurus in the Fernwall Highlands and bring it to Teru.",
        reminder: "The four-legged one, from the Oldest Slope.",
        complete: [
          "Feel the front legs: thick as trunks, and the hand goes down flat on the ground.",
          "And there's an old one that died on this slope before I was born. Its backbones are hollow inside, light as reed. All that size, and less weight to carry than you'd think.",
          "Hollow bones, and front legs to share the load. So that's how you grow big: you come down onto four legs and stay there. We wardens only ever wrote down how many. Now we'll write down how.",
        ],
      },
      fr: {
        title: "À quatre pattes",
        offer: [
          "Et puis il y a l'autre espèce, sur l'Oldest Slope. Plus lourde, le cou plus long, et elle ne se dresse jamais sur deux pattes. Quatre, toujours, comme les géants de la peinture.",
          "Si les deux-pattes ne peuvent pas marcher sur les mains, comment celle-ci fait-elle ? Il faut bien que quelque chose soit différent.",
          "Apprivoise-m'en un sur l'Oldest Slope. Je saurai quoi écrire dans le compte.",
        ],
        accepted:
          "L'Oldest Slope. Ce sera la plus grosse chose là-haut qui ne soit pas une colline.",
        summary:
          "Sur l'Oldest Slope, un géant plus lourd ne marche que sur quatre pattes. Apprivoise un Riojasaurus dans les Fernwall Highlands et amène-le à Teru.",
        reminder: "Celui à quatre pattes, de l'Oldest Slope.",
        complete: [
          "Touche les pattes avant : épaisses comme des troncs, et la main se pose à plat sur le sol.",
          "Et il y en a un vieux qui est mort sur cette pente avant ma naissance. Ses vertèbres sont creuses à l'intérieur, légères comme du roseau. Toute cette taille, et moins de poids à porter qu'on ne croirait.",
          "Des os creux, et des pattes avant pour partager la charge. Voilà comment on devient grand : on redescend sur quatre pattes et on y reste. Nous, les gardiens, n'avons jamais noté que combien. Maintenant, on notera comment.",
        ],
      },
    },
  },
];

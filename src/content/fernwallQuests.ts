import type { QuestContent } from "./questContent";

/**
 * A side road in Highnest: Nilo, too young to sit up with the nests, wants to see how the small
 * creatures of the highlands get off the ground.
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
];

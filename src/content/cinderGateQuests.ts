import type { QuestContent } from "./questContent";

/**
 * A side road in Stonefire: Garo the ash-tracker finds the giant's three-toed tracks every morning,
 * no longer than a hand, and sees that here the three-toed hunters are the few, not the kings.
 */
export const CINDER_GATE_QUESTS: readonly QuestContent[] = [
  {
    id: "small-three-toes",
    giverId: "garo",
    turnInId: "garo",
    requires: ["teeth-in-the-ash"],
    level: 42,
    objectives: [{ kind: "catch", speciesId: "herrerasaurus", mapId: "cinder-gate", count: 1 }],
    reward: { xp: 3200, money: 700, items: { "clear-amber": 2 } },
    text: {
      en: {
        title: "Small Three-Toes",
        offer: [
          "You came out of the smoke from the Red Cliffs side. Then tell me something. The tracks your elder found, the ones that started all this: what were they like?",
          "Three toes, deep claws, a stride as long as a hut. That's what Abri heard. I find tracks like that in the ash every morning. Three toes, deep claws. Only they're no longer than my hand.",
          "Tame me whatever makes them. I want to see if your giant has a little brother.",
        ],
        accepted: "Out in the ash fields. They're quick, and there aren't many.",
        summary:
          "Garo the ash-tracker finds tracks every morning like the giant's that Ysa read in Verdant Hollow, but no longer than a hand. Tame a Herrerasaurus in Cinder Gate and bring it to Garo in Stonefire.",
        reminder: "Three toes, small. Quick, and there aren't many of them.",
        complete: [
          "There. Three toes to stand on, a little one held up off the ground, and claws curved like fishhooks.",
          "Your giant walked like this. Not a brother, then. More like a grandmother's grandmother.",
          "And this is the biggest hunter on three toes we've got. Everything else that hunts here goes on four, low to the ground, like the Saurosuchus.",
        ],
      },
      fr: {
        title: "Petits trois-doigts",
        offer: [
          "Tu viens de la fumée, du côté des Red Cliffs. Alors dis-moi une chose. Les traces que ton ancienne a trouvées, celles qui ont tout commencé : elles ressemblaient à quoi ?",
          "Trois doigts, des griffes profondes, une foulée longue comme une hutte. C'est ce qu'Abri a entendu. Je trouve des traces comme ça dans la cendre tous les matins. Trois doigts, des griffes profondes. Sauf qu'elles ne sont pas plus longues que ma main.",
          "Apprivoise-moi ce qui les laisse. Je veux voir si ton géant a un petit frère.",
        ],
        accepted: "Dans les champs de cendres. Ils sont vifs, et il n'y en a pas beaucoup.",
        summary:
          "Garo, pisteur des cendres, trouve chaque matin des traces comme celles du géant qu'Ysa a lues à Verdant Hollow, mais pas plus longues qu'une main. Apprivoise un Herrerasaurus à Cinder Gate et amène-le à Garo, à Stonefire.",
        reminder: "Trois doigts, petits. Vifs, et il n'y en a pas beaucoup.",
        complete: [
          "Voilà. Trois doigts pour se tenir, un petit relevé au-dessus du sol, et des griffes courbes comme des hameçons.",
          "Ton géant marchait comme ça. Pas un frère, alors. Plutôt la grand-mère de sa grand-mère.",
          "Et c'est le plus grand chasseur sur trois doigts qu'on ait ici. Tout ce qui chasse d'autre va à quatre pattes, au ras du sol, comme les Saurosuchus.",
        ],
      },
    },
  },
  {
    id: "ten-for-every-one",
    giverId: "garo",
    turnInId: "garo",
    requires: ["small-three-toes"],
    level: 43,
    objectives: [{ kind: "defeat", speciesId: "hyperodapedon", mapId: "cinder-gate", count: 4 }],
    reward: { xp: 3400, money: 750, items: { "horsetail-poultice": 2 } },
    text: {
      en: {
        title: "Ten for Every One",
        offer: [
          "I've been counting since you brought me the little three-toe. For every one of those in the ash, I see ten of the beaked ones, the Hyperodapedon. And they're cropping the seed-ferns down to the stalk.",
          "The weavers need those ferns. Drive the beaked ones off the near fields, four of them, then come and sit by the fire with me.",
        ],
        accepted: "Count while you're out there. You'll see what I mean.",
        summary:
          "The beaked Hyperodapedon outnumber the three-toed hunters ten to one in Cinder Gate, and they are cropping the seed-ferns Stonefire's weavers need. Beat four Hyperodapedon in Cinder Gate, then return to Garo.",
        reminder: "Four of the beaked ones. And count.",
        complete: [
          "Ten to one, wasn't it? I count the same every season.",
          "So here the three-toed are the few. Small, and quick, and they keep out of everyone's way. In your land, you say, they're the giants, and everything else keeps out of theirs.",
          "Somewhere between here and there the world turned over. I'd give a lot to know what turned it.",
        ],
      },
      fr: {
        title: "Dix pour un",
        offer: [
          "Je compte depuis que tu m'as amené le petit trois-doigts. Pour un de ceux-là dans la cendre, je vois dix des becs, les Hyperodapedon. Et ils broutent les fougères à graines jusqu'à la tige.",
          "Les tisserands ont besoin de ces fougères. Chasse les becs des champs les plus proches, quatre d'entre eux, puis viens t'asseoir au feu avec moi.",
        ],
        accepted: "Compte, pendant que tu y es. Tu verras ce que je veux dire.",
        summary:
          "À Cinder Gate, les Hyperodapedon à bec sont dix fois plus nombreux que les chasseurs à trois doigts, et ils broutent les fougères à graines dont les tisserands de Stonefire ont besoin. Bats quatre Hyperodapedon à Cinder Gate, puis retourne voir Garo.",
        reminder: "Quatre becs. Et compte.",
        complete: [
          "Dix pour un, hein ? Je compte la même chose à chaque saison.",
          "Alors ici, les trois-doigts sont les rares. Petits, vifs, et ils s'écartent du chemin de tout le monde. Chez toi, tu dis que ce sont les géants, et que c'est tout le reste qui s'écarte du leur.",
          "Quelque part entre ici et là-bas, le monde s'est retourné. Je donnerais cher pour savoir ce qui l'a retourné.",
        ],
      },
    },
  },
];

import type { QuestContent } from "./questContent";

/**
 * Side roads in Stonefire: Garo the ash-tracker finds the giant's three-toed tracks every morning,
 * no longer than a hand, and sees that here the three-toed hunters are the few, not the kings.
 * Tesh the digger clears the slender hunters of eating their young, and finds the smallest
 * three-toe of all in the lowest floor of ash.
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
  {
    id: "bones-in-the-belly",
    giverId: "tesh",
    turnInId: "tesh",
    requires: ["what-the-ash-covers"],
    level: 42,
    objectives: [
      {
        kind: "catch",
        speciesId: "coelophysis",
        mapId: "cinder-gate",
        count: 1,
      },
    ],
    reward: {
      xp: 3200,
      money: 700,
      items: {
        "horsetail-poultice": 2,
      },
    },
    text: {
      en: {
        title: "Bones in the Belly",
        offer: [
          "I've found a slender three-toe in the ash, whole, lying the way it fell. And inside its ribs, little bones. A small one, swallowed.",
          "Half of Stonefire is already saying it: the slender ones eat their own young. Garo won't let the children near them now.",
          "Before that story sets hard, I want a living one to lay beside the stone one. Tame me a Coelophysis.",
        ],
        accepted: "They run in loose bands all over Cinder Gate. Quick, and all neck.",
        summary:
          "Tesh dug a Coelophysis out of the ash with small bones in its belly, and Stonefire says they eat their young. Tame a Coelophysis in Cinder Gate and bring it to Tesh.",
        reminder: "A living Coelophysis, to lay beside the one in the ash.",
        complete: [
          "Now look at its feet, then at the little bones. Not the same. The swallowed one has a row of armour down its back, and ankles like a crocodile's.",
          "It isn't its young at all. It's a little crocodile-cousin, the kind that runs on long legs through the ash beds.",
          "A meal, not a child. I'll tell Garo. Stories grow fast in ash country; you have to dig faster.",
        ],
      },
      fr: {
        title: "Des os dans le ventre",
        offer: [
          "J'ai trouvé un trois-doigts élancé dans la cendre, entier, couché comme il est tombé. Et dans ses côtes, de petits os. Un petit, avalé.",
          "La moitié de Stonefire le répète déjà : les élancés mangent leurs propres petits. Garo ne laisse plus les enfants les approcher.",
          "Avant que cette histoire ne durcisse, je veux un vivant à poser à côté de celui de pierre. Apprivoise-moi un Coelophysis.",
        ],
        accepted: "Ils courent en petites bandes dans tout Cinder Gate. Rapides, et tout en cou.",
        summary:
          "Tesh a sorti de la cendre un Coelophysis avec de petits os dans le ventre, et Stonefire dit qu'ils mangent leurs petits. Apprivoise un Coelophysis à Cinder Gate et amène-le à Tesh.",
        reminder: "Un Coelophysis vivant, à poser à côté de celui de la cendre.",
        complete: [
          "Maintenant, regarde ses pieds, puis les petits os. Ce n'est pas pareil. Celui qui a été avalé a une rangée de cuirasse le long du dos, et des chevilles de crocodile.",
          "Ce n'est pas du tout son petit. C'est un petit cousin des crocodiles, de ceux qui courent sur leurs longues pattes dans les bancs de cendre.",
          "Un repas, pas un enfant. Je vais le dire à Garo. Les histoires poussent vite au pays de la cendre ; il faut creuser plus vite qu'elles.",
        ],
      },
    },
  },
  {
    id: "the-lowest-floor",
    giverId: "tesh",
    turnInId: "tesh",
    requires: ["bones-in-the-belly"],
    level: 43,
    objectives: [
      {
        kind: "catch",
        speciesId: "eoraptor",
        mapId: "cinder-gate",
        count: 1,
      },
    ],
    reward: {
      xp: 3300,
      money: 700,
      items: {
        "emberroot-tonic": 1,
      },
    },
    text: {
      en: {
        title: "The Lowest Floor",
        offer: [
          "Every fall of ash lays a floor, and I've been digging down through them for a week, under the big hunters, under the beaked grubbers. Today I reached the lowest floor I've ever found.",
          "Almost nothing down there. A few bones of a three-toe no longer than my arm, with hands that could grip, and teeth for meat at the back and for leaves at the front.",
          "I think its kind still runs about the Gate. Small, quick, eats anything. Tame one and bring it here, and I'll know whether the floor is telling the truth.",
        ],
        accepted: "Try the ash beds and the black flows. It won't stand and fight; it'll run.",
        summary:
          "In the lowest floor of ash Tesh has ever reached, she found a small three-toe with gripping hands. Tame an Eoraptor in Cinder Gate and bring it to Tesh.",
        reminder: "A small three-toe with gripping hands, from the ash beds or the black flows.",
        complete: [
          "Same hands, same teeth. It's the one from the lowest floor.",
          "So under everything, before the big ones, a three-toe was this: a little runner that ate what it found and kept out of the way.",
          "Every giant on the Smoke Road, every hunter in Ysa's painting, starts down there with something this size. I'll need a longer spade.",
        ],
      },
      fr: {
        title: "Le sol le plus bas",
        offer: [
          "Chaque chute de cendre pose un sol, et ça fait une semaine que je les traverse en creusant, sous les grands chasseurs, sous les fouilleurs à bec. Aujourd'hui, j'ai atteint le sol le plus bas que j'aie jamais trouvé.",
          "Presque rien, là-dessous. Quelques os d'un trois-doigts pas plus long que mon bras, avec des mains qui savaient saisir, et des dents pour la viande au fond et pour les feuilles devant.",
          "Je crois que son espèce court encore dans Cinder Gate. Petite, rapide, elle mange de tout. Apprivoises-en un et amène-le ici : je saurai si le sol dit vrai.",
        ],
        accepted:
          "Essaie les bancs de cendre et les coulées noires. Il ne restera pas à se battre ; il filera.",
        summary:
          "Dans le sol de cendre le plus bas qu'elle ait jamais atteint, Tesh a trouvé un petit trois-doigts aux mains qui saisissent. Apprivoise un Eoraptor à Cinder Gate et amène-le à Tesh.",
        reminder:
          "Un petit trois-doigts aux mains qui saisissent, des bancs de cendre ou des coulées noires.",
        complete: [
          "Mêmes mains, mêmes dents. C'est celui du sol le plus bas.",
          "Alors sous tout le reste, avant les grands, un trois-doigts, c'était ça : un petit coureur qui mangeait ce qu'il trouvait et se tenait à l'écart.",
          "Chaque géant de la Smoke Road, chaque chasseur de la peinture d'Ysa, commence là-dessous avec quelque chose de cette taille. Il va me falloir une bêche plus longue.",
        ],
      },
    },
  },
];

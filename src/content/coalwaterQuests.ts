import type { QuestContent } from "./questContent";

/**
 * Peatlight's errands: the beast behind a skull with no body, and a shark that leaves only its teeth.
 */
export const COALWATER_QUESTS: readonly QuestContent[] = [
  {
    id: "only-a-skull",
    giverId: "fenn",
    turnInId: "fenn",
    requires: ["the-warm-coils"],
    level: 82,
    objectives: [
      {
        kind: "catch",
        speciesId: "andrewsarchus",
        mapId: "coalwater",
        count: 1,
      },
    ],
    reward: {
      xp: 12000,
      money: 2700,
      items: {
        "black-glass-lure": 2,
      },
    },
    text: {
      en: {
        title: "Only a Skull",
        offer: [
          "I dug a skull out of the peat once. As long as my arm and half again, and all jaw. I hung it over my door. Everybody asks what it was, and I have to say: a skull.",
          "I've looked for the rest for years. No leg, no rib, nothing. Just that head.",
          "But something comes down to the Old Bank at night and cracks turtles. I hear it. Catch it, and I'll finally know what goes behind my skull.",
        ],
        accepted:
          "The Old Bank, north-east, this side of the river. Bring something for it to chew.",
        summary:
          "Fenn owns a huge skull and has never found the rest of the animal. Tame an Andrewsarchus at the Old Bank and bring it to Fenn at Peatlight.",
        reminder: "The turtle-cracker, from the Old Bank to the north-east.",
        complete: [
          "That's him! That's my skull with a beast on the end of it!",
          "Look at the toes, though. I expected claws, with a face like that. Those are nearly hooves. He's no wolf. He's closer to a pig, or to Cass's whales.",
          "I had one piece and I built a whole wolf behind it in my head. Every time I looked at the door. Funny how you do that.",
        ],
      },
      fr: {
        title: "Rien qu'un crâne",
        offer: [
          "Un jour, j'ai sorti un crâne de la tourbe. Long comme mon bras et la moitié d'un autre, et tout en mâchoires. Je l'ai accroché au-dessus de ma porte. Tout le monde demande ce que c'était, et je dois répondre : un crâne.",
          "J'ai cherché le reste pendant des années. Pas une patte, pas une côte, rien. Juste cette tête.",
          "Mais la nuit, quelque chose descend à l'Old Bank et croque des tortues. Je l'entends. Attrape-le, et je saurai enfin ce qui va derrière mon crâne.",
        ],
        accepted:
          "L'Old Bank, au nord-est, de ce côté-ci de la rivière. Apporte-lui quelque chose à mâcher.",
        summary:
          "Fenn possède un crâne énorme et n'a jamais trouvé le reste de l'animal. Apprivoise un Andrewsarchus à l'Old Bank et amène-le à Fenn, à Peatlight.",
        reminder: "Le croqueur de tortues, de l'Old Bank, au nord-est.",
        complete: [
          "C'est lui ! C'est mon crâne avec une bête au bout !",
          "Regarde ses doigts, par contre. Avec une tête pareille, je m'attendais à des griffes. On dirait presque des sabots. Ce n'est pas un loup. Il est plus proche d'un cochon, ou des baleines de Cass.",
          "J'avais un seul morceau, et dans ma tête j'avais construit un loup entier derrière. Chaque fois que je regardais la porte. C'est drôle, comme on fait ça.",
        ],
      },
    },
  },
  {
    id: "what-a-shark-leaves",
    giverId: "cass",
    turnInId: "maren",
    requires: ["the-tooth-in-the-bay"],
    level: 84,
    objectives: [],
    reward: {
      xp: 13200,
      money: 3000,
      items: {
        "feather-amber": 2,
      },
    },
    text: {
      en: {
        title: "What a Shark Leaves",
        offer: [
          "I've got nine hundred of these teeth. I counted. And not one bone. No rib, no jaw. A beast that size, and it leaves nothing but teeth!",
          "You said you know a woman who reads stones, back where you come from. Take her this one. It's the biggest I've got.",
          "Ask her where the rest of the shark goes.",
        ],
        accepted: "It's sharp still. Wrap it in something.",
        summary:
          "Cass has found nine hundred giant shark teeth and never a bone. Take the biggest tooth to Maren the Stone-Reader at Flatstone, by Stillwater Lagoon in Laurasia.",
        reminder: "Maren, at Flatstone, by Stillwater Lagoon. Mind your fingers on the edge.",
        complete: [
          "Give it here. Oh! Look at the edge, like a fine saw. And from so far up the pile of years that I've no page for it.",
          "Nine hundred teeth and no bones. Then it had none, child. Press your ear. Go on, bend it. That's what a shark is built of. It rots before the mud can keep it.",
          "And it sheds teeth all its life, row after row, thousands of them. So the sea floor remembers only its bite.",
          "Tell your friend she isn't missing anything. She has all of the shark that there is to have.",
        ],
      },
      fr: {
        title: "Ce que laisse un requin",
        offer: [
          "J'ai neuf cents de ces dents. Je les ai comptées. Et pas un os. Pas une côte, pas une mâchoire. Une bête de cette taille, et elle ne laisse que des dents !",
          "Tu disais connaître une femme qui lit les pierres, là d'où tu viens. Apporte-lui celle-ci. C'est la plus grosse que j'aie.",
          "Demande-lui où passe le reste du requin.",
        ],
        accepted: "Elle coupe encore. Enveloppe-la dans quelque chose.",
        summary:
          "Cass a trouvé neuf cents dents de requin géant, et jamais un os. Apporte la plus grosse à Maren, la liseuse de pierres, à Flatstone, près de Stillwater Lagoon, en Laurasia.",
        reminder:
          "Maren, à Flatstone, près de Stillwater Lagoon. Attention à tes doigts, sur le bord.",
        complete: [
          "Donne. Oh ! Regarde ce bord, comme une scie fine. Et venue de si haut dans la pile des années que je n'ai pas de page pour elle.",
          "Neuf cents dents et pas d'os. Alors il n'en avait pas, mon enfant. Touche ton oreille. Vas-y, plie-la. Un requin est bâti avec ça. Ça pourrit avant que la boue puisse le garder.",
          "Et il perd ses dents toute sa vie, rangée après rangée, par milliers. Alors le fond de la mer ne se souvient que de sa morsure.",
          "Dis à ton amie qu'il ne lui manque rien. Elle a tout ce qu'on peut avoir du requin.",
        ],
      },
    },
  },
];

import type { QuestContent } from "./questContent";

/**
 * Tallgate's errands: a shell taken for a hut, a tunnel with claw marks, a climbing hunter with a pouch,
 * the grass that grows its own sand, and a shadow that never flaps.
 */
export const LONGGRASS_QUESTS: readonly QuestContent[] = [
  {
    id: "a-thousand-little-bones",
    giverId: "iben",
    turnInId: "iben",
    requires: ["where-the-trees-stop"],
    level: 85,
    objectives: [
      {
        kind: "catch",
        speciesId: "glyptodon",
        mapId: "longgrass",
        count: 1,
      },
    ],
    reward: {
      xp: 13000,
      money: 2900,
      items: {
        "frill-splint": 2,
      },
    },
    text: {
      en: {
        title: "A Thousand Little Bones",
        offer: [
          "I found a hut in the grass. A round one, all made of little bone flowers stuck together. I slept in it when it rained. It was the best hut.",
          "Then Joss told me it wasn't a hut. It was somebody's back.",
          "I want to say sorry to one. And I want to see how they carry it. Can you catch me one?",
        ],
        accepted:
          "The Burrow Banks, over the river, south-east. They look like boulders. Boulders don't chew.",
        summary:
          "Iben slept in an empty shell in the grass and wants to meet its owner's kin. Tame a Glyptodon at the Burrow Banks and bring it to Iben at Tallgate.",
        reminder: "One of the walking huts, from the Burrow Banks.",
        complete: [
          "Sorry about your uncle. It was a very good hut.",
          "I'm counting the flowers. They're all separate, see, and they lock together like a wall. I got to three hundred and he moved. Joss says there's more than a thousand.",
          "It can't pull its head in like a turtle, though. It's got a little bone hat instead! It isn't a turtle at all. It's furry underneath.",
        ],
      },
      fr: {
        title: "Mille petits os",
        offer: [
          "J'ai trouvé une hutte dans l'herbe. Une ronde, toute faite de petites fleurs en os collées ensemble. J'ai dormi dedans quand il pleuvait. C'était la meilleure hutte.",
          "Et puis Joss m'a dit que ce n'était pas une hutte. C'était le dos de quelqu'un.",
          "Je veux demander pardon à l'un d'eux. Et je veux voir comment ils portent ça. Tu peux m'en attraper un ?",
        ],
        accepted:
          "Les Burrow Banks, de l'autre côté du fleuve, au sud-est. On dirait des rochers. Les rochers ne mâchent pas.",
        summary:
          "Iben a dormi dans une carapace vide et veut rencontrer la famille de son propriétaire. Apprivoise un Glyptodon aux Burrow Banks et amène-le à Iben, à Tallgate.",
        reminder: "Une des huttes qui marchent, des Burrow Banks.",
        complete: [
          "Pardon pour ton oncle. C'était une très bonne hutte.",
          "Je compte les fleurs. Elles sont toutes séparées, tu vois, et elles s'emboîtent comme un mur. J'en étais à trois cents et il a bougé. Joss dit qu'il y en a plus de mille.",
          "Par contre, il ne peut pas rentrer la tête comme une tortue. À la place, il a un petit chapeau en os ! Ce n'est pas une tortue du tout. Il a des poils dessous.",
        ],
      },
    },
  },
  {
    id: "who-dug-this",
    giverId: "iben",
    turnInId: "iben",
    requires: ["a-thousand-little-bones"],
    level: 86,
    objectives: [
      {
        kind: "catch",
        speciesId: "megatherium",
        mapId: "longgrass",
        count: 1,
      },
    ],
    reward: {
      xp: 13600,
      money: 3000,
      items: {
        "magnolia-salve": 2,
      },
    },
    text: {
      en: {
        title: "Who Dug This?",
        offer: [
          "Come here, it's a secret. There's a tunnel in the bank over the river. I can stand up in it. Halla could stand up in it. A bull could turn round in it.",
          "And the walls have got scratches, all the way in. Three lines, three lines, three lines. Water doesn't do that.",
          "Somebody dug it. I need to know who, because I'm going to ask if I can live there.",
        ],
        accepted:
          "It's by the tunnel, at the Burrow Banks. It might be standing up. Don't be rude about it.",
        summary:
          "Iben found a tunnel big enough to stand in, with claw marks all along the walls. Tame a Megatherium at the Burrow Banks and bring it to Iben at Tallgate.",
        reminder: "The digger, from the Burrow Banks. Look for three big claws.",
        complete: [
          "It's as big as the gate! Hold out your paw... paw... three claws. Three lines. It was you!",
          "It walks on the sides of its feet, look, so the claws don't scrape. And it sat up on its tail like a stool to eat Halla's thatch. She's quite cross.",
          "It let me lean on it. It's very slow and very warm. I asked about the tunnel. I think it said yes.",
        ],
      },
      fr: {
        title: "Qui a creusé ça ?",
        offer: [
          "Viens là, c'est un secret. Il y a un tunnel dans la berge, de l'autre côté du fleuve. Je tiens debout dedans. Halla tiendrait debout dedans. Un grand mâle pourrait y faire demi-tour.",
          "Et il y a des griffures sur les murs, jusqu'au fond. Trois traits, trois traits, trois traits. L'eau ne fait pas ça.",
          "Quelqu'un l'a creusé. Il faut que je sache qui, parce que je vais lui demander si je peux y habiter.",
        ],
        accepted:
          "C'est près du tunnel, aux Burrow Banks. Il sera peut-être debout. Ne fais pas de remarque.",
        summary:
          "Iben a trouvé un tunnel où l'on tient debout, avec des traces de griffes tout le long des murs. Apprivoise un Megatherium aux Burrow Banks et amène-le à Iben, à Tallgate.",
        reminder: "Le creuseur, des Burrow Banks. Cherche trois grandes griffes.",
        complete: [
          "Il est aussi grand que la porte ! Donne ta patte... la patte... trois griffes. Trois traits. C'était toi !",
          "Il marche sur le côté des pieds, regarde, pour que ses griffes ne raclent pas. Et il s'est assis sur sa queue comme sur un tabouret pour manger le toit de Halla. Elle n'est pas contente.",
          "Il m'a laissé m'appuyer sur lui. Il est très lent et très chaud. Je lui ai demandé, pour le tunnel. Je crois qu'il a dit oui.",
        ],
      },
    },
  },
  {
    id: "the-thumb-and-the-pouch",
    giverId: "joss",
    turnInId: "joss",
    requires: ["the-running-axe"],
    level: 86,
    objectives: [
      {
        kind: "catch",
        speciesId: "thylacoleo",
        mapId: "longgrass",
        count: 1,
      },
    ],
    reward: {
      xp: 13800,
      money: 3100,
      items: {
        "rainbow-lure": 2,
      },
    },
    text: {
      en: {
        title: "The Thumb and the Pouch",
        offer: [
          "There's a second hunter on the flats, and it does something the birds can't. It climbs. I've found bones up in a tree.",
          "I found one asleep on a branch and got a look at its mouth. No long fangs. In the side of the jaw, two teeth like the blades of a shears. I've seen it go through a leg bone, snip.",
          "I'd rather know what I'm guarding against. Tame one, and we'll look at it together. You hold the front.",
        ],
        accepted: "The Axe Flats, same as the birds. Look up into any tree you pass under.",
        summary:
          "Something on the flats climbs trees and shears through bone. Tame a Thylacoleo in the Longgrass and bring it to Joss at the east gate of Tallgate.",
        reminder: "The climber with the shears in its jaw, on the Axe Flats.",
        complete: [
          "Hold the front. No, the FRONT. Look at that thumb! It stands off from the paw, with a claw like a hook. That's how it climbs with something heavy.",
          "And what's... oh. Oh, there's a little face looking at me. It's got a pouch. There's a young one in the pouch.",
          "I've stood on this gate for eleven years, hating these things. Well. Put her down gently. Go on. I'll look the other way tonight.",
        ],
      },
      fr: {
        title: "Le pouce et la poche",
        offer: [
          "Il y a un second chasseur dans les plaines, et il fait une chose que les oiseaux ne font pas. Il grimpe. J'ai trouvé des os en haut d'un arbre.",
          "J'en ai vu un endormi sur une branche et j'ai regardé sa gueule. Pas de longs crocs. Sur le côté de la mâchoire, deux dents comme les lames d'une cisaille. Je l'ai vu trancher un os de patte, clac.",
          "Je préfère savoir contre quoi je monte la garde. Apprivoises-en un, et on le regardera ensemble. Toi, tu tiens l'avant.",
        ],
        accepted: "Les Axe Flats, comme les oiseaux. Lève les yeux dans chaque arbre où tu passes.",
        summary:
          "Quelque chose, dans les plaines, grimpe aux arbres et tranche les os. Apprivoise un Thylacoleo dans le Longgrass et amène-le à Joss, à la porte est de Tallgate.",
        reminder: "Le grimpeur à la mâchoire en cisaille, dans les Axe Flats.",
        complete: [
          "Tiens l'avant. Non, l'AVANT. Regarde ce pouce ! Il s'écarte de la patte, avec une griffe comme un crochet. C'est comme ça qu'il grimpe avec une lourde charge.",
          "Et qu'est-ce que... oh. Oh, il y a une petite tête qui me regarde. Elle a une poche. Il y a un petit dans la poche.",
          "Onze ans que je suis à cette porte à détester ces bêtes. Bon. Repose-la doucement. Va. Ce soir, je regarderai ailleurs.",
        ],
      },
    },
  },
  {
    id: "sand-in-the-grass",
    giverId: "dov",
    turnInId: "dov",
    requires: ["as-tall-as-trees", "the-bloom-keepers-trial"],
    level: 85,
    objectives: [
      {
        kind: "gather",
        itemId: "new-grass",
        count: 4,
      },
    ],
    reward: {
      xp: 13200,
      money: 3000,
      items: {
        "new-grass-wrap": 1,
      },
    },
    text: {
      en: {
        title: "Sand in the Grass",
        offer: [
          "I trade in hides, salves, lures, whatever comes. And teeth. Here's a thing I've noticed about teeth: the old jaws, from the wood, have low ones. The jaws from the open grass have tall ones, like pegs.",
          "Now chew this. Go on. Feel that, in your molars? Like grit. I washed it twice. The grit isn't on the grass. It's in it.",
          "Pick me four good tufts from different places. If they're all like that, I'll have something worth telling people while they shop.",
        ],
        accepted:
          "Any tuft that's ready. The flats have the best of it. Mind your tongue on the edges.",
        summary:
          "Dov thinks there is something like sand inside the new grass itself. Gather 4 New Grass and return to Dov at Tallgate.",
        reminder: "Four tufts of the new grass. The flats over the river are full of it.",
        complete: [
          "Crunch. Crunch. Crunch... and crunch. All four.",
          "So the grass fights back. It grows its own sand, to wear down whoever eats it. And the grazers answer with taller teeth. And the grass still wins, because it grows from the bottom: bite the top off and it doesn't care.",
          "I like this grass. That's a trader's plant. Everyone thinks they got the better of it.",
        ],
      },
      fr: {
        title: "Du sable dans l'herbe",
        offer: [
          "Je vends des peaux, des baumes, des leurres, ce qui se présente. Et des dents. Voilà ce que j'ai remarqué, sur les dents : les vieilles mâchoires, celles du bois, en ont des basses. Celles de l'herbe rase en ont des hautes, comme des piquets.",
          "Maintenant, mâche ça. Vas-y. Tu sens, entre tes molaires ? Comme du gravier. Je l'ai lavée deux fois. Le gravier n'est pas sur l'herbe. Il est dedans.",
          "Cueille-moi quatre belles touffes à des endroits différents. Si elles sont toutes comme ça, j'aurai quelque chose à raconter aux gens pendant qu'ils achètent.",
        ],
        accepted:
          "N'importe quelle touffe mûre. Les plaines ont les meilleures. Attention à ta langue, sur les bords.",
        summary:
          "Dov pense qu'il y a comme du sable à l'intérieur de l'herbe nouvelle. Récolte 4 brins d'Herbe nouvelle, puis retourne voir Dov, à Tallgate.",
        reminder:
          "Quatre touffes d'herbe nouvelle. Les plaines de l'autre côté du fleuve en sont pleines.",
        complete: [
          "Crac. Crac. Crac... et crac. Les quatre.",
          "Alors l'herbe se défend. Elle fabrique son propre sable, pour user ceux qui la mangent. Et les brouteurs répondent avec des dents plus hautes. Et c'est quand même l'herbe qui gagne, parce qu'elle pousse par le bas : on lui coupe la tête et ça lui est égal.",
          "J'aime cette herbe. C'est une plante de marchand. Chacun croit avoir fait la bonne affaire.",
        ],
      },
    },
  },
  {
    id: "something-to-report",
    giverId: "joss",
    turnInId: "joss",
    requires: ["the-thumb-and-the-pouch"],
    level: 87,
    objectives: [
      {
        kind: "catch",
        speciesId: "argentavis",
        mapId: "longgrass",
        count: 1,
      },
    ],
    reward: {
      xp: 14100,
      money: 3150,
      items: {
        "feather-amber-lure": 1,
      },
    },
    text: {
      en: {
        title: "Something to Report",
        offer: [
          "Something to report. First time in eleven years. A shadow crossed the gate at noon. It went over me, then the hut, then the other hut. One shadow.",
          "I looked up and there was a bird. I counted to a hundred. It didn't flap. Not once. I don't trust anything that big that isn't working for it.",
          "I watch the ground. That's the job. Nobody told me about the sky. Get me one of those.",
        ],
        accepted: "The flats over the river. Look for where the others are looking up.",
        summary:
          "A bird with a shadow as long as two huts keeps circling Tallgate without flapping. Tame an Argentavis in the Longgrass and bring it to Joss at the east gate.",
        reminder:
          "The big glider, from the flats. I'm watching up as well now. It's hard on the neck.",
        complete: [
          "Arms out. No, wider. I'd need four of me, end to end. And it weighs what I weigh! How does that get off the ground?",
          "Oh. It's waiting for the wind. There it goes, down the slope, running... running... and it's just stopped running. It's up. It never lifted a wing, it let the hill do it.",
          "It isn't after us, either. It looks for what's already dead. So if it circles over my gate, all it means is that I've been standing too still. I'll walk about a bit.",
        ],
      },
      fr: {
        title: "Quelque chose à signaler",
        offer: [
          "Quelque chose à signaler. La première fois en onze ans. Une ombre a traversé la porte à midi. Elle est passée sur moi, puis sur la hutte, puis sur l'autre hutte. Une seule ombre.",
          "J'ai levé les yeux, et c'était un oiseau. J'ai compté jusqu'à cent. Pas un battement d'ailes. Pas un. Je me méfie d'une bête aussi grosse qui ne se fatigue pas.",
          "Moi, je surveille le sol. C'est le métier. Personne ne m'a parlé du ciel. Attrape-m'en un.",
        ],
        accepted:
          "La plaine, de l'autre côté de la rivière. Cherche l'endroit où les autres bêtes lèvent la tête.",
        summary:
          "Un oiseau à l'ombre longue comme deux huttes tourne au-dessus de Tallgate sans battre des ailes. Apprivoise un Argentavis dans le Longgrass et amène-le à Joss, à la porte est.",
        reminder:
          "Le grand planeur, de la plaine. Maintenant, je surveille aussi en haut. C'est dur pour la nuque.",
        complete: [
          "Les bras écartés. Non, plus que ça. Il m'en faudrait quatre comme moi, bout à bout. Et il pèse autant que moi ! Comment ça décolle, un truc pareil ?",
          "Oh. Il attend le vent. Le voilà parti dans la pente, il court... il court... et il ne court plus. Il est en l'air. Il n'a pas donné un coup d'aile, c'est la colline qui a fait le travail.",
          "Et il n'en a pas après nous. Il cherche ce qui est déjà mort. S'il tourne au-dessus de ma porte, ça veut juste dire que je ne bouge plus assez. Je vais marcher un peu.",
        ],
      },
    },
  },
];

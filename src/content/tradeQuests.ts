import type { QuestContent } from "./questContent";

/**
 * The trades of the camps: Nema, Fernhollow's healer, teaches herbalism from her empty drying
 * racks to the jointed reeds of the fen, before Orra, the Hollow's master healer, takes it further.
 * Oskel, Redcrag's flint-knapper, teaches mining from spearheads to sap turned to stone and glass
 * the rift spits out, but it is Tova, who keeps the flint seam under the Crag, who takes a miner past
 * the first rank.
 */
export const TRADE_QUESTS: readonly QuestContent[] = [
  {
    id: "the-drying-racks",
    giverId: "nema",
    turnInId: "nema",
    requires: ["before-dawn"],
    level: 3,
    objectives: [{ kind: "gather", itemId: "fern-frond", count: 6 }],
    reward: { xp: 120, money: 60, items: { "cycad-nut": 1 } },
    text: {
      en: {
        title: "The Drying Racks",
        offer: [
          "See the herbs hanging in my rafters? Black, every one. The rains came in through the roof and spoiled the lot.",
          "Every hunter who comes back bitten ends up here, and I've nothing left to grind for them.",
          "Young ferns grow in patches all over the Hollow. Pick me six fronds. If a patch is bare, leave it be and come back later. They grow back.",
        ],
        accepted:
          "Pinch them off at the base. Don't pull the roots, or there'll be nothing next time.",
        summary:
          "Nema's drying racks were ruined by the rain. Pick six fern fronds from the patches around Verdant Hollow.",
        reminder:
          "Six fronds. The patches sparkle when they're ready to pick, if you look closely.",
        complete: [
          "Good, green and whole. You've got gentle hands.",
          "These need three days on the rack before they're any use. Meanwhile, take this. Hunters bring me more nuts than I can eat.",
        ],
      },
      fr: {
        title: "Les séchoirs",
        offer: [
          "Tu vois les herbes pendues à mes poutres ? Noires, toutes. La pluie est passée par le toit et a tout gâché.",
          "Chaque chasseur qui rentre mordu finit ici, et je n'ai plus rien à broyer pour lui.",
          "Des jeunes fougères poussent par carrés partout dans le Hollow. Cueille-m'en six frondes. Si un carré est nu, laisse-le et reviens plus tard. Ça repousse.",
        ],
        accepted:
          "Pince-les à la base. N'arrache pas les racines, sinon il n'y aura plus rien la prochaine fois.",
        summary:
          "La pluie a gâché les séchoirs de Nema. Cueille six frondes de fougère dans les carrés autour de Verdant Hollow.",
        reminder: "Six frondes. Les carrés scintillent quand ils sont prêts, si tu regardes bien.",
        complete: [
          "Bien, vertes et entières. Tu as les mains douces.",
          "Il leur faut trois jours sur le séchoir avant de servir. En attendant, prends ça. Les chasseurs m'apportent plus de noix que je n'en mange.",
        ],
      },
    },
  },
  {
    id: "a-salve-for-the-gate",
    giverId: "nema",
    turnInId: "tavo",
    requires: ["the-drying-racks"],
    level: 4,
    objectives: [{ kind: "craft", itemId: "fern-salve", count: 2 }],
    reward: { xp: 160, money: 100, items: { "fern-salve": 2 } },
    text: {
      en: {
        title: "A Salve for the Gate",
        offer: [
          "You've earned a lesson. Crush three fronds, work them with a little fat until the green comes out, and you have a salve.",
          "Make two. Open your menu, go to Crafts, and do it as I showed you.",
          "Then take them to Tavo at the gate. He keeps telling me his knee is fine. It isn't.",
        ],
        accepted: "Don't let him tell you he doesn't need it. He'll say that twice.",
        summary:
          "Nema showed you how to make Fern Salve. Make two from the Crafts menu, then bring them to Tavo at the gate.",
        reminder: "Two salves, then Tavo. And don't believe a word about his knee.",
        complete: [
          "Nema sent you? I told her, my knee is fine.",
          "...It smells like the forest after rain. All right. Maybe it aches a little, when the nights are cold.",
          "Go on, then. ...Better. Keep the other one, and take these from the gate's stores. Someone who makes salves shouldn't walk around without them.",
        ],
      },
      fr: {
        title: "Un baume pour la porte",
        offer: [
          "Tu as mérité une leçon. Écrase trois frondes, travaille-les avec un peu de graisse jusqu'à ce que le vert sorte, et tu as un baume.",
          "Fais-en deux. Ouvre ton menu, va dans Métiers, et fais comme je t'ai montré.",
          "Ensuite, porte-les à Tavo, à la porte. Il me répète que son genou va bien. C'est faux.",
        ],
        accepted: "Ne le laisse pas dire qu'il n'en a pas besoin. Il le dira deux fois.",
        summary:
          "Nema t'a appris à faire du Baume de fougère. Fabriques-en deux depuis le menu Métiers, puis apporte-les à Tavo, à la porte.",
        reminder: "Deux baumes, puis Tavo. Et ne crois pas un mot sur son genou.",
        complete: [
          "C'est Nema qui t'envoie ? Je lui ai dit, mon genou va bien.",
          "... Ça sent la forêt après la pluie. Bon. Peut-être qu'il me fait un peu mal, quand les nuits sont froides.",
          "Vas-y, alors. ... C'est mieux. Garde l'autre, et prends ceux-là dans les réserves de la porte. Quelqu'un qui fait des baumes ne devrait pas se promener sans.",
        ],
      },
    },
  },
  {
    id: "the-jointed-reed",
    giverId: "nema",
    turnInId: "nema",
    requires: ["a-salve-for-the-gate", "word-for-the-warden"],
    level: 8,
    objectives: [
      { kind: "gather", itemId: "horsetail-stem", count: 4 },
      { kind: "craft", itemId: "horsetail-poultice", count: 1 },
    ],
    reward: { xp: 420, money: 150, items: { "emberroot-tonic": 1 } },
    text: {
      en: {
        title: "The Jointed Reed",
        offer: [
          "Fern is fine for scratches. For a real bite you need horsetail. It grows in the fen, in beds along the water.",
          "Hollow stems, jointed like a finger, rough enough to scrub a pot. Ysa says they grew here before the first long-neck ever walked. I believe her. Nothing that old dies easily.",
          "Bring back four stems and bind them into a poultice. Horsetail is picky, mind: it won't come away for clumsy hands. Pick ferns until your fingers know what they're doing.",
        ],
        accepted:
          "If the stems snap off short, you're not ready yet. Go and pick ferns, and try again.",
        summary:
          "Gather four horsetail stems in Mirefen and make a Horsetail Poultice. Horsetail needs Herbalism 6: keep gathering and crafting to get there.",
        reminder: "Four stems, one poultice. Herbalism 6 at least, or the stems won't come away.",
        complete: [
          "Let me see. Tight binding, no loose ends. That's a healer's poultice.",
          "Now something I don't show everyone. Far east, in the burnt lands, a red root grows in the ash. Boiled down, it can bring back a creature that's fallen.",
          "Here's the last one I had. When you find the root yourself, you'll know how to make more.",
        ],
      },
      fr: {
        title: "Le roseau articulé",
        offer: [
          "La fougère suffit pour les égratignures. Pour une vraie morsure, il faut de la prêle. Ça pousse dans le marais, en touffes le long de l'eau.",
          "Des tiges creuses, articulées comme un doigt, assez rêches pour récurer un pot. Ysa dit qu'elles poussaient ici avant le premier long-cou. Je la crois. Ce qui est si vieux ne meurt pas facilement.",
          "Rapporte quatre tiges et fais-en un cataplasme. Attention, la prêle est difficile : elle ne vient pas sous des mains maladroites. Cueille des fougères jusqu'à ce que tes doigts sachent faire.",
        ],
        accepted:
          "Si les tiges cassent trop court, tu n'es pas encore prêt. Va cueillir des fougères, et réessaie.",
        summary:
          "Cueille quatre tiges de prêle dans le Mirefen et fabrique un Cataplasme de prêle. La prêle demande Herboristerie 6 : continue à cueillir et fabriquer pour y arriver.",
        reminder:
          "Quatre tiges, un cataplasme. Herboristerie 6 au moins, sinon les tiges ne viendront pas.",
        complete: [
          "Fais voir. Bien serré, pas de bout qui dépasse. Ça, c'est un cataplasme de guérisseur.",
          "Maintenant, quelque chose que je ne montre pas à tout le monde. Loin à l'est, dans les terres brûlées, une racine rouge pousse dans la cendre. Bouillie, elle peut relever une créature tombée.",
          "Voici la dernière que j'avais. Quand tu trouveras la racine toi-même, tu sauras en faire d'autres.",
        ],
      },
    },
  },
  {
    id: "the-root-healers-trial",
    giverId: "orra",
    turnInId: "orra",
    requires: ["the-jointed-reed"],
    level: 24,
    objectives: [{ kind: "craft", itemId: "cone-flower-nectar", count: 2 }],
    reward: {
      xp: 1800,
      money: 300,
      items: { emberroot: 2 },
      mastery: { profession: "herbalism", upTo: 20 },
    },
    text: {
      en: {
        title: "The Root-Healer's Trial",
        offer: [
          "Nema's pupil, are you? She sent word that you have gentle hands. Hands are not enough.",
          "Every healer in the Hollow reaches a day when the leaves have nothing left to teach. After that, they learn from me, or not at all.",
          "Far north-east, by the lagoon, cone-flowers open at night. Bring me two shells of their nectar, made by your own hands. Then we'll talk about roots.",
        ],
        accepted:
          "Cone-flowers only give their buds to a practised hand. If yours isn't ready, pick and grind until it is.",
        summary:
          "Orra, the Root-Healer of Greatroot, will only teach a healer who proves their hand. Make two Cone-Flower Nectars: cone-flowers grow by Stillwater Lagoon and need Herbalism 10.",
        reminder: "Two shells of cone-flower nectar. Made by you, not bought.",
        complete: [
          "Hm. Clear, and sweet, and not a drop wasted. Nema taught you well.",
          "Now listen. A leaf works on the skin; a root works on the blood. Dig slowly, never take the heart of the plant, and boil the bark off first.",
          "Here: two red roots from the burnt lands. Your herbalism can go further now. Come back when you have outgrown me too.",
        ],
      },
      fr: {
        title: "L'épreuve de la guérisseuse",
        offer: [
          "Tu es l'élève de Nema ? Elle m'a fait dire que tu as les mains douces. Les mains ne suffisent pas.",
          "Chaque guérisseur du Creux arrive au jour où les feuilles n'ont plus rien à lui apprendre. Après ça, il apprend avec moi, ou plus du tout.",
          "Loin au nord-est, près de la lagune, les fleurs-cônes s'ouvrent la nuit. Rapporte-moi deux coquilles de leur nectar, fait de tes mains. Ensuite, on parlera des racines.",
        ],
        accepted:
          "Les fleurs-cônes ne donnent leurs boutons qu'à une main exercée. Si la tienne n'est pas prête, cueille et broie jusqu'à ce qu'elle le soit.",
        summary:
          "Orra, guérisseuse des racines de Greatroot, n'enseigne qu'à un guérisseur qui a fait ses preuves. Fabrique deux Nectars de fleur-cône : les fleurs-cônes poussent près de Stillwater Lagoon et demandent Herboristerie 10.",
        reminder: "Deux coquilles de nectar de fleur-cône. Faites par toi, pas achetées.",
        complete: [
          "Hm. Clair, sucré, et pas une goutte perdue. Nema t'a bien appris.",
          "Écoute maintenant. Une feuille agit sur la peau ; une racine agit sur le sang. Creuse lentement, ne prends jamais le cœur de la plante, et ôte l'écorce avant de faire bouillir.",
          "Tiens : deux racines rouges des terres brûlées. Ton herboristerie peut aller plus loin, maintenant. Reviens quand tu m'auras dépassée, moi aussi.",
        ],
      },
    },
  },
  {
    id: "spearheads",
    giverId: "oskel",
    turnInId: "oskel",
    requires: ["smoke-from-the-east"],
    level: 12,
    objectives: [{ kind: "gather", itemId: "flint", count: 6 }],
    reward: { xp: 600, money: 200, items: {} },
    text: {
      en: {
        title: "Spearheads",
        offer: [
          "You there. You've got the look of someone who walks a lot. Do you walk past rocks?",
          "The hunters break spearheads faster than I can knap them. Every point that misses comes back in pieces.",
          "Flint lies in nodules at the feet of the mesas, grey lumps in a white crust. Bring me six good pieces.",
        ],
        accepted: "Knock the crust off first. If it rings when you tap it, it's good.",
        summary:
          "Oskel can't knap spearheads as fast as Redcrag's hunters break them. Bring him six pieces of flint from the nodules at the feet of the mesas.",
        reminder: "Six pieces. Listen for the ring.",
        complete: [
          "Let's hear them. ...Good. And this one, very good.",
          "See how it breaks? Smooth curves, like ripples on a pond. That's how you know you can shape it. Strike here, and a flake comes off as sharp as a tooth.",
          "Varga will have her spears. Come back when you've rested. I have more to teach you.",
        ],
      },
      fr: {
        title: "Pointes de lance",
        offer: [
          "Toi, là. Tu as l'air de quelqu'un qui marche beaucoup. Tu passes devant des cailloux ?",
          "Les chasseurs cassent les pointes plus vite que je ne les taille. Chaque pointe qui rate revient en morceaux.",
          "Le silex se trouve en rognons au pied des mesas, des boules grises dans une croûte blanche. Rapporte-m'en six bons morceaux.",
        ],
        accepted: "Fais tomber la croûte d'abord. S'il sonne quand tu le tapes, il est bon.",
        summary:
          "Oskel ne taille pas les pointes aussi vite que les chasseurs de Redcrag les cassent. Rapporte-lui six morceaux de silex des rognons au pied des mesas.",
        reminder: "Six morceaux. Écoute s'ils sonnent.",
        complete: [
          "Voyons comment ils sonnent. ... Bien. Et celui-là, très bien.",
          "Tu vois comme il casse ? Des courbes lisses, comme des ronds dans l'eau. C'est comme ça qu'on sait qu'on peut le façonner. Tu frappes ici, et un éclat part, tranchant comme une dent.",
          "Varga aura ses lances. Reviens quand tu te seras reposé. J'ai encore des choses à t'apprendre.",
        ],
      },
    },
  },
  {
    id: "sap-turned-to-stone",
    giverId: "oskel",
    turnInId: "oskel",
    requires: ["spearheads"],
    level: 13,
    objectives: [
      { kind: "gather", itemId: "raw-amber", count: 4 },
      { kind: "craft", itemId: "amber-lure", count: 2 },
    ],
    reward: { xp: 700, money: 150, items: { "amber-lure": 2 } },
    text: {
      en: {
        title: "Sap Turned to Stone",
        offer: [
          "Here. Hold this to the light. See the fly inside? It's been in there longer than this camp has stood. Longer than anyone can count.",
          "Amber is tree sap that hardened over ages. The pines of Greypine bleed it still, and old seams of it show in the rock there. There's a little in the fen, too.",
          "Bring me four lumps, then knap a flint edge and shape two lures yourself. A lure you made yourself, you'll throw better.",
        ],
        accepted: "Warm it in your hand before you work it. Cold amber cracks.",
        summary:
          "Oskel says amber is tree sap turned to stone. Gather four lumps of raw amber, at Greypine Heights or in the fen, and make two Amber Lures.",
        reminder: "Four lumps, two lures. Mining 3 at least: amber cracks under an unsure hand.",
        complete: [
          "Not bad. A little lopsided, this one, but it'll fly true.",
          "You know what I like about amber? It keeps things. A fly, a leaf, a hair. Nothing else in the world holds on like that.",
          "Keep these too. Better to have a spare when the creature you want shows itself.",
          "And one more thing. You've learned all the rock will teach a lone pair of hands. Past this, you need Tova. She keeps the seam at the foot of the Crag, and she taught me.",
        ],
      },
      fr: {
        title: "La sève devenue pierre",
        offer: [
          "Tiens. Mets ça devant la lumière. Tu vois la mouche dedans ? Elle y est depuis plus longtemps que ce camp existe. Plus longtemps que personne ne sait compter.",
          "L'ambre, c'est de la sève d'arbre qui a durci au fil des âges. Les pins de Greypine en pleurent encore, et de vieilles veines affleurent dans la roche là-bas. Il y en a un peu dans le marais, aussi.",
          "Rapporte-m'en quatre morceaux, puis taille une arête de silex et façonne toi-même deux leurres. Un leurre qu'on a fait soi-même, on le lance mieux.",
        ],
        accepted: "Réchauffe-le dans ta main avant de le travailler. L'ambre froid se fend.",
        summary:
          "Oskel dit que l'ambre est de la sève devenue pierre. Récolte quatre morceaux d'ambre brut, à Greypine Heights ou dans le marais, et fabrique deux Leurres d'ambre.",
        reminder:
          "Quatre morceaux, deux leurres. Minage 3 au moins : l'ambre se fend sous une main hésitante.",
        complete: [
          "Pas mal. Un peu de travers, celui-là, mais il volera droit.",
          "Tu sais ce que j'aime dans l'ambre ? Il garde les choses. Une mouche, une feuille, un poil. Rien d'autre au monde ne retient comme ça.",
          "Garde ceux-là aussi. Mieux vaut en avoir un de rechange quand la créature que tu veux se montre.",
          "Encore une chose. Tu as appris tout ce que la roche enseigne à des mains seules. Au-delà, il te faut Tova. Elle garde le filon au pied du Crag, et c'est elle qui m'a appris.",
        ],
      },
    },
  },
  {
    id: "the-oldest-seam",
    giverId: "tova",
    turnInId: "tova",
    requires: ["sap-turned-to-stone"],
    level: 14,
    objectives: [{ kind: "gather", itemId: "flint", count: 10 }],
    reward: {
      xp: 1200,
      money: 250,
      items: { "amber-lure": 2 },
      mastery: { profession: "mining", upTo: 20 },
    },
    text: {
      en: {
        title: "The Oldest Seam",
        offer: [
          "So Oskel sent you. He was the worst apprentice I ever had: he struck before he looked, every time. Now he's the best knapper in the canyons, and he still strikes before he looks.",
          "A lone pair of hands learns the rock up to a point. After that, the rock has to be read. Every mesa's flint is different: the colour of its crust, its ring, the way it breaks.",
          "Bring me ten pieces. From the mesas, or from the seam here at the foot of the Crag. Then I'll show you how to tell them apart.",
        ],
        accepted:
          "The Crag's seam is right beside me. It's the oldest flint in the canyons. Be gentle with it.",
        summary:
          "Tova keeps the flint seam at the foot of the Crag, in the middle of Redcrag, and has taught every miner in the canyons. Gather ten pieces of flint, from the mesas or the Crag's seam, and bring them to Tova.",
        reminder: "Ten pieces. The mesas or the Crag, as long as you look before you strike.",
        complete: [
          "Let's see. This grey one with the white crust: the mesa by the gully. This one's almost black and rings like a bell: the Crag. Hear it? You can tell where a stone comes from by its voice.",
          "Once you can hear the stone, you stop fighting it. You strike where it wants to break.",
          "Your mining can grow now, as far as I can take it. And tell Oskel to look before he strikes.",
        ],
      },
      fr: {
        title: "Le plus vieux filon",
        offer: [
          "Alors c'est Oskel qui t'envoie. C'était mon pire apprenti : il frappait avant de regarder, à chaque fois. Aujourd'hui, c'est le meilleur tailleur des canyons, et il frappe toujours avant de regarder.",
          "Des mains seules apprennent la roche jusqu'à un certain point. Au-delà, la roche doit se lire. Le silex de chaque mesa est différent : la couleur de sa croûte, sa façon de sonner, sa façon de casser.",
          "Rapporte-m'en dix morceaux. Des mesas, ou du filon ici, au pied du Crag. Ensuite, je te montrerai comment les reconnaître.",
        ],
        accepted:
          "Le filon du Crag est juste à côté de moi. C'est le plus vieux silex des canyons. Vas-y doucement.",
        summary:
          "Tova garde le filon de silex au pied du Crag, au cœur de Redcrag, et a formé tous les mineurs des canyons. Récolte dix morceaux de silex, des mesas ou du filon du Crag, et rapporte-les à Tova.",
        reminder: "Dix morceaux. Des mesas ou du Crag, du moment que tu regardes avant de frapper.",
        complete: [
          "Voyons. Celui-là, gris à croûte blanche : la mesa près du ravin. Celui-ci, presque noir, sonne comme une cloche : le Crag. Tu entends ? On sait d'où vient une pierre à sa voix.",
          "Quand on entend la pierre, on arrête de se battre contre elle. On frappe là où elle veut casser.",
          "Ton minage peut grandir, maintenant, aussi loin que je peux t'emmener. Et dis à Oskel de regarder avant de frapper.",
        ],
      },
    },
  },
  {
    id: "glass-from-the-rift",
    giverId: "oskel",
    turnInId: "oskel",
    requires: ["the-oldest-seam", "the-smoking-rift"],
    level: 16,
    objectives: [{ kind: "gather", itemId: "obsidian", count: 2 }],
    reward: { xp: 1000, money: 300, items: { "clear-amber": 1 } },
    text: {
      en: {
        title: "Glass From the Rift",
        offer: [
          "Now that the rift's quieted down, there's a stone I've wanted my whole life. Black, and shiny like a wet pebble.",
          "When the fire under the ground spills out and cools too fast to grow a grain, it turns to glass. It flakes sharper than any flint.",
          "It lies where the lava ran, by the hot cracks. Bring me two pieces. And watch your feet.",
        ],
        accepted: "It cuts like a fang. Carry it wrapped in something.",
        summary:
          "Oskel wants black glass, the rock that forms where lava cooled too fast. Gather two pieces of obsidian beside the lava in Redcrag Badlands. It needs Mining 12.",
        reminder:
          "Two pieces of the black glass. It only comes away for a practised hand: Mining 12.",
        complete: [
          "Ah. Look at that edge. You could shave a hair lengthwise.",
          "With this and amber, I can grind amber so clear you'd see a creature's eye through it. I'll show you how, now that you can find both.",
          "Take the first one I made. You brought me the glass. It's only fair.",
        ],
      },
      fr: {
        title: "Le verre de la faille",
        offer: [
          "Maintenant que la faille s'est calmée, il y a une pierre que je veux depuis toujours. Noire, et brillante comme un galet mouillé.",
          "Quand le feu sous la terre déborde et refroidit trop vite pour faire du grain, il devient du verre. Il s'éclate plus tranchant que n'importe quel silex.",
          "On en trouve là où la lave a coulé, près des fissures chaudes. Rapporte-m'en deux morceaux. Et fais attention où tu mets les pieds.",
        ],
        accepted: "Ça coupe comme un croc. Emballe-le dans quelque chose.",
        summary:
          "Oskel veut du verre noir, la roche qui se forme quand la lave refroidit trop vite. Récolte deux morceaux d'obsidienne près de la lave des Redcrag Badlands. Il faut Minage 12.",
        reminder: "Deux morceaux de verre noir. Il ne vient que sous une main exercée : Minage 12.",
        complete: [
          "Ah. Regarde ce tranchant. On pourrait fendre un cheveu en long.",
          "Avec ça et de l'ambre, je peux polir un ambre si limpide qu'on verrait l'œil d'une créature à travers. Je vais te montrer, maintenant que tu sais trouver les deux.",
          "Prends le premier que j'ai fait. C'est toi qui m'as apporté le verre. C'est juste.",
        ],
      },
    },
  },
  {
    id: "what-the-ash-covers",
    giverId: "tesh",
    turnInId: "tesh",
    requires: ["out-of-the-smoke"],
    level: 42,
    objectives: [{ kind: "gather", itemId: "bone-shard", count: 3 }],
    reward: {
      xp: 2400,
      money: 400,
      items: {},
      mastery: { profession: "digging", upTo: 20 },
    },
    text: {
      en: {
        title: "What the Ash Covers",
        offer: [
          "You dig? Then you know bone beds. Here the ground is laid down in ash instead. The mountain puts down one floor at a time, and every floor buries the one before.",
          "Go to the ash cliffs on the west side, where the wind has cut them open. Bring me three shards, and remember which floor you took them from.",
        ],
        accepted: "Start at the top and work down. Down is back.",
        summary:
          "Tesh the digger reads the ash cliffs one layer at a time, the oldest at the bottom. Dig three bone shards out of the ash beds of Cinder Gate, and bring them to Tesh in Stonefire.",
        reminder: "Three shards from the ash beds, on the west side. Mind which floor.",
        complete: [
          "These came from low down. Look at the teeth: nothing that walks the ash today has teeth like these.",
          "The lower the floor, the stranger the bones. Keep digging down and you'll find things that lived before anything you know.",
          "You have the hands for it. Let me show you how to follow a layer without breaking what's in it.",
        ],
      },
      fr: {
        title: "Ce que couvre la cendre",
        offer: [
          "Tu fouilles ? Alors tu connais les lits d'os. Ici, le sol est fait de cendre. La montagne pose un sol à la fois, et chaque sol enterre le précédent.",
          "Va aux falaises de cendre, du côté ouest, là où le vent les a ouvertes. Rapporte-moi trois éclats, et retiens de quel sol tu les as tirés.",
        ],
        accepted: "Commence en haut et descends. Descendre, c'est remonter le temps.",
        summary:
          "Tesh la fouilleuse lit les falaises de cendre couche par couche, les plus vieilles en bas. Extrais trois éclats d'os des lits de cendre de Cinder Gate, et rapporte-les à Tesh, à Stonefire.",
        reminder: "Trois éclats des lits de cendre, du côté ouest. Fais attention au sol.",
        complete: [
          "Ceux-là viennent de tout en bas. Regarde ces dents : rien de ce qui marche sur la cendre aujourd'hui n'a des dents pareilles.",
          "Plus le sol est bas, plus les os sont étranges. Continue de creuser et tu trouveras des bêtes qui vivaient avant tout ce que tu connais.",
          "Tu as les mains pour ça. Je vais te montrer comment suivre une couche sans casser ce qu'elle contient.",
        ],
      },
    },
  },
];

import type { QuestContent } from "./questContent";

/**
 * The oldest story of all. Etta, who paints the hands, asks who had the first one, and the answer lies under the
 * bottom of Maren's book: a stair through the page stone comes out by the sea it was laid in. The player walks
 * Laurussia forwards in time, from a swimmer with a string down its back, to a fish that leans on its elbows, to
 * eight fingers that never left the water, to the first egg that could be laid on dry ground, and carries the first
 * hand back up to the painted wall.
 */
export const FIRST_HAND_QUESTS: readonly QuestContent[] = [
  {
    id: "the-first-hand",
    giverId: "etta",
    turnInId: "maren",
    requires: ["the-empty-place"],
    level: 90,
    objectives: [],
    reward: { xp: 31000, money: 6800, items: { "feather-amber-lure": 2 } },
    text: {
      en: {
        title: "The First Hand",
        offer: [
          "I've been counting. A hundred and twelve hands on this wall, and yours. I know whose most of them are. Grandmother taught me.",
          "But then I thought: who had the first one? Not the first on the wall. The first hand. Of anybody. There must have been a day when nobody had hands, and then a day when somebody did.",
          "Grandmother says that's not a question, it's a headache. But you know a person who reads stones. Ask her. Please? I've left room for it, down low.",
        ],
        accepted: "Down low, by the floor. I don't know why. It felt right.",
        summary:
          "Etta wants to know who had the very first hand. Take her question to Maren the Stone-Reader at Flatstone, by Stillwater Lagoon in Laurasia.",
        reminder: "Maren, at Flatstone, by the lagoon. Ask it exactly the way I said it.",
        complete: [
          "The first hand of anybody. Hm! Forty years I've read stones, and it takes a child to ask me that.",
          "Not in the giants' rock, they had hands already. Not in the red rock before them. It must be further down. Down where the pages are, and I've never seen past the edge of a page.",
          "But Rusk has. A digger. Cut a stair into the ledge at the north-west foot of the reef, and has sat in the mouth of it ever since, looking pale. I'll send word that you're to be let by.",
        ],
      },
      fr: {
        title: "La première main",
        offer: [
          "J'ai compté. Cent douze mains sur ce mur, plus la tienne. Je sais à qui sont presque toutes. C'est Grand-mère qui m'a appris.",
          "Et puis je me suis demandé : qui a eu la première ? Pas la première du mur. La première main. De tout le monde. Il y a forcément eu un jour où personne n'avait de mains, et puis un jour où quelqu'un en a eu.",
          "Grand-mère dit que ce n'est pas une question, c'est un mal de tête. Mais toi, tu connais quelqu'un qui lit les pierres. Demande-lui. S'il te plaît ? J'ai gardé une place, tout en bas.",
        ],
        accepted: "Tout en bas, près du sol. Je ne sais pas pourquoi. Ça me semblait juste.",
        summary:
          "Etta veut savoir qui a eu la toute première main. Porte sa question à Maren, liseuse de pierres, à Flatstone, près de Stillwater Lagoon, en Laurasia.",
        reminder: "Maren, à Flatstone, près du lagon. Demande-le exactement comme je l'ai dit.",
        complete: [
          "La première main de tout le monde. Hm ! Quarante ans que je lis les pierres, et il faut une enfant pour me demander ça.",
          "Pas dans la roche des géants, ils avaient déjà des mains. Pas dans la roche rouge d'avant. C'est forcément plus bas. Là où sont les pages, et je n'ai jamais vu plus loin que le bord d'une page.",
          "Mais Rusk, si. Ça creuse, ça ne sait faire que ça. Un escalier taillé dans la corniche, au pied nord-ouest du récif, et depuis, Rusk monte la garde à l'entrée, le visage blanc comme la craie. Je vais faire dire qu'on te laisse passer.",
        ],
      },
    },
  },
  {
    id: "the-bottom-of-the-book",
    giverId: "maren",
    turnInId: "corin",
    requires: ["the-first-hand"],
    level: 90,
    objectives: [],
    reward: { xp: 31500, money: 6900, items: { "bloom-tonic": 2 } },
    text: {
      en: {
        title: "The Bottom of the Book",
        offer: [
          "I told you once that the page stone is the bottom of the book. I was proud of that. It sounded finished.",
          "Then Rusk came up that stair and asked me for thatch. Thatch! There are people living at the foot of it, on a beach, and nothing grows there. Not a blade. They have to carry down their own roofs.",
          "Stone is only mud that waited, little one. Go down past the pages, to where they were still mud. Ask the people at the bottom if anything there has a hand.",
        ],
        accepted:
          "The north-west foot of the reef. Mind your head, and mind the walls. They're looking at you.",
        summary:
          "Rusk's stair goes down through the page stone to the sea it was laid in. Take it from the north-west foot of Stillwater's reef, and find Corin at the hamlet of Stairfoot.",
        reminder:
          "Down the stair at the reef's foot, and out the far side. Look for thatch where there shouldn't be any.",
        complete: [
          "Another one off the stair! Sit, sit. It takes people in the legs.",
          "You'll have noticed there's nothing on the land. No tree, no fern, no fly. It isn't dead. It just hasn't started yet. Everything there is, is in the water.",
          "A hand? Ha! No. I've got things with fourteen legs and things with none, and one with a hose for a nose. But stay a while. A hand has to hang on something, and I think I can show you that.",
        ],
      },
      fr: {
        title: "Le bas du livre",
        offer: [
          "Je t'ai dit un jour que la pierre à pages était le bas du livre. J'en étais fière. Ça sonnait comme une fin.",
          "Et puis Rusk a remonté l'escalier pour me demander du chaume. Du chaume ! Il y a des gens qui vivent en bas, sur une plage, et rien n'y pousse. Pas un brin. Ils doivent descendre leurs propres toits.",
          "La pierre, ce n'est que de la boue qui a attendu, petit. Descends plus bas que les pages, là où elles étaient encore de la boue. Demande aux gens d'en bas si quelque chose, chez eux, a une main.",
        ],
        accepted:
          "Au pied nord-ouest du récif. Attention à ta tête, et attention aux murs. Ils te regardent.",
        summary:
          "L'escalier de Rusk descend à travers la pierre à pages jusqu'à la mer où elle s'est déposée. Prends-le au pied nord-ouest du récif de Stillwater, et trouve Corin au hameau de Stairfoot.",
        reminder:
          "Descends l'escalier au pied du récif, et sors de l'autre côté. Cherche du chaume là où il ne devrait pas y en avoir.",
        complete: [
          "Encore quelqu'un qui sort de l'escalier ! Assieds-toi, assieds-toi. Ça coupe les jambes.",
          "Tu auras remarqué qu'il n'y a rien sur la terre. Pas un arbre, pas une fougère, pas une mouche. Elle n'est pas morte. Elle n'a pas encore commencé. Tout ce qui existe est dans l'eau.",
          "Une main ? Ha ! Non. J'ai des choses à quatorze pattes, des choses sans pattes, et une qui a un tuyau à la place du nez. Mais reste un peu. Une main, il faut bien l'accrocher à quelque chose, et ça, je crois que je peux te le montrer.",
        ],
      },
    },
  },
  {
    id: "a-string-down-the-back",
    giverId: "corin",
    turnInId: "corin",
    requires: ["the-bottom-of-the-book"],
    level: 91,
    objectives: [{ kind: "show", speciesId: "pikaia", count: 1 }],
    reward: { xp: 32000, money: 7000, items: { "new-grass-wrap": 1 } },
    text: {
      en: {
        title: "A String Down the Back",
        offer: [
          "Look at what lives here. Shells, shields, spikes. Everybody wears their hard parts on the outside. It's a good idea! It's the only idea anyone's had.",
          "Except one. No longer than my finger, no armour, no claws. It swims like a ribbon in a draught. The hunters eat them by the hundred, and I felt sorry for it, so I picked one up.",
          "Then I felt something. Tame one and bring it here, and I'll put your thumb on it.",
        ],
        accepted: "Anywhere along the bar, in the open shallows. Look for a leaf that swims.",
        summary:
          "One small swimmer in the First Sea wears no armour at all. Tame a Pikaia and bring it to Corin at Stairfoot.",
        reminder: "The little ribbon, from the open shallows.",
        complete: [
          "Gently. Run your thumb along the back. There! Feel it? A string, from one end to the other. Stiff, but it bends.",
          "Now reach behind you and press between your shoulders. Go on.",
          "Everybody else here keeps their strength outside, and has to break it to grow. This one hid its strength in the middle and hung the meat on it. I wouldn't bet a pebble on it. But then, here you are.",
        ],
      },
      fr: {
        title: "Une corde dans le dos",
        offer: [
          "Regarde ce qui vit ici. Des coquilles, des boucliers, des piquants. Tout le monde porte ses parties dures à l'extérieur. C'est une bonne idée ! C'est la seule que quelqu'un ait eue.",
          "Sauf un. Pas plus long que mon doigt, pas d'armure, pas de pinces. Il nage comme un ruban dans un courant d'air. Les chasseurs en mangent par centaines. Il m'a fait de la peine, alors je l'ai ramassé.",
          "Et là, j'ai senti quelque chose. Apprivoises-en un, amène-le ici, et je poserai ton pouce dessus.",
        ],
        accepted:
          "N'importe où le long du banc de sable, dans les hauts-fonds. Cherche une feuille qui nage.",
        summary:
          "Dans la First Sea, un petit nageur ne porte aucune armure. Apprivoise un Pikaia et amène-le à Corin, à Stairfoot.",
        reminder: "Le petit ruban, dans les hauts-fonds.",
        complete: [
          "Doucement. Passe ton pouce le long du dos. Là ! Tu sens ? Une corde, d'un bout à l'autre. Raide, mais elle plie.",
          "Maintenant, passe la main derrière toi et appuie entre tes épaules. Vas-y.",
          "Tous les autres, ici, gardent leur force dehors, et doivent la casser pour grandir. Celui-là a caché la sienne au milieu et a accroché la viande dessus. Je ne parierais pas un caillou sur lui. Et pourtant, te voilà.",
        ],
      },
    },
  },
  {
    id: "the-long-shell",
    giverId: "skerry",
    turnInId: "skerry",
    requires: ["a-string-down-the-back"],
    level: 91,
    objectives: [{ kind: "setBattle", setBattleId: "lily-cameroceras", count: 1 }],
    reward: { xp: 35000, money: 7600, items: { "new-grass-wrap": 2 } },
    text: {
      en: {
        title: "The Long Shell",
        offer: [
          "You're the one asking about hands? I'd settle for keeping my feet. I can't cross to the lilies any more. Something's lying in them.",
          "The further out you go along this bar, the later it gets. I can't explain that better. Corin's end is all crawlers. Out here there are lilies, and bigger things that eat the crawlers. And now one big enough to eat those.",
          "I thought it was a tree trunk. I sat on it. I sat on it, and ate my lunch! Will you move it?",
        ],
        accepted:
          "Just north of where I'm standing, at the near edge of the beds. The end with the eye is the front.",
        summary:
          "A giant with a straight shell has settled at the edge of the Lily Beds. Face the Cameroceras, then go back to Skerry on the sandbar in the First Sea.",
        reminder:
          "The long shell, at the near edge of the lilies, just north of me. It hates mud in its eye, and the Sponge Garden is full of little beasts that fling it.",
        complete: [
          "It went out backwards! All that shell, and it squirts itself along backwards, like a cork out of a jug.",
          "Do you know what's in it? Rooms. I looked down a broken one. Room after room, all empty, and the beast lives only in the last. It lets water in and out of the rest, and that's how something that heavy doesn't sink.",
          "I'll never sit down again without knocking first.",
        ],
        completeIfTamed: [
          "It's following you? You're going to take that for walks?",
          "I looked down a broken one once. Rooms! Room after room, all empty, and the beast lives only in the last. It lets water in and out of the rest, and that's how something that heavy doesn't sink.",
          "You'll never be short of somewhere to sit. Knock first.",
        ],
      },
      fr: {
        title: "La longue coquille",
        offer: [
          "C'est toi qui cherches des mains ? Moi, si je garde mes pieds, ça me va. Je ne peux plus traverser jusqu'aux lis. Quelque chose est couché dedans.",
          "Plus tu avances sur ce banc de sable, plus il est tard. Je ne sais pas mieux l'expliquer. Du côté de Corin, ce ne sont que des rampants. Ici, il y a des lis, et de plus gros qui mangent les rampants. Et maintenant, un assez gros pour manger ceux-là.",
          "J'ai cru que c'était un tronc d'arbre. J'ai posé mes fesses dessus. Et j'ai déjeuné ! Tu veux bien le déplacer ?",
        ],
        accepted: "Juste au nord d'ici, au bord des lis. Le bout avec l'œil, c'est l'avant.",
        summary:
          "Un géant à la coquille droite s'est installé au bord des Lily Beds. Affronte le Cameroceras, puis retourne voir Skerry sur le banc de sable de la First Sea.",
        reminder:
          "La longue coquille, au bord des lis, juste au nord. Elle déteste la boue dans l'œil, et le Sponge Garden est plein de petites bêtes qui en lancent.",
        complete: [
          "Il est parti à reculons ! Toute cette coquille, et il se propulse à reculons, comme un bouchon hors d'une cruche.",
          "Tu sais ce qu'il y a dedans ? Des chambres. J'ai regardé dans une coquille cassée. Une chambre après l'autre, toutes vides, et la bête n'habite que la dernière. Elle fait entrer et sortir l'eau des autres, et c'est comme ça qu'une chose aussi lourde ne coule pas.",
          "Maintenant, je frappe avant de m'asseoir.",
        ],
        completeIfTamed: [
          "Il te suit ? Tu vas promener ça ?",
          "Un jour, j'ai regardé dans une coquille cassée. Des chambres ! Une chambre après l'autre, toutes vides, et la bête n'habite que la dernière. Elle fait entrer et sortir l'eau des autres, et c'est comme ça qu'une chose aussi lourde ne coule pas.",
          "Tu auras toujours un endroit où t'asseoir. Frappe d'abord.",
        ],
      },
    },
  },
  {
    id: "where-the-water-turns-red",
    giverId: "skerry",
    turnInId: "marl",
    requires: ["the-long-shell"],
    level: 92,
    objectives: [],
    reward: { xp: 33000, money: 7200, items: { "bloom-tonic": 2 } },
    text: {
      en: {
        title: "Where the Water Turns Red",
        offer: [
          "The lilies are open, so the bar's open too. Go to the end of it. I've been twice, and I came back both times, which is more than some fish can say.",
          "The water turns red. It's not blood, it's a river, bringing down a red country one handful at a time. And there's green on it! Green, on land! Not much. Up to your ankle.",
          "Marl's people live there. Ask them about hands. When I left, Marl was standing on the beach staring at a footprint, and nobody had been out that morning.",
        ],
        accepted: "East, to the very end of the sand. When your feet go red, you're there.",
        summary:
          "Past the end of the sandbar a red river runs into the sea, and something green grows on land at last. Go east to the Old Red Shore and find Marl at the village of Landfall.",
        reminder: "East along the sand until it's red. Then up to the palisade.",
        complete: [
          "From the bare end? Then look down. You're standing on the first green there is.",
          "It's not much, is it? No leaves, no flowers. Just stalks that fork. But it holds the mud still, and there are crumbs in the mud now, and small things that come for the crumbs. And then bigger things come for them.",
          "You want a hand. I'll be honest, I only have a footprint. Come and see it before the tide does.",
        ],
      },
      fr: {
        title: "Où l'eau devient rouge",
        offer: [
          "La voie est libre du côté des lis, donc sur le banc de sable aussi. Va jusqu'au bout. J'ai fait le voyage deux fois, aller et retour. Tous les poissons ne peuvent pas en dire autant.",
          "L'eau devient rouge. Ce n'est pas du sang, c'est une rivière qui descend tout un pays rouge, poignée par poignée. Et il y a du vert dessus ! Du vert, sur la terre ! Pas beaucoup. Jusqu'à la cheville.",
          "Les gens de Marl vivent là-bas. Parle-leur de ta main. À mon départ, Marl fixait une empreinte sur la plage, et personne n'était sorti ce matin-là.",
        ],
        accepted: "À l'est, tout au bout du sable. Quand tes pieds sont rouges, c'est là.",
        summary:
          "Au bout du banc de sable, une rivière rouge se jette dans la mer, et quelque chose de vert pousse enfin sur la terre. Va à l'est jusqu'à l'Old Red Shore et trouve Marl au village de Landfall.",
        reminder:
          "À l'est le long du sable, jusqu'à ce qu'il soit rouge. Puis monte à la palissade.",
        complete: [
          "Tu viens du bout nu ? Alors regarde par terre. Tu marches sur le premier vert du monde.",
          "Ce n'est pas grand-chose, hein ? Pas de feuilles, pas de fleurs. Juste des tiges qui fourchent. Mais ça retient la boue, et il y a des miettes dans la boue, maintenant, et de petites choses qui viennent pour les miettes. Et puis de plus grosses qui viennent pour les petites.",
          "Tu cherches une main. Je ne vais pas te mentir, je n'ai qu'une empreinte. Viens la voir avant que la marée ne passe.",
        ],
      },
    },
  },
  {
    id: "a-fish-on-its-elbows",
    giverId: "marl",
    turnInId: "marl",
    requires: ["where-the-water-turns-red"],
    level: 93,
    objectives: [{ kind: "show", speciesId: "tiktaalik", count: 1 }],
    reward: { xp: 34000, money: 7400, items: { "new-grass-wrap": 2 } },
    text: {
      en: {
        title: "A Fish on Its Elbows",
        offer: [
          "Here. Not a foot, is it? No toes. It's more of a dent, with a scrape behind it. And another one across from it. Somebody leaned here.",
          "There's a fish on the flats with a flat head and its eyes on top, like it's waiting for something to happen up here. When the tide leaves, the other fish flap about. That one doesn't. It just looks at you.",
          "I want to see how it leans. Tame one and bring it up to the fire.",
        ],
        accepted: "The Elbow Flats, south across the shoots. Go at low water and walk slowly.",
        summary:
          "Something leaned on the beach at Landfall and left two dents. Tame a Tiktaalik from the Elbow Flats and bring it to Marl at Landfall.",
        reminder: "The flat-headed one, from the flats to the south.",
        complete: [
          "Put it down. Now wait... There! It's doing a push-up! Look at it, it's propped up on its fins like a child at a table!",
          "Feel inside the fin. One thick bone, then two, then a handful of little ones where it bends. Shoulder, elbow, wrist. Now feel your own arm.",
          "And it turns its head. No other fish can. It's got a neck! But there are no fingers on the end. It's all arm and no hand. Whoever you're looking for, this is the one just before.",
        ],
      },
      fr: {
        title: "Un poisson sur ses coudes",
        offer: [
          "Voilà. Ce n'est pas un pied, hein ? Pas d'orteils. C'est plutôt un creux, avec une éraflure derrière. Et un autre en face. Quelqu'un s'est appuyé là.",
          "Il y a un poisson sur les vasières, avec une tête plate et les yeux sur le dessus, comme s'il attendait qu'il se passe quelque chose ici, en haut. Quand la marée s'en va, les autres poissons se débattent. Lui, non. Il te regarde.",
          "Je veux voir comment il s'appuie. Apprivoises-en un et amène-le près du feu.",
        ],
        accepted:
          "Les Elbow Flats, au sud, après les tiges. Vas-y à marée basse et marche lentement.",
        summary:
          "Quelque chose s'est appuyé sur la plage de Landfall et a laissé deux creux. Apprivoise un Tiktaalik des Elbow Flats et amène-le à Marl, à Landfall.",
        reminder: "Celui à la tête plate, des vasières au sud.",
        complete: [
          "Pose-le. Maintenant, attends... Là ! Il fait des pompes ! Regarde-le, appuyé sur ses nageoires comme un enfant à table !",
          "Touche à l'intérieur de la nageoire. Un gros os, puis deux, puis une poignée de petits là où ça plie. Épaule, coude, poignet. Maintenant, touche ton bras.",
          "Et il tourne la tête. Aucun autre poisson ne sait le faire. Il a un cou ! Mais pas de doigts au bout. C'est tout un bras, et pas de main. Celui que tu cherches, c'est juste après lui.",
        ],
      },
    },
  },
  {
    id: "the-shears",
    giverId: "reva",
    turnInId: "marl",
    requires: ["a-fish-on-its-elbows"],
    level: 95,
    objectives: [{ kind: "setBattle", setBattleId: "bay-dunkleosteus", count: 1 }],
    reward: { xp: 38800, money: 8400, items: { "new-grass-wrap": 3 } },
    text: {
      en: {
        title: "The Shears",
        offer: [
          "Marl says you want to know why anything would bother to leave the water. I can tell you that. I can show you, if you're quick.",
          "There's a fish in the bay that wears its skull on the outside. It came in after the sharks, and now it's come in after the nets. It cut one in half, and the post as well.",
          "Everything that can climb out of that bay is climbing out. Go and look at it, and tell me you wouldn't.",
        ],
        accepted:
          "Shear Water, south-west, where the red path ends at the bay. Don't stand in line with its mouth.",
        summary:
          "An armoured giant has come into Shear Water and is cutting everything it meets in two. Face the Dunkleosteus at the edge of the bay, then tell Marl at Landfall.",
        reminder:
          "The armoured one, at the end of the red path down to the bay. Plates don't keep mud out. Take someone from the flats who knows how to throw it.",
        complete: [
          "It's gone out deep? Then the whole village owes you its toes.",
          "Reva brought me a piece of an old jaw. No teeth on it. It's a blade of bone, and the top one hones the bottom one every time it shuts. It never goes blunt. And it opens so fast that it drinks you in.",
          "So that's one reason to grow an elbow. It isn't that the land was good. It's that the water had that in it.",
        ],
        completeIfTamed: [
          "You've got it on a... no. No, I'm staying up here. Hello! Good fish!",
          "Look at that jaw. There isn't a tooth on it. It's two blades of bone, and they hone each other every time it shuts. It never goes blunt. And it opens so fast that it drinks you in.",
          "So that's one reason to grow an elbow. It isn't that the land was good. It's that the water had that in it.",
        ],
      },
      fr: {
        title: "Les cisailles",
        offer: [
          "Marl dit que tu veux savoir pourquoi quelqu'un se donnerait la peine de sortir de l'eau. Ça, je peux te le dire. Je peux même te le montrer, si tu cours vite.",
          "Il y a un poisson dans la baie qui porte son crâne à l'extérieur. Il est venu pour les requins, et maintenant il vient pour les filets. Il en a coupé un en deux, et le poteau avec.",
          "Tout ce qui peut grimper hors de cette baie est en train de le faire. Va le voir, et dis-moi que tu ne ferais pas pareil.",
        ],
        accepted:
          "Shear Water, au sud-ouest, là où le sentier rouge finit dans la baie. Ne te mets pas en face de sa gueule.",
        summary:
          "Un géant cuirassé est entré dans Shear Water et coupe en deux tout ce qu'il croise. Affronte le Dunkleosteus au bord de la baie, puis préviens Marl à Landfall.",
        reminder:
          "Le cuirassé, au bout du sentier rouge qui descend à la baie. Les plaques n'arrêtent pas la boue. Emmène une bête des vasières qui sait en lancer.",
        complete: [
          "Il est reparti vers le large ? Alors tout le village te doit ses orteils.",
          "Reva m'a rapporté un bout de vieille mâchoire. Pas une dent dessus. C'est une lame d'os, et celle du haut aiguise celle du bas chaque fois qu'elle se ferme. Elle ne s'émousse jamais. Et la gueule s'ouvre si vite qu'elle t'avale avec l'eau.",
          "Voilà donc une raison de se faire pousser un coude. Ce n'est pas que la terre était belle. C'est qu'il y avait ça dans l'eau.",
        ],
        completeIfTamed: [
          "Tu l'as en... non. Non, je reste ici, en haut. Bonjour ! Gentil poisson !",
          "Regarde cette mâchoire. Pas une dent dessus. Ce sont deux lames d'os, et elles s'aiguisent l'une l'autre chaque fois qu'elles se ferment. Elles ne s'émoussent jamais. Et la gueule s'ouvre si vite qu'elle t'avale avec l'eau.",
          "Voilà donc une raison de se faire pousser un coude. Ce n'est pas que la terre était belle. C'est qu'il y avait ça dans l'eau.",
        ],
      },
    },
  },
  {
    id: "eight-fingers",
    giverId: "marl",
    turnInId: "marl",
    requires: ["the-shears"],
    level: 95,
    objectives: [{ kind: "show", speciesId: "acanthostega", count: 1 }],
    reward: { xp: 36000, money: 7800, items: { "feather-amber-lure": 2 } },
    text: {
      en: {
        title: "Eight Fingers",
        offer: [
          "I went back to my footprint, and it's gone, of course. But there's another. In the soft mud, up under the first trees, where the roots go down into the water.",
          "This one has toes. I counted them. I counted them again. Then I fetched Reva, and Reva counted.",
          "I'm not going to tell you the number. You'd think I was teasing. Bring me whoever made it.",
        ],
        accepted:
          "The Drowned Roots, north-east over the ford. Look down among the roots, not up on the bank.",
        summary:
          "Under the first trees, Marl has found a print with toes. Tame an Acanthostega from the Drowned Roots and bring it to Marl at Landfall.",
        reminder: "Whoever has toes, from among the roots to the north-east.",
        complete: [
          "Hold it up. Spread that out, gently... One, two, three, four, five, six, seven, eight. Eight! I told Reva. Eight fingers!",
          "That's a hand. That's it, that's the first one. And look, it can't even stand on it! The wrist won't take the weight. It pushes through the weeds with it. It holds on to roots.",
          "So nobody grew a hand to walk on land. They had the hand first, down in the dark, for climbing about under water. The walking came after.",
          "Here. I've pressed its hand in clay for your friend with the wall. She can count them herself.",
        ],
      },
      fr: {
        title: "Huit doigts",
        offer: [
          "J'ai voulu revoir mon empreinte, et elle a disparu, évidemment. Mais il y en a une autre. Dans la boue molle, sous les premiers arbres, là où les racines descendent dans l'eau.",
          "Celle-là a des doigts. Je les ai comptés. Je les ai recomptés. Puis j'ai fait venir Reva, et Reva a compté.",
          "Je ne te dirai pas combien. Tu croirais à une blague. Amène-moi qui a fait ça.",
        ],
        accepted:
          "Les Drowned Roots, au nord-est, après le gué. Regarde en bas entre les racines, pas en haut sur la berge.",
        summary:
          "Sous les premiers arbres, Marl a trouvé une empreinte avec des doigts. Apprivoise un Acanthostega des Drowned Roots et amène-le à Marl, à Landfall.",
        reminder: "Celui qui a des doigts, entre les racines, au nord-est.",
        complete: [
          "Soulève-le. Écarte-moi ça, doucement... Un, deux, trois, quatre, cinq, six, sept, huit. Huit ! Je l'avais dit à Reva. Huit doigts !",
          "C'est une main. Ça y est, c'est la première. Et regarde, il ne peut même pas se tenir dessus ! Le poignet ne supporte pas le poids. Il s'en sert pour écarter les herbes. Il s'accroche aux racines.",
          "Donc personne ne s'est fait pousser une main pour marcher sur la terre. La main est venue d'abord, en bas, dans le noir, pour grimper sous l'eau. La marche est venue après.",
          "Tiens. J'ai pressé sa main dans l'argile pour ton amie au mur. Elle pourra compter elle-même.",
        ],
      },
    },
  },
  {
    id: "the-trees-with-scales",
    giverId: "marl",
    turnInId: "oona",
    requires: ["eight-fingers"],
    level: 96,
    objectives: [],
    reward: { xp: 36200, money: 7900, items: { "bloom-tonic": 2 } },
    text: {
      en: {
        title: "The Trees With Scales",
        offer: [
          "You could go home now. You've got your hand. But if I were that child, I know what I'd ask next.",
          "I'd ask: and then what? It can't stand up. It lays its eggs in the water, like a fish. If the pool dries, that's the end of it. So how did anyone get from there to you?",
          "South of here the shoots turn into a forest. Oona has lived in it longest, and Oona doesn't guess. Go and ask how they let go of the water.",
        ],
        accepted:
          "South past the pools. You'll smell it first, like a wet cellar. The trees look like lizards. They're trees.",
        summary:
          "The first hand never left the water. South of the Old Red Shore grows a forest where others did. Find Oona at the hamlet of Hollowlog, in the Scale Forest.",
        reminder: "South down the red trail, until the trees have scales.",
        complete: [
          "Slowly. You're breathing as if you were still on the shore. The air's thicker here, and it goes to your head.",
          "Marl's question? \"How did they let go of the water.\" That's a good one. Most people ask me how big the spiders are.",
          "There's an answer in this forest. I've seen it. It's about as long as my thumb. But it's at the dry end, and between here and there everything has too many legs.",
        ],
      },
      fr: {
        title: "Les arbres à écailles",
        offer: [
          "Tu pourrais rentrer, maintenant. Tu as ta main. Mais si j'étais cette enfant, je sais ce que je demanderais ensuite.",
          "Je demanderais : et après ? Il ne tient pas debout. Il pond ses œufs dans l'eau, comme un poisson. Si la mare sèche, c'est fini. Alors comment est-on arrivé de lui jusqu'à toi ?",
          "Au sud d'ici, les tiges deviennent une forêt. C'est Oona qui y vit depuis le plus longtemps, et Oona ne parle jamais au hasard. Va demander comment ils ont lâché l'eau.",
        ],
        accepted:
          "Au sud, après les mares. Tu la sentiras d'abord, comme une cave humide. Les arbres ressemblent à des lézards. Ce sont des arbres.",
        summary:
          "La première main n'a jamais quitté l'eau. Au sud de l'Old Red Shore pousse une forêt où d'autres l'ont fait. Trouve Oona au hameau de Hollowlog, dans la Scale Forest.",
        reminder: "Au sud par le sentier rouge, jusqu'à ce que les arbres aient des écailles.",
        complete: [
          "Doucement. Tu respires comme si tu étais encore sur le rivage. L'air est plus épais, ici, et il monte à la tête.",
          "La question de Marl ? « Comment ils ont lâché l'eau. » Elle est bonne. D'habitude, on me demande la taille des araignées.",
          "Il y a une réponse dans cette forêt. Je l'ai vue. Elle est à peu près longue comme mon pouce. Mais elle est du côté sec, et entre ici et là-bas, tout a trop de pattes.",
        ],
      },
    },
  },
  {
    id: "stings-in-the-litter",
    giverId: "oona",
    turnInId: "oona",
    requires: ["the-trees-with-scales"],
    level: 97,
    objectives: [{ kind: "defeat", speciesId: "pulmonoscorpius", mapId: "scale-forest", count: 3 }],
    reward: { xp: 37000, money: 8000, items: { "new-grass-wrap": 2 } },
    text: {
      en: {
        title: "Stings in the Litter",
        offer: [
          "First, the floor. These trees drop everything they own, and it doesn't rot. It only piles up. You can lose a leg in it. You can also lose a leg to what lives in it.",
          "Scorpions. As long as your arm and shoulder, with eyes better than yours. They wait under the bark until something shakes the ground.",
          "Lorn went out to the Dry Rise and came back with one hanging off a boot. Clear three of them off the paths before you follow.",
        ],
        accepted: "All through the ferns. Stamp. No, don't stamp.",
        summary:
          "Scorpions as long as an arm are hunting along Hollowlog's paths. Defeat 3 Pulmonoscorpius in the Scale Forest, then return to Oona at Hollowlog.",
        reminder: "Three of the long scorpions, anywhere in the ferns.",
        complete: [
          "Three! Lorn will sleep with both boots off tonight.",
          "You see why everyone's so big? It isn't food. Things with their bones outside don't have lungs like yours. The air has to soak in by itself. When there's this much in it, they can grow until their armour won't carry them.",
          "One day the air will thin, and they'll shrink, and people will step over them without looking. I'd like to be polite to them while it lasts.",
        ],
      },
      fr: {
        title: "Des dards dans les feuilles",
        offer: [
          "D'abord, le sol. Ces arbres laissent tomber tout ce qu'ils possèdent, et ça ne pourrit pas. Ça s'entasse. On peut y perdre une jambe. On peut aussi perdre une jambe à cause de ce qui vit dedans.",
          "Des scorpions. Longs comme ton bras et ton épaule, avec de meilleurs yeux que les tiens. Ils attendent sous l'écorce que quelque chose fasse trembler le sol.",
          "Lorn a poussé jusqu'à la Dry Rise et en a rapporté un, pendu à sa botte. Débarrasse les sentiers de trois d'entre eux avant d'y aller.",
        ],
        accepted: "Partout dans les fougères. Tape du pied. Non, ne tape pas du pied.",
        summary:
          "Des scorpions longs comme un bras chassent le long des sentiers de Hollowlog. Bats 3 Pulmonoscorpius dans la Scale Forest, puis retourne voir Oona à Hollowlog.",
        reminder: "Trois des longs scorpions, n'importe où dans les fougères.",
        complete: [
          "Trois ! Cette nuit, Lorn pourra dormir sans ses bottes.",
          "Tu comprends pourquoi ils sont tous si gros ? Ce n'est pas la nourriture. Ceux qui ont les os dehors n'ont pas de poumons comme les tiens. L'air doit s'infiltrer tout seul. Quand il est aussi riche, ils peuvent grandir jusqu'à ce que leur armure ne les porte plus.",
          "Un jour, l'air s'appauvrira, ils rapetisseront, et on les enjambera sans les voir. J'aimerais rester en bons termes avec eux tant que ça dure.",
        ],
      },
    },
  },
  {
    id: "the-road-maker",
    giverId: "lorn",
    turnInId: "oona",
    requires: ["stings-in-the-litter"],
    level: 98,
    objectives: [{ kind: "setBattle", setBattleId: "track-arthropleura", count: 1 }],
    reward: { xp: 42500, money: 9200, items: { "new-grass-wrap": 3 } },
    text: {
      en: {
        title: "The Road-Maker",
        offer: [
          "I make the maps here. It's easy, because I don't make the paths. Something else does. I just follow it round with a bit of bark and draw where it's been.",
          "It pushes straight through the ferns and leaves a road as wide as a door. We've been using them for years. Never had a cross word with it.",
          "But it's stopped, just down the trail from here, and it won't have anyone near. I think it's splitting its skin to grow. I'd be cross too. Could you turn it, before the path to the rise closes up?",
        ],
        accepted:
          "Down the south trail, where the footprints get close together. It has a lot of feet. Mind all of them.",
        summary:
          "The huge crawler whose tracks Hollowlog uses as roads has stopped on one of them and lets nobody near. Face the Arthropleura south of Hollowlog, then tell Oona.",
        reminder:
          "The road-maker, down the south trail. Teeth slide off it, but mud gets in between the plates, and the big mouths in the Wing Pools throw plenty. Oona will want to hear about it.",
        complete: [
          "It moved on? Good. I'd have been sorry if you'd had to hurt it badly. It only eats what falls.",
          "That's the biggest thing with a skin of plates that will ever walk on land. Much longer than you are tall. And there's nothing in this forest with a spine that could so much as chew its foot.",
          "Not yet. But Lorn's path is open now. Come here. It's time you saw what's at the dry end.",
        ],
        completeIfTamed: [
          "It came with you? All of it? How long did that take?",
          "That's the biggest thing with a skin of plates that will ever walk on land. And it only eats what falls. Give it a rotten log and it's yours for life.",
          "There's nothing in this forest with a spine that could so much as chew its foot. Not yet. But Lorn's path is open now. Come here. It's time you saw what's at the dry end.",
        ],
      },
      fr: {
        title: "Le faiseur de routes",
        offer: [
          "C'est moi qui fais les cartes, ici. C'est facile, parce que je ne fais pas les sentiers. C'est quelqu'un d'autre. Je le suis avec un bout d'écorce et je dessine par où il est passé.",
          "Il pousse tout droit dans les fougères et laisse une route large comme une porte. On s'en sert depuis des années. Jamais un mot plus haut que l'autre avec lui.",
          "Mais il s'est arrêté, un peu plus bas sur le sentier, et il ne laisse approcher personne. Je crois qu'il fend sa peau pour grandir. Moi aussi, ça me mettrait de mauvaise humeur. Tu pourrais le faire tourner, avant que le chemin de la butte ne se referme ?",
        ],
        accepted:
          "Le sentier du sud, là où les empreintes se resserrent. Il a beaucoup de pieds. Attention à chacun.",
        summary:
          "L'énorme rampant dont les traces servent de routes à Hollowlog s'est arrêté sur l'une d'elles et ne laisse approcher personne. Affronte l'Arthropleura au sud de Hollowlog, puis préviens Oona.",
        reminder:
          "Le faiseur de routes, sur le sentier du sud. Les dents glissent dessus, mais la boue passe entre les plaques, et les grandes gueules des Wing Pools en lancent beaucoup. Oona voudra savoir.",
        complete: [
          "Il est reparti ? Bien. J'aurais eu de la peine si tu avais dû lui faire trop mal. Il ne mange que ce qui tombe.",
          "C'est la plus grande bête à peau de plaques qui marchera jamais sur la terre. Bien plus longue que toi. Et il n'y a rien dans cette forêt, avec une colonne vertébrale, qui pourrait seulement lui mâcher une patte.",
          "Pas encore. Mais le chemin de Lorn est ouvert. Approche. Il est temps que tu voies ce qu'il y a du côté sec.",
        ],
        completeIfTamed: [
          "Il est venu avec toi ? En entier ? Ça a pris combien de temps ?",
          "C'est la plus grande bête à peau de plaques qui marchera jamais sur la terre. Et il ne mange que ce qui tombe. Donne-lui une bûche pourrie, et il est à toi pour la vie.",
          "Il n'y a rien dans cette forêt, avec une colonne vertébrale, qui pourrait seulement lui mâcher une patte. Pas encore. Mais le chemin de Lorn est ouvert. Approche. Il est temps que tu voies ce qu'il y a du côté sec.",
        ],
      },
    },
  },
  {
    id: "water-carried-inside",
    giverId: "oona",
    turnInId: "oona",
    requires: ["the-road-maker"],
    level: 98,
    objectives: [{ kind: "visit", mapId: "scale-forest", area: "Dry Rise", count: 1 }],
    reward: { xp: 38000, money: 8200, items: { "nest-stone": 1 } },
    text: {
      en: {
        title: "Water Carried Inside",
        offer: [
          "When a scale tree dies, the middle rots first. The bark stands for years after, like a jug with no lid. Things fall in. Some of them like it there.",
          "North-east of here, where the ground climbs, there's a stump like that. It's the driest place in the forest. No pool, no puddle. Nothing with wet skin could last a morning there.",
          "Go up, look in, and don't touch. Then come and tell me what was wrong with what you saw.",
        ],
        accepted: "The Dry Rise, up the path to the north-east. The stump stands by itself.",
        summary:
          "Oona says the answer to Marl's question lies in a hollow stump, in the driest corner of the forest. Walk up to the Dry Rise in the Scale Forest and look, then return to Oona at Hollowlog.",
        reminder:
          "Up to the Dry Rise, to the north-east. Look into the stump. Then come back to me.",
        complete: [
          "So. A lizard no longer than your hand, curled round some eggs. And what was wrong?",
          "Yes! They were dry! Eggs, up there, with no water for a morning's walk, and they were alive.",
          "She hasn't left the water at all, you see. She's wrapped it up. There's a little pond in each of them, with a skin round it to keep it in, and the young one swims in there until it's ready.",
          "Everyone who came after did it her way. Every giant you followed. Every bird. Even you floated in one once. Nobody ever let go of the water. They only learned to carry it.",
        ],
      },
      fr: {
        title: "L'eau portée au-dedans",
        offer: [
          "Quand un arbre à écailles meurt, c'est le cœur qui pourrit d'abord. L'écorce reste debout des années, comme une cruche sans couvercle. Des choses y tombent. Certaines s'y plaisent.",
          "Au nord-est d'ici, là où le sol monte, il y a une souche comme ça. C'est l'endroit le plus sec de la forêt. Pas une mare, pas une flaque. Rien qui ait la peau mouillée n'y tiendrait une matinée.",
          "Monte, regarde dedans, et ne touche à rien. Puis reviens me dire ce qui n'allait pas dans ce que tu as vu.",
        ],
        accepted: "La Dry Rise, en haut du sentier, au nord-est. La souche est toute seule.",
        summary:
          "D'après Oona, la réponse à la question de Marl se trouve dans une souche creuse, dans le coin le plus sec de la forêt. Monte à la Dry Rise, dans la Scale Forest, et regarde, puis retourne voir Oona à Hollowlog.",
        reminder: "Monte à la Dry Rise, au nord-est. Regarde dans la souche. Puis reviens me voir.",
        complete: [
          "Alors. Un lézard pas plus long que ta main, enroulé autour de quelques œufs. Et qu'est-ce qui n'allait pas ?",
          "Oui ! Ils étaient secs ! Des œufs, là-haut, sans une goutte d'eau à une matinée de marche, et ils étaient vivants.",
          "C'est qu'elle n'a pas du tout quitté l'eau. Elle l'a emballée. Il y a un petit étang dans chacun, avec une peau autour pour le garder, et le petit nage là-dedans jusqu'à ce qu'il soit prêt.",
          "Tous ceux qui sont venus après ont fait comme elle. Chaque géant que tu as suivi. Chaque oiseau. Même toi, tu as flotté dans un étang comme ça. Personne n'a jamais lâché l'eau. Ils ont seulement appris à la porter.",
        ],
      },
    },
  },
  {
    id: "low-on-the-wall",
    giverId: "oona",
    turnInId: "etta",
    requires: ["water-carried-inside"],
    level: 99,
    objectives: [],
    reward: { xp: 48000, money: 11000, items: { "feather-amber-lure": 3, "nest-stone": 2 } },
    text: {
      en: {
        title: "Low on the Wall",
        offer: [
          "Now you can go home. You've got the whole answer, and it's longer than the question, which is how you know it's a good one.",
          "This forest will fall down one day, all of it, and be buried, and turn black, and somebody up there will dig it out and burn it to keep warm. They'll never know they're sitting by our sunlight.",
          "So tell that child. She's the one with the wall. Take her Marl's clay, and say where it came from, and say all of it in order.",
        ],
        accepted:
          "Up the stair, and up, and up. Mind the pages as you go. You know some of their names now.",
        summary:
          "You know whose the first hand was, and what became of it. Take Marl's clay print all the way up to Etta, in the Cave of Hands on the Mammoth Steppe.",
        reminder: "Etta, in the painted cave, right at the other end of everything.",
        complete: [
          "You were ages! Is that it? Is that clay? One, two, three... Eight! EIGHT! Grandmother! It had eight!",
          "And it couldn't walk. So it's no use putting it up here with everyone. It couldn't have reached. That's why I left room low down! I knew. I didn't know I knew.",
          "Hold the lamp. I'll do it by the floor, where the wall's damp. There. Eight fingers. Now it's the first one, and Grandmother's is there, and mine, and yours.",
          "It's all the same wall, isn't it? It just took a really long time to walk along it.",
        ],
      },
      fr: {
        title: "Tout en bas du mur",
        offer: [
          "Maintenant, tu peux rentrer. Tu as toute la réponse, et elle est plus longue que la question. C'est à ça qu'on reconnaît les bonnes.",
          "Un jour, cette forêt tombera, toute entière, elle sera enterrée, elle deviendra noire, et quelqu'un, là-haut, la déterrera et la brûlera pour avoir chaud. Il ne saura jamais que c'est notre soleil qui le réchauffe.",
          "Alors raconte-le à cette enfant. C'est elle qui a le mur. Apporte-lui l'argile de Marl, dis-lui d'où elle vient, et dis-lui tout, dans l'ordre.",
        ],
        accepted:
          "Remonte l'escalier, et monte, et monte encore. Fais attention aux pages en passant. Tu connais quelques noms, maintenant.",
        summary:
          "Tu sais à qui était la première main, et ce qu'elle est devenue. Apporte l'empreinte d'argile de Marl jusqu'à Etta, dans la Cave of Hands, sur la Mammoth Steppe.",
        reminder: "Etta, dans la grotte peinte, tout à l'autre bout de tout.",
        complete: [
          "Tu en as mis, du temps ! C'est ça ? C'est l'argile ? Un, deux, trois... Huit ! HUIT ! Grand-mère ! Il en avait huit !",
          "Et il ne savait pas marcher. Alors ça ne sert à rien de le mettre ici avec tout le monde. Il n'aurait pas pu l'atteindre. C'est pour ça que j'avais gardé une place en bas ! Je le savais. Je ne savais pas que je le savais.",
          "Tiens la lampe. Je vais le faire près du sol, là où le mur est humide. Voilà. Huit doigts. Maintenant il y a la première, et celle de Grand-mère, et la mienne, et la tienne.",
          "C'est le même mur pour tout le monde, hein ? C'est juste qu'il a fallu vraiment longtemps pour le longer.",
        ],
      },
    },
  },
];

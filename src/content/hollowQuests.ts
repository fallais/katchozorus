import type { QuestContent } from "./questContent";

/**
 * Verdant Hollow's own stories, away from the beast. Lio at Sapwell learns how long the world keeps
 * things, from a gnat in a drop of resin to Oskel's amber. Miro reads three prints and becomes
 * Ysa's apprentice. Vesa weaves a cloak in the colours of lands she will never see. And when the
 * player comes home, the Speaker gathers the Hollow to hear it, and the giants of Ysa's painting
 * walk through. Kesh the resin-tapper wants to know what licks his cuts and is gone before he moves.
 */
export const HOLLOW_QUESTS: readonly QuestContent[] = [
  {
    id: "drops-that-hold",
    giverId: "lio",
    turnInId: "lio",
    requires: [],
    level: 3,
    objectives: [{ kind: "visit", mapId: "verdant-hollow", area: "Old Bones", count: 1 }],
    reward: { xp: 110, money: 60, items: { "cycad-nut": 2 } },
    text: {
      en: {
        title: "Drops That Hold",
        offer: [
          "Look, on Kesh's cut. Don't breathe on it. There's a gnat in that drop, and its legs are still moving.",
          "Kesh says by the end of summer the drop goes hard, and then it keeps the gnat longer than anyone remembers. But how long is that? Nobody here can tell me.",
          "Ysa says the Old Bones, east of Fernhollow, were a creature once, and the ground kept them. Will you go and look at them for me? I want to know how long the ground keeps things.",
        ],
        accepted:
          "East of Fernhollow, past the Fern Pool. Look closely. I want to know everything.",
        summary:
          "Lio, at Sapwell, found a gnat caught in a drop of fresh resin and wants to know how long things can be kept. Go and look at the Old Bones, east of Fernhollow, then tell Lio what you saw.",
        reminder: "The Old Bones, east of Fernhollow. I'm watching the gnat until you're back.",
        complete: [
          "You saw them? Were they really bones?",
          "Stone? Ribs made of stone, all the way through, and still shaped like ribs?",
          "So the ground doesn't only keep things. It turns them into itself, slowly, and keeps the shape.",
          "The gnat stopped moving at noon. Kesh says it doesn't hurt any more. I'm leaving the drop where it is.",
          "One day the pine will be gone, and the drop will be stone, and the gnat will still be inside. And somebody will find it and wonder about it, like I wonder about the Old Bones.",
        ],
      },
      fr: {
        title: "Les gouttes qui gardent",
        offer: [
          "Regarde, sur l'entaille de Kesh. Ne souffle pas dessus. Il y a un moucheron dans cette goutte, et ses pattes bougent encore.",
          "Kesh dit qu'à la fin de l'été la goutte durcit, et qu'ensuite elle garde le moucheron plus longtemps que personne ne s'en souvient. Mais combien de temps, au juste ? Personne ici ne sait me le dire.",
          "Ysa dit que les Old Bones, à l'est de Fernhollow, ont été une créature autrefois, et que le sol les a gardés. Tu veux bien aller les voir pour moi ? Je veux savoir combien de temps le sol garde les choses.",
        ],
        accepted: "À l'est de Fernhollow, après le Fern Pool. Regarde bien. Je veux tout savoir.",
        summary:
          "Lio, à Sapwell, a trouvé un moucheron pris dans une goutte de résine fraîche et voudrait savoir combien de temps les choses peuvent être gardées. Va voir les Old Bones, à l'est de Fernhollow, puis raconte à Lio ce que tu as vu.",
        reminder: "Les Old Bones, à l'est de Fernhollow. Je surveille le moucheron en t'attendant.",
        complete: [
          "Tu les as vus ? C'étaient vraiment des os ?",
          "De la pierre ? Des côtes en pierre, de part en part, qui ont encore la forme de côtes ?",
          "Alors le sol ne fait pas que garder les choses. Il les change en lui-même, lentement, et il garde la forme.",
          "Le moucheron a cessé de bouger à midi. Kesh dit qu'il n'a plus mal. Je laisse la goutte où elle est.",
          "Un jour le pin aura disparu, la goutte sera de la pierre, et le moucheron sera toujours dedans. Et quelqu'un le trouvera et se posera des questions, comme moi devant les Old Bones.",
        ],
      },
    },
  },
  {
    id: "older-than-the-hills",
    giverId: "lio",
    turnInId: "oskel",
    requires: ["drops-that-hold", "sap-turned-to-stone"],
    level: 13,
    objectives: [],
    reward: { xp: 520, money: 150, items: { "clear-amber": 1 } },
    text: {
      en: {
        title: "Older Than the Hills",
        offer: [
          "Duna says someone at Redcrag who knaps flint keeps flies in yellow stone, and calls the stone sap. Oskel. You've met Oskel, haven't you?",
          "Kesh found an old drop from last summer, hard already, with a gnat in it just like mine. Mine stays on the tree. But this one could travel.",
          "Will you take it to Redcrag? Ask Oskel if it's the same. Ask if mine will turn into that.",
        ],
        accepted: "Don't let it get warm in your hand. Kesh says warm drops go soft again.",
        summary:
          "Lio wants to know whether a drop of resin turns into amber. Take the hardened drop Kesh found, with its gnat, to Oskel the flint-knapper at Redcrag.",
        reminder: "Oskel, at Redcrag. Ask if mine will turn into that.",
        complete: [
          "A drop of pine sap with a gnat in it. From Sapwell, you say? Put it next to mine. Look.",
          "Same wings. Same little hooked legs. That one has been waiting one summer. Mine has been waiting since before these cliffs stood up.",
          "Yes. Tell the child yes. Give a drop long enough, and the right ground over it, and it goes from soft to hard to stone you can see through.",
          "Here, take this to Lio too. The clearest amber I've ever struck, with nothing in it but light. That's what the summer drop becomes, if nobody digs it up too soon.",
        ],
      },
      fr: {
        title: "Plus vieux que les collines",
        offer: [
          "Duna dit qu'à Redcrag, quelqu'un qui taille le silex garde des mouches dans de la pierre jaune, et dit que cette pierre, c'est de la sève. Oskel. Tu connais Oskel, non ?",
          "Kesh a trouvé une vieille goutte de l'été dernier, déjà dure, avec un moucheron dedans, comme le mien. Le mien reste sur l'arbre. Mais celle-là peut voyager.",
          "Tu veux bien l'apporter à Redcrag ? Demande à Oskel si c'est pareil. Demande si la mienne deviendra comme ça.",
        ],
        accepted:
          "Ne la laisse pas chauffer dans ta main. Kesh dit que les gouttes chaudes redeviennent molles.",
        summary:
          "Lio voudrait savoir si une goutte de résine devient de l'ambre. Apporte la goutte durcie que Kesh a trouvée, avec son moucheron, à Oskel, à Redcrag.",
        reminder: "Oskel, à Redcrag. Demande si la mienne deviendra comme ça.",
        complete: [
          "Une goutte de sève de pin avec un moucheron dedans. De Sapwell, tu dis ? Pose-la à côté de la mienne. Regarde.",
          "Mêmes ailes. Mêmes petites pattes crochues. Celui-là attend depuis un été. Le mien attend depuis avant que ces falaises se dressent.",
          "Oui. Dis oui à l'enfant. Laisse une goutte assez longtemps, avec la bonne terre par-dessus, et elle passe de molle à dure, puis à une pierre qu'on voit à travers.",
          "Tiens, apporte aussi ça à Lio. L'ambre le plus clair que j'aie jamais détaché, avec rien dedans que de la lumière. Voilà ce que devient la goutte de l'été, si personne ne la déterre trop tôt.",
        ],
      },
    },
  },
  {
    id: "what-the-sap-keeps",
    giverId: "oskel",
    turnInId: "lio",
    requires: ["older-than-the-hills"],
    level: 13,
    objectives: [{ kind: "deliver", itemId: "clear-amber", count: 1 }],
    reward: { xp: 420, money: 120, items: { "cycad-nut": 3 } },
    text: {
      en: {
        title: "What the Sap Keeps",
        offer: [
          "Don't forget the amber for the child. It's no use in your bag.",
          "And keep the gnat, the old drop. Lio should see the two side by side: the one that's begun, and the one that's finished.",
        ],
        accepted: "Mind the sharp edge. I left it rough on purpose, so the light breaks in it.",
        summary:
          "Oskel says yes: given long enough, resin becomes amber. Bring Lio a piece of clear amber, and the old drop with its gnat, back at Sapwell.",
        reminder: "One clear amber for the child, at Sapwell. If you've used mine, strike another.",
        complete: [
          "Oskel said yes? Really yes?",
          "Let me hold them together. The drop with the gnat, and the clear stone... it's like looking at the same thing on its first day and on its last.",
          "So my gnat, on the pine, is going to wait that long too. Longer than Sapwell. Longer than the spring.",
          "Kesh says we won't tap that pine any more. We'll leave it to keep what it's keeping. Somebody, one day, will thank us for that.",
        ],
      },
      fr: {
        title: "Ce que garde la sève",
        offer: [
          "N'oublie pas l'ambre pour l'enfant. Il ne sert à rien au fond de ton sac.",
          "Et garde le moucheron, la vieille goutte. Lio doit voir les deux côte à côte : celle qui commence, et celle qui a fini.",
        ],
        accepted: "Attention au bord. Je l'ai laissé brut exprès, pour que la lumière s'y brise.",
        summary:
          "Oskel dit oui : avec assez de temps, la résine devient de l'ambre. Rapporte à Lio, à Sapwell, un morceau d'ambre clair, avec la vieille goutte et son moucheron.",
        reminder:
          "Un ambre clair pour l'enfant, à Sapwell. Si tu as utilisé le mien, détaches-en un autre.",
        complete: [
          "Oskel a dit oui ? Vraiment oui ?",
          "Laisse-moi les tenir ensemble. La goutte avec le moucheron, et la pierre claire... c'est comme regarder la même chose à son premier jour et à son dernier.",
          "Alors mon moucheron, sur le pin, va attendre aussi longtemps que ça. Plus longtemps que Sapwell. Plus longtemps que la source.",
          "Kesh dit qu'on ne saignera plus ce pin. On le laissera garder ce qu'il garde. Quelqu'un, un jour, nous en remerciera.",
        ],
      },
    },
  },
  {
    id: "three-prints",
    giverId: "miro",
    turnInId: "miro",
    requires: ["second-partner"],
    level: 5,
    objectives: [
      { kind: "show", speciesId: "compsognathus", count: 1 },
      { kind: "show", speciesId: "scelidosaurus", count: 1 },
      { kind: "show", speciesId: "dimorphodon", count: 1 },
    ],
    reward: { xp: 240, money: 120, items: { "fern-salve": 2 } },
    text: {
      en: {
        title: "Three Prints",
        offer: [
          "Don't tell Hanno, but I've been pressing clay into tracks. Look: three prints, and I can't read a single one.",
          "This tiny one, three thin toes, was all over the drying racks. This round one, with four blunt toes like a hand, was on the terraces where the cycads grow. And this one, by the lake, is two little feet and a long scrape beside them, like something dragging a stick.",
          "Ysa would know them in a breath. I want to know them too. Bring the creatures that made them, so I can see their feet for myself. Tame them, keep them in your team, and come and show me.",
        ],
        accepted:
          "The racks, the terraces, the lake shore. Every place has its own creatures, Ysa says. That's half of reading tracks.",
        summary:
          "Miro, at Greatroot, wants to see the creatures that left three prints: by the drying racks, on the Cycad Terraces and on the Broadwater shore. Bring one of each in your team.",
        reminder:
          "Three thin toes in the ferns. Four blunt toes on the terraces. Two feet and a scrape by the lake. Bring them along!",
        complete: [
          "Let me see their feet. Hold still, little one... Three thin toes. A Compsognathus! They ran across the racks like they owned them.",
          "And four blunt toes, wide as a hand: the armoured one, the Scelidosaurus. It walks so slowly the print is deep all the way round.",
          "And this one doesn't walk at all, does it? It flies, and lands on its feet, and the long scrape is its wing folded up, dragging along the mud. A Dimorphodon!",
          "Three prints, three creatures, three places. I'll never mix them up again.",
        ],
      },
      fr: {
        title: "Trois empreintes",
        offer: [
          "Ne le dis pas à Hanno, mais je presse de l'argile dans les traces. Regarde : trois empreintes, et je ne sais en lire aucune.",
          "Celle-ci, toute petite, trois doigts fins, il y en avait partout sur les séchoirs. Celle-là, ronde, avec quatre doigts épais comme une main, était sur les terrasses où poussent les cycas. Et celle-ci, au bord du lac, c'est deux petits pieds et une longue rayure à côté, comme quelque chose qui traîne un bâton.",
          "Ysa les reconnaîtrait en un souffle. Moi aussi, je veux les reconnaître. Amène-moi les créatures qui les ont faites, que je voie leurs pieds de mes yeux. Apprivoise-les, garde-les dans ton équipe, et viens me les montrer.",
        ],
        accepted:
          "Les séchoirs, les terrasses, la rive du lac. Chaque endroit a ses créatures, dit Ysa. C'est déjà la moitié de la lecture des traces.",
        summary:
          "Miro, à Greatroot, veut voir les créatures qui ont laissé trois empreintes : près des séchoirs, sur les Cycad Terraces et sur la rive de Broadwater. Amènes-en une de chaque dans ton équipe.",
        reminder:
          "Trois doigts fins dans les fougères. Quatre doigts épais sur les terrasses. Deux pieds et une rayure au bord du lac. Amène-les !",
        complete: [
          "Fais voir leurs pieds. Ne bouge pas, toi... Trois doigts fins. Un Compsognathus ! Ils couraient sur les séchoirs comme s'ils étaient chez eux.",
          "Et quatre doigts épais, larges comme une main : le cuirassé, le Scelidosaurus. Il marche si lentement que l'empreinte est profonde tout autour.",
          "Et celui-là ne marche pas du tout, hein ? Il vole, il se pose sur ses pieds, et la longue rayure, c'est son aile repliée qui traîne dans la boue. Un Dimorphodon !",
          "Trois empreintes, trois créatures, trois endroits. Je ne les confondrai plus jamais.",
        ],
      },
    },
  },
  {
    id: "a-mark-on-the-post",
    giverId: "miro",
    turnInId: "hanno",
    requires: ["three-prints"],
    level: 5,
    objectives: [],
    reward: { xp: 120, money: 80, items: {} },
    text: {
      en: {
        title: "A Mark on the Post",
        offer: [
          "Hanno carves a mark on the post for every creature that sleeps by Greatroot's fire. Yours have slept here now. They should have their marks.",
          "But Hanno says I talk too fast and carve too crooked. Will you ask for me? Hanno listens to people who come from outside.",
        ],
        accepted: "Hanno sits by the post, carving. Always carving.",
        summary:
          "Miro wants the three creatures you showed to have their marks on Greatroot's carving post. Ask Hanno, who carves by the post.",
        reminder: "Hanno's by the post. Ask nicely, Hanno likes that.",
        complete: [
          "A Compsognathus, a Scelidosaurus and a Dimorphodon. And Miro read the prints alone?",
          "Then they have earned their marks. Three toes, four toes, and a scrape for the wing. There.",
          "Every mark on this post is a creature someone of Greatroot brought home. Now three of them are yours. That makes you Greatroot too, whatever cave you sleep in.",
          "Go and tell Duna. Greatroot looks after its own, and Duna keeps Orra's best poultices for Greatroot folk.",
        ],
      },
      fr: {
        title: "Une marque sur le poteau",
        offer: [
          "Hanno grave une marque sur le poteau pour chaque créature qui dort près du feu de Greatroot. Les tiennes ont dormi ici, maintenant. Elles devraient avoir leur marque.",
          "Mais Hanno dit que je parle trop vite et que je grave de travers. Tu veux bien demander pour moi ? Hanno écoute les gens qui viennent d'ailleurs.",
        ],
        accepted: "Hanno est assis près du poteau, à graver. Toujours à graver.",
        summary:
          "Miro voudrait que les trois créatures que tu lui as montrées aient leur marque sur le poteau gravé de Greatroot. Demande à Hanno, qui grave près du poteau.",
        reminder: "Hanno est près du poteau. Demande gentiment, Hanno aime ça.",
        complete: [
          "Un Compsognathus, un Scelidosaurus et un Dimorphodon. Et Miro a lu les empreintes sans aide ?",
          "Alors elles ont gagné leur marque. Trois doigts, quatre doigts, et une rayure pour l'aile. Voilà.",
          "Chaque marque de ce poteau est une créature que quelqu'un de Greatroot a ramenée. Trois d'entre elles sont à toi, maintenant. Ça fait de toi quelqu'un de Greatroot, quelle que soit la grotte où tu dors.",
          "Va le dire à Duna. Greatroot prend soin des siens, et Duna garde les meilleurs cataplasmes d'Orra pour les gens de Greatroot.",
        ],
      },
    },
  },
  {
    id: "the-elders-apprentice",
    giverId: "hanno",
    turnInId: "ysa",
    requires: ["a-mark-on-the-post"],
    level: 5,
    objectives: [],
    reward: { xp: 160, money: 100, items: { "amber-lure": 2 } },
    text: {
      en: {
        title: "The Elder's Apprentice",
        offer: [
          "That child will never carve straight. But reading three prints alone, at that age? I couldn't, and I've been looking at feet my whole life.",
          "Greatroot has carvers and weavers and healers. It has no one to read the ground. Ysa is old, and she has no apprentice.",
          "Take Miro's clay casts to her, at the ford. Don't ask her anything. Just put them in her hands and let her look.",
        ],
        accepted: "Wrap them in leaves. Clay cracks if it dries in the sun.",
        summary:
          "Hanno thinks Miro has a tracker's eye. Take Miro's clay casts of the three prints to Elder Ysa at the river ford, and let her look.",
        reminder: "The ford, north of Fernhollow. Just put them in her hands.",
        complete: [
          "Clay casts? Who made these? Three toes, four toes, a wing scrape... and the edges pressed so carefully, so nothing smeared.",
          "Miro? The child who climbs the great tree and falls out of it?",
          "Hmph. My grandmother took me on for less. Tell Miro to come to the ford at dawn, and to bring more clay.",
          "The ground has waited a long time for someone new to read it, little one. Thank you for carrying this.",
        ],
      },
      fr: {
        title: "L'apprenti de l'ancienne",
        offer: [
          "Ce gamin ne gravera jamais droit. Mais lire trois empreintes sans aide, à son âge ? Moi, je n'aurais pas su, et je regarde des pieds depuis toujours.",
          "Greatroot a des graveurs, des tisserandes et des guérisseuses. Personne pour lire le sol. Ysa n'est plus jeune, et elle n'a pas d'apprenti.",
          "Apporte-lui les moulages d'argile de Miro, au gué. Ne lui demande rien. Mets-les-lui dans les mains, et laisse-la regarder.",
        ],
        accepted: "Enveloppe-les dans des feuilles. L'argile se fend si elle sèche au soleil.",
        summary:
          "Hanno pense que Miro a l'œil d'un pisteur. Apporte les moulages d'argile des trois empreintes à l'ancienne Ysa, au gué de la rivière, et laisse-la regarder.",
        reminder: "Le gué, au nord de Fernhollow. Mets-les-lui dans les mains, c'est tout.",
        complete: [
          "Des moulages d'argile ? Qui a fait ça ? Trois doigts, quatre doigts, une trace d'aile... et les bords pressés avec tant de soin que rien n'a bavé.",
          "Miro ? Le petit qui grimpe dans le grand arbre et qui en tombe ?",
          "Hmph. Ma grand-mère m'a pris pour moins que ça. Dis à Miro de venir au gué à l'aube, et d'apporter de l'argile.",
          "Le sol attendait depuis longtemps quelqu'un de nouveau pour le lire, petit. Merci d'avoir porté ça.",
        ],
      },
    },
  },
  {
    id: "fern-green",
    giverId: "vesa",
    turnInId: "vesa",
    requires: [],
    level: 3,
    objectives: [{ kind: "deliver", itemId: "fern-frond", count: 4 }],
    reward: { xp: 100, money: 80, items: {} },
    text: {
      en: {
        title: "Fern Green",
        offer: [
          "The Speaker wears the same old cloak to every gathering, and it's the colour of mud. I want to weave her a new one.",
          "Not just any cloak: a map. One band for every land the tribe knows, each in its own colour, so that whoever wears it carries the whole world on her shoulders.",
          "I've never been further than Mirefen. But I can start with home. Bring me four fern fronds for the first band, the Hollow's green.",
        ],
        accepted: "The young fronds give the brightest green. The old ones go brown in the pot.",
        summary:
          "Vesa the Weaver is weaving the Speaker a cloak with a band for every land the tribe knows. Bring her four fern fronds for the first band, the green of Verdant Hollow.",
        reminder: "Four fern fronds. The patches regrow if you give them time.",
        complete: [
          "These are lovely. Watch: into the pot with ash-water, and by tonight the thread will be the colour of the ferns at dawn.",
          "That's one band. The Hollow. Home.",
          "You'll walk further than I ever will. When you see a colour out there that we don't have here, think of me, and bring a little back.",
        ],
      },
      fr: {
        title: "Vert fougère",
        offer: [
          "La Porte-parole porte la même vieille cape à chaque assemblée, et elle est couleur de boue. Je veux lui en tisser une neuve.",
          "Pas n'importe quelle cape : une carte. Une bande pour chaque terre que la tribu connaît, chacune de sa couleur, pour que celle qui la porte ait le monde entier sur les épaules.",
          "Je ne suis jamais allée plus loin que Mirefen. Mais je peux commencer par chez nous. Apporte-moi quatre frondes de fougère pour la première bande, le vert du Creux.",
        ],
        accepted:
          "Les jeunes frondes donnent le vert le plus vif. Les vieilles brunissent dans le pot.",
        summary:
          "Vesa la tisserande tisse pour la Porte-parole une cape avec une bande pour chaque terre que la tribu connaît. Apporte-lui quatre frondes de fougère pour la première bande, le vert de Verdant Hollow.",
        reminder: "Quatre frondes de fougère. Les touffes repoussent si on leur laisse le temps.",
        complete: [
          "Elles sont belles. Regarde : dans le pot avec l'eau de cendre, et ce soir le fil aura la couleur des fougères à l'aube.",
          "Voilà une bande. Le Creux. Chez nous.",
          "Tu iras plus loin que moi. Quand tu verras là-bas une couleur qu'on n'a pas ici, pense à moi, et rapporte-m'en un peu.",
        ],
      },
    },
  },
  {
    id: "lagoon-yellow",
    giverId: "vesa",
    turnInId: "vesa",
    requires: ["fern-green"],
    level: 24,
    objectives: [{ kind: "deliver", itemId: "cone-flower-bud", count: 3 }],
    reward: { xp: 900, money: 250, items: {} },
    text: {
      en: {
        title: "The Yellow of the Lagoon",
        offer: [
          "You've been to the coast, and the plains, and up into the pines. I can see it on your boots.",
          "Tell me true: is there yellow out there? Real yellow, not the brown of dry grass? We have nothing that colour in the Hollow.",
          "They say cone-flowers grow by the lagoon to the north, and in the cold woods beyond. Bring me three buds, and the second band will be the colour of a far-off morning.",
        ],
        accepted: "Pick them closed. An open flower gives its colour to the bees.",
        summary:
          "Vesa wants a yellow the Hollow doesn't have for the second band of the Speaker's cloak. Bring her three cone-flower buds, which grow near Stillwater Lagoon and in Ashmere Woods.",
        reminder: "Three cone-flower buds, picked closed. By the lagoon, they say.",
        complete: [
          "Oh. Oh, look at that. It's like holding a bit of sun.",
          "Tell me about where they grew. Is the water really so still you can see the sky in it? I'll weave that in too, a thread of blue through the yellow.",
          "Two bands. Home, and somewhere I'll never stand. It's already the most beautiful thing I've made.",
        ],
      },
      fr: {
        title: "Le jaune de la lagune",
        offer: [
          "Tu as vu la côte, les plaines, et les pins là-haut. Ça se voit à tes bottes.",
          "Dis-moi la vérité : il y a du jaune, là-bas ? Du vrai jaune, pas le brun de l'herbe sèche ? On n'a rien de cette couleur dans le Creux.",
          "On dit que les fleurs-cônes poussent près de la lagune, au nord, et dans les bois froids au-delà. Apporte-moi trois boutons, et la deuxième bande aura la couleur d'un matin lointain.",
        ],
        accepted: "Cueille-les fermés. Une fleur ouverte donne sa couleur aux abeilles.",
        summary:
          "Vesa veut pour la deuxième bande de la cape un jaune que le Creux n'a pas. Apporte-lui trois boutons de fleur-cône, qui poussent près de Stillwater Lagoon et à Ashmere Woods.",
        reminder:
          "Trois boutons de fleur-cône, cueillis fermés. Près de la lagune, à ce qu'on dit.",
        complete: [
          "Oh. Oh, regarde-moi ça. C'est comme tenir un morceau de soleil.",
          "Parle-moi de l'endroit où elles poussaient. L'eau est vraiment si calme qu'on y voit le ciel ? Je vais tisser ça aussi, un fil de bleu dans le jaune.",
          "Deux bandes. Chez nous, et un endroit où je ne mettrai jamais les pieds. C'est déjà la plus belle chose que j'aie faite.",
        ],
      },
    },
  },
  {
    id: "ash-red",
    giverId: "vesa",
    turnInId: "vesa",
    requires: ["lagoon-yellow", "the-root-healers-trial"],
    level: 32,
    objectives: [{ kind: "deliver", itemId: "emberroot", count: 3 }],
    reward: { xp: 1600, money: 400, items: {} },
    text: {
      en: {
        title: "Red From the Ash",
        offer: [
          "Orra told me about a root that grows where the ground is warm and grey, and bleeds red when you cut it. Emberroot, she calls it.",
          "Red is the hardest colour. Berries fade, clay washes out. But a root that bleeds red in the ash... that red would last.",
          "It's the third band, and the land it comes from is burning. I want the cloak to remember that too. Bring me three emberroots.",
        ],
        accepted:
          "Orra says only a healer she has taught can pull one up whole. You're one of those now.",
        summary:
          "For the third band of the Speaker's cloak, Vesa wants the red of emberroot, which grows in warm, ash-grey ground. Bring her three emberroots, from Ashmere Woods or Emberstrand.",
        reminder: "Three emberroots. Where the ground is warm and grey, Orra says.",
        complete: [
          "They're still warm. How can a root still be warm?",
          "Look at the pot. Like embers. The Speaker will glow when she stands up to speak.",
          "Green for home, yellow for the lagoon, red for the land that burns. One more, I think. Every map needs something dark at its edge.",
        ],
      },
      fr: {
        title: "Le rouge de la cendre",
        offer: [
          "Orra m'a parlé d'une racine qui pousse là où le sol est chaud et gris, et qui saigne rouge quand on la coupe. La braiseracine, elle l'appelle.",
          "Le rouge, c'est la couleur la plus difficile. Les baies pâlissent, l'argile part au lavage. Mais une racine qui saigne rouge dans la cendre... ce rouge-là tiendrait.",
          "C'est la troisième bande, et la terre d'où elle vient est en train de brûler. Je veux que la cape s'en souvienne aussi. Apporte-moi trois braiseracines.",
        ],
        accepted:
          "Orra dit que seul un guérisseur formé par elle peut en arracher une entière. Tu en fais partie, maintenant.",
        summary:
          "Pour la troisième bande de la cape, Vesa veut le rouge de la braiseracine, qui pousse dans un sol chaud et gris de cendre. Apporte-lui trois braiseracines, d'Ashmere Woods ou d'Emberstrand.",
        reminder: "Trois braiseracines. Là où le sol est chaud et gris, dit Orra.",
        complete: [
          "Elles sont encore chaudes. Comment une racine peut-elle être encore chaude ?",
          "Regarde le pot. On dirait des braises. La Porte-parole va rayonner quand elle se lèvera pour parler.",
          "Vert pour chez nous, jaune pour la lagune, rouge pour la terre qui brûle. Encore une, je crois. Toute carte a besoin de quelque chose de sombre sur ses bords.",
        ],
      },
    },
  },
  {
    id: "black-glass",
    giverId: "vesa",
    turnInId: "vesa",
    requires: ["ash-red", "the-oldest-seam"],
    level: 34,
    objectives: [{ kind: "deliver", itemId: "obsidian", count: 2 }],
    reward: { xp: 2200, money: 600, items: { "emberroot-tonic": 1 } },
    text: {
      en: {
        title: "Black Glass",
        offer: [
          "The last band. I've thought about it every night: the edge of the world we know. Beyond the red cliffs, where the smoke is.",
          "Duna has a bead of black glass from the rift. It shines like water at night. Ground fine, it makes a black that drinks the light.",
          "Bring me two pieces of it. Oskel at Redcrag knows how to strike it free without cutting your hands to ribbons.",
        ],
        accepted: "Two pieces. Wrap them well. Glass that cuts once cuts twice.",
        summary:
          "For the last band of the Speaker's cloak, the dark edge of the known world, Vesa wants black glass from the rift. Bring her two pieces of obsidian, from Redcrag Badlands or Emberstrand.",
        reminder: "Two pieces of black glass. Oskel at Redcrag can show you how.",
        complete: [
          "Black glass. I'll grind it all night.",
          "...",
          "There. Feel it. Green, yellow, red, and black along the hem, like the smoke at the end of the road.",
          "I've hung it in the longhouse, over the Speaker's seat, until she wears it at the next gathering. Everyone who sleeps there will see the whole land you walked.",
          "I'll never stand where these colours grew. But I wove them, and that's a kind of going there. Thank you.",
        ],
      },
      fr: {
        title: "Le verre noir",
        offer: [
          "La dernière bande. J'y pense toutes les nuits : le bord du monde qu'on connaît. Au-delà des falaises rouges, là où il y a la fumée.",
          "Duna a une perle de verre noir qui vient de la faille. Elle brille comme l'eau la nuit. Moulue fin, elle donne un noir qui boit la lumière.",
          "Apporte-m'en deux morceaux. Oskel, à Redcrag, sait comment les détacher sans te couper les mains en lanières.",
        ],
        accepted: "Deux morceaux. Emballe-les bien. Le verre qui coupe une fois coupe deux fois.",
        summary:
          "Pour la dernière bande de la cape, le bord sombre du monde connu, Vesa veut du verre noir de la faille. Apporte-lui deux morceaux d'obsidienne, de Redcrag Badlands ou d'Emberstrand.",
        reminder: "Deux morceaux de verre noir. Oskel, à Redcrag, peut te montrer comment faire.",
        complete: [
          "Du verre noir. Je vais le moudre toute la nuit.",
          "...",
          "Voilà. Touche. Vert, jaune, rouge, et du noir le long de l'ourlet, comme la fumée au bout de la route.",
          "Je l'ai suspendue dans la maison longue, au-dessus du siège de la Porte-parole, en attendant qu'elle la porte à la prochaine assemblée. Tous ceux qui dorment là-bas verront la terre entière que tu as parcourue.",
          "Je ne me tiendrai jamais là où ces couleurs ont poussé. Mais je les ai tissées, et c'est une façon d'y aller. Merci.",
        ],
      },
    },
  },
  {
    id: "word-comes-back",
    giverId: "tamu",
    turnInId: "tamu",
    requires: ["the-long-necks-road"],
    level: 26,
    objectives: [],
    reward: { xp: 1500, money: 500, items: { "horsetail-poultice": 2 } },
    text: {
      en: {
        title: "Word Comes Back",
        offer: [
          "So the cave-dweller comes home. The traders' talk got here before you did: the fen, the coast, the red cliffs, a beast that walked out of the smoke.",
          "Talk is a fire that eats whatever you feed it. By the next moon, the beast will have six heads and you will have fought it with your teeth.",
          "Tonight the whole Hollow gathers in the longhouse. Stand up in front of them and tell it once, the way it happened. Then it will be ours, and true.",
        ],
        accepted: "Sit, eat, and when the fire is high, I'll call your name.",
        summary:
          "Speaker Tamu has called the whole Hollow to the longhouse at Greatroot to hear, once and truly, what you found beyond the fen. Tell Tamu when you're ready to speak.",
        reminder: "The longhouse is full. Everyone's waiting for you.",
        complete: [
          "Quiet, all of you. Listen.",
          "...",
          "Huh. No six heads. A hungry animal pushed out of its home by the burning ground, an old bull who knew a road, and a child of the Hollow who went to see for themself.",
          "That is a better story than the traders' one, and it has the advantage of being true. From tonight, it's the one we tell.",
          "Duna was listening too. From now on, the tonics Orra keeps for the Hollow's own are on Duna's shelf for you.",
          "Ysa's been sitting at the back all evening with that look she gets. Go and see her before she goes back to her river. I think the old song isn't finished with you.",
        ],
      },
      fr: {
        title: "La parole revient",
        offer: [
          "Ainsi l'habitant des grottes revient chez lui. Les bavardages des marchands sont arrivés avant toi : le marais, la côte, les falaises rouges, une bête sortie de la fumée.",
          "Les bavardages, c'est un feu qui mange tout ce qu'on lui donne. À la prochaine lune, la bête aura six têtes, et tu l'auras combattue avec les dents.",
          "Ce soir, tout le Creux se réunit dans la maison longue. Lève-toi devant eux et raconte-le une fois, comme ça s'est passé. Alors ce sera notre histoire, et elle sera vraie.",
        ],
        accepted: "Assieds-toi, mange, et quand le feu sera haut, j'appellerai ton nom.",
        summary:
          "Tamu, la Porte-parole, a réuni tout le Creux dans la maison longue de Greatroot pour entendre une fois, et vraiment, ce que tu as trouvé au-delà du marais. Dis à Tamu quand tu es prêt à parler.",
        reminder: "La maison longue est pleine. Tout le monde t'attend.",
        complete: [
          "Silence, vous tous. Écoutez.",
          "...",
          "Tiens. Pas de six têtes. Une bête affamée chassée de chez elle par la terre qui brûle, un vieux mâle qui connaissait une route, et un enfant du Creux qui est allé voir par lui-même.",
          "C'est une meilleure histoire que celle des marchands, et elle a l'avantage d'être vraie. À partir de ce soir, c'est celle-là qu'on racontera.",
          "Duna écoutait aussi. Désormais, les toniques qu'Orra garde pour les gens du Creux sont sur l'étagère de Duna, pour toi.",
          "Ysa est restée assise au fond toute la soirée, avec cet air qu'elle prend parfois. Va la voir avant qu'elle reparte à sa rivière. Je crois que le vieux chant n'en a pas fini avec toi.",
        ],
      },
    },
  },
  {
    id: "the-giants-walk-through",
    giverId: "ysa",
    turnInId: "ysa",
    requires: ["word-comes-back", "taller-than-the-painting"],
    level: 30,
    objectives: [{ kind: "setBattle", setBattleId: "reed-lurker", count: 1 }],
    reward: { xp: 2800, money: 700, items: { "clear-amber": 2 } },
    text: {
      en: {
        title: "The Giants Walk Through",
        offer: [
          "Feel the ground, little one. Put your hand flat on it. There.",
          "My grandmother felt this once, when she was smaller than Miro. The next morning there were giants at the Broadwater, drinking, with their heads above the trees.",
          "They're coming again: giants like the one you stood before in the basin, walking the old road down to our lake to drink.",
          "But something waits in the Broadwater reeds for the calves. I've seen its crest. Go ahead of the herd, and make sure the water is safe when they arrive.",
        ],
        accepted:
          "The north shore of the Broadwater, in the reeds. Go quietly. Giants startle too.",
        summary:
          "A Brachiosaurus herd is coming down the old road to drink at the Broadwater, as in Ysa's grandmother's day. A Cryolophosaurus waits in the reeds of the north shore for the calves. Face it before the herd arrives, then return to Ysa.",
        reminder: "The north shore of the Broadwater. The ground is shaking harder. Hurry.",
        complete: [
          "Hush. Look up. No, higher.",
          "There they are, at the water. Heads above the trees, just as she painted them. The calves are drinking between their mothers' legs, and nothing is waiting in the reeds.",
          "You chased it off. It won't come back to these shores while the giants are here.",
          "Seventy summers I've looked at that painting, and I never thought I'd see it walk. Sit with me a while. We'll just watch.",
        ],
        completeIfTamed: [
          "Hush. Look up. No, higher.",
          "There they are, at the water. Heads above the trees, just as she painted them. The calves are drinking between their mothers' legs, and nothing is waiting in the reeds.",
          "And the crested one walks at your heel now, gentle as a calf itself. It was only hungry, like the Allosaurus was. Most of them are.",
          "Seventy summers I've looked at that painting, and I never thought I'd see it walk. Sit with me a while. We'll just watch.",
        ],
      },
      fr: {
        title: "Les géants traversent",
        offer: [
          "Sens le sol, petit. Pose ta main à plat dessus. Voilà.",
          "Ma grand-mère a senti ça une fois, quand elle était plus petite que Miro. Le lendemain matin, il y avait des géants à Broadwater, qui buvaient, la tête au-dessus des arbres.",
          "Ils reviennent : des géants comme celui devant qui tu t'es tenu dans le bassin, qui suivent la vieille route jusqu'à notre lac pour boire.",
          "Mais quelque chose attend les petits dans les roseaux de Broadwater. J'ai vu sa crête. Pars devant le troupeau, et fais en sorte que l'eau soit sûre quand ils arriveront.",
        ],
        accepted:
          "La rive nord de Broadwater, dans les roseaux. Vas-y doucement. Les géants aussi prennent peur.",
        summary:
          "Un troupeau de Brachiosaurus descend la vieille route pour boire à Broadwater, comme au temps de la grand-mère d'Ysa. Un Cryolophosaurus attend les petits dans les roseaux de la rive nord. Affronte-le avant l'arrivée du troupeau, puis retourne voir Ysa.",
        reminder: "La rive nord de Broadwater. Le sol tremble de plus en plus fort. Fais vite.",
        complete: [
          "Chut. Lève les yeux. Non, plus haut.",
          "Les voilà, au bord de l'eau. La tête au-dessus des arbres, exactement comme elle les a peints. Les petits boivent entre les pattes de leurs mères, et rien ne les attend dans les roseaux.",
          "Tu l'as chassé. Il ne reviendra pas sur ces rives tant que les géants seront là.",
          "Soixante-dix étés que je regarde cette peinture, et je n'aurais jamais cru la voir marcher. Assieds-toi un moment avec moi. On va juste regarder.",
        ],
        completeIfTamed: [
          "Chut. Lève les yeux. Non, plus haut.",
          "Les voilà, au bord de l'eau. La tête au-dessus des arbres, exactement comme elle les a peints. Les petits boivent entre les pattes de leurs mères, et rien ne les attend dans les roseaux.",
          "Et celui à crête marche sur tes talons, maintenant, doux comme un petit. Il avait seulement faim, comme l'Allosaurus. La plupart n'ont que faim.",
          "Soixante-dix étés que je regarde cette peinture, et je n'aurais jamais cru la voir marcher. Assieds-toi un moment avec moi. On va juste regarder.",
        ],
      },
    },
  },
  {
    id: "marks-that-last",
    giverId: "hanno",
    turnInId: "hanno",
    requires: ["the-elders-apprentice"],
    level: 6,
    objectives: [{ kind: "deliver", itemId: "bone-shard", count: 3 }],
    reward: { xp: 180, money: 90, items: {} },
    text: {
      en: {
        title: "Marks That Last",
        offer: [
          "The post is full. Marks from the top to the ground, and the bottom ones are going soft. Wood remembers for a lifetime, no longer.",
          "At the Old Bones, east of Fernhollow, the ground gives up splinters of bone gone to stone after the rain. Heavier than bone, and they carve just the same.",
          "Dig me three. With your hands, not a spear. Bone breaks where you rush it.",
        ],
        accepted:
          "Dig slowly. The ground has kept them a long time. It can let them go slowly too.",
        summary:
          "Hanno's carving post is full, and wood rots. Dig three Bone Shards out of the ground at the Old Bones, east of Fernhollow, and bring them to Hanno at Greatroot to carve the marks on.",
        reminder: "Three shards from the Old Bones. Bone gone to stone, heavy in the hand.",
        complete: [
          "Heavy, aren't they? Feel the cold in them. That's the stone. The bone is still there, it only changed what it's made of.",
          "The first marks of the new post go on these: Miro's three. They'll outlast the post, and me, and maybe the great tree.",
          "Did the ground show you a shape as you dug? Ribs, a jaw, the curl of a tail? It does that, sometimes.",
          "I carve shapes. I don't read them. Maren the Stone-Reader does, at Stillwater, if you ever walk that far. Take Maren what you find.",
        ],
      },
      fr: {
        title: "Des marques qui durent",
        offer: [
          "Le poteau est plein. Des marques du haut jusqu'au sol, et celles du bas commencent à pourrir. Le bois se souvient le temps d'une vie, pas plus.",
          "Aux Old Bones, à l'est de Fernhollow, la terre rend des éclats d'os changés en pierre après la pluie. Plus lourds que l'os, et ils se gravent pareil.",
          "Déterre-m'en trois. Avec les mains, pas avec une lance. L'os casse là où on le brusque.",
        ],
        accepted:
          "Creuse doucement. La terre les garde depuis longtemps. Elle peut bien les rendre doucement.",
        summary:
          "Le poteau gravé de Hanno est plein, et le bois pourrit. Déterre trois éclats d'os aux Old Bones, à l'est de Fernhollow, et rapporte-les à Hanno, à Greatroot, pour y graver les marques.",
        reminder: "Trois éclats des Old Bones. De l'os devenu pierre, lourd dans la main.",
        complete: [
          "Lourds, hein ? Sens le froid dedans. C'est la pierre. L'os est toujours là, il a seulement changé de matière.",
          "Les premières marques du nouveau poteau iront là-dessus : les trois de Miro. Elles dureront plus que le poteau, plus que moi, et peut-être plus que le grand arbre.",
          "La terre t'a montré une forme, pendant que tu creusais ? Des côtes, une mâchoire, une queue enroulée ? Ça lui arrive.",
          "Moi, je grave les formes. Je ne les lis pas. Maren, la liseuse de pierres, sait les lire, à Stillwater, si tu marches un jour jusque-là. Apporte à Maren ce que tu trouves.",
        ],
      },
    },
  },
  {
    id: "too-quick-for-the-axe",
    giverId: "kesh",
    turnInId: "kesh",
    requires: ["second-partner"],
    level: 5,
    objectives: [
      {
        kind: "catch",
        speciesId: "dryosaurus",
        mapId: "verdant-hollow",
        count: 1,
      },
    ],
    reward: {
      xp: 170,
      money: 80,
      items: {
        "amber-lure": 2,
      },
    },
    text: {
      en: {
        title: "Too Quick for the Axe",
        offer: [
          "Some beaked thing comes to lick the resin off my cuts before it hardens. Every morning, half a night's tapping, gone.",
          "I've tried to chase it. I take one step, and it's already three trees away, with its tail held out straight behind it like a stick.",
          "You're quicker with creatures than I am. Tame me one, and let me see how it does that.",
        ],
        accepted:
          "They come to the cuts at first light, all around Sapwell. Don't run after it. Let it come to you.",
        summary:
          "Something quick licks the fresh resin off Kesh's cuts every morning. Tame a Dryosaurus in Verdant Hollow and bring it to Kesh at Sapwell.",
        reminder: "One of the quick beaked ones. Let it come to you.",
        complete: [
          "Feel its legs. The thighbone is short, and the shin below it is long, longer than the thigh. Like a deer's.",
          "And the tail doesn't wag. It's stiff all the way down. It holds it out to keep its balance when it turns.",
          "Nothing I can do about legs like those. I'll tap higher up the trunk, out of reach.",
        ],
      },
      fr: {
        title: "Trop vif pour la hache",
        offer: [
          "Une bête à bec vient lécher la résine sur mes entailles avant qu'elle durcisse. Chaque matin, la moitié d'une nuit de saignée, partie.",
          "J'ai essayé de la chasser. Je fais un pas, et elle est déjà trois arbres plus loin, la queue tendue derrière elle comme un bâton.",
          "Tu t'y connais mieux que moi en créatures. Apprivoise-m'en une, que je voie comment elle fait.",
        ],
        accepted:
          "Elles viennent aux entailles au premier jour, tout autour de Sapwell. Ne lui cours pas après. Laisse-la venir.",
        summary:
          "Une bête rapide lèche chaque matin la résine fraîche sur les entailles de Kesh. Apprivoise un Dryosaurus à Verdant Hollow et amène-le à Kesh, à Sapwell.",
        reminder: "Une des bêtes à bec rapides. Laisse-la venir à toi.",
        complete: [
          "Touche ses pattes. L'os de la cuisse est court, et le tibia en dessous est long, plus long que la cuisse. Comme chez un cerf.",
          "Et la queue ne remue pas. Elle est raide jusqu'au bout. Elle la tient tendue pour garder l'équilibre quand elle tourne.",
          "Je ne peux rien contre des pattes pareilles. J'entaillerai plus haut sur le tronc, hors de sa portée.",
        ],
      },
    },
  },
];

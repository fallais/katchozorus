import type { QuestContent } from "./questContent";

/**
 * At the mouth of Ashmere's river, the sand-watchers of Driftwall share a warm black beach with
 * everything that lays eggs on it. All summer, striped hunters have circled their wall at night,
 * calling. They are answering a chick that Lusa's son Tilo stole from their great nest and hatched
 * under the store hut, because he wanted one thing on the beach that would stay. Afterwards, Tilo
 * finds out that one call he always knew belongs to a creature he never guessed.
 */
export const EMBERSTRAND_QUESTS: readonly QuestContent[] = [
  {
    id: "the-message-stick",
    giverId: "joro",
    turnInId: "lusa",
    requires: ["the-night-sings-again"],
    level: 36,
    objectives: [],
    reward: { xp: 2200, money: 400, items: {} },
    text: {
      en: {
        title: "The Message Stick",
        offer: [
          "Every summer, when the lake fish are fattest, we smoke a raft-load and float it down the river to the sand-watchers at Driftwall. They give us salt for it. Nobody remembers a summer we didn't go.",
          "This summer, before we could set out, a boy came up the river alone and gave me this. A stick, carved all the way round. A wall. Hunters walking round the wall. And at the end, a hand held up flat.",
          "Stay away. The sand-watchers have never told anyone to stay away. Take the trail south from the lake, down to the sea, and find out why.",
        ],
        accepted:
          "South from the lake shore, down along the outflow. When the sand turns black, you're there.",
        summary:
          "Every summer, the night-fishers trade smoked fish for salt with the sand-watchers at the river mouth. This summer, a boy brought Joro a carved stick that says to stay away. Take the trail south from Ashmere Woods to Driftwall, in Emberstrand, and find out why.",
        reminder: "South from the lake. Find out why they want us to stay away.",
        complete: [
          "Joro sent you? I had that stick carved so that nobody would come. Tilo carved it. My son carves better than I do; I only told him what to say.",
          "But you're here now, with a creature at your heels that doesn't look afraid of much. Maybe that's what we need.",
          "I'm Lusa. I watch the sand for Driftwall. Sit by the fire, and I'll tell you what walks round our wall at night.",
        ],
      },
      fr: {
        title: "Le bâton-message",
        offer: [
          "Chaque été, quand les poissons du lac sont les plus gras, on en fume tout un radeau et on le descend par la rivière jusqu'aux guetteurs de sable de Driftwall. Ils nous donnent du sel en échange. Personne ne se souvient d'un été où on n'y est pas allés.",
          "Cet été, avant qu'on parte, un garçon a remonté la rivière tout seul et m'a donné ça. Un bâton, gravé tout autour. Un mur. Des chasseurs qui tournent autour du mur. Et au bout, une main levée, à plat.",
          "Restez loin. Les guetteurs de sable n'ont jamais dit à personne de rester loin. Prends le sentier au sud du lac, jusqu'à la mer, et découvre pourquoi.",
        ],
        accepted:
          "Au sud de la rive, en suivant le déversoir. Quand le sable devient noir, tu y es.",
        summary:
          "Chaque été, les pêcheurs de nuit échangent du poisson fumé contre du sel avec les guetteurs de sable de l'embouchure. Cet été, un garçon a apporté à Joro un bâton gravé qui dit de rester loin. Prends le sentier au sud d'Ashmere Woods jusqu'à Driftwall, à Emberstrand, et découvre pourquoi.",
        reminder: "Au sud du lac. Découvre pourquoi ils veulent qu'on reste loin.",
        complete: [
          "C'est Joro qui t'envoie ? J'ai fait graver ce bâton pour que personne ne vienne. C'est Tilo qui l'a gravé. Mon fils grave mieux que moi ; je lui ai seulement dit quoi mettre.",
          "Mais tu es là, maintenant, avec une créature sur les talons qui n'a pas l'air d'avoir peur de grand-chose. C'est peut-être ce qu'il nous faut.",
          "Je suis Lusa. Je garde le sable pour Driftwall. Assieds-toi près du feu, je vais te dire ce qui tourne autour de notre mur la nuit.",
        ],
      },
    },
  },
  {
    id: "round-the-wall",
    giverId: "lusa",
    turnInId: "lusa",
    requires: ["the-message-stick"],
    level: 36,
    objectives: [{ kind: "defeat", speciesId: "lourinhanosaurus", mapId: "emberstrand", count: 3 }],
    reward: { xp: 2600, money: 500, items: { "cone-flower-nectar": 2 } },
    text: {
      en: {
        title: "Round the Wall",
        offer: [
          "Since the start of summer, hunters come out of the dunes every night. Lean, quick ones, with stripes down their backs. The same hunters that dig their great nest out by the steamholes.",
          "They don't break in. They don't touch the fish on the racks. They walk round the wall, round and round, and call. All night. We keep the fires high and sleep in turns, and the children don't sleep at all.",
          "Drive them back into the dunes. Beat three of them, and maybe the rest will learn.",
        ],
        accepted: "They hunt the dune grass by day. You won't have to look hard.",
        summary:
          "Every night since the start of summer, striped hunters have walked round Driftwall's wall, calling. Beat three Lourinhanosaurus in Emberstrand, then return to Lusa.",
        reminder: "Three of them. Then maybe we'll sleep.",
        complete: [
          "They came back last night anyway. Fewer, but they came, and they called just the same.",
          "And there's something I can't stop thinking about. They don't sniff at the racks or the fish baskets. They come closest at the store hut. Every night, the store hut.",
          "There's nothing in there but salt and baskets.",
        ],
      },
      fr: {
        title: "Autour du mur",
        offer: [
          "Depuis le début de l'été, des chasseurs sortent des dunes chaque nuit. Des maigres, des rapides, avec des rayures sur le dos. Les mêmes chasseurs qui creusent leur grand nid là-bas, près des trous à vapeur.",
          "Ils n'entrent pas. Ils ne touchent pas au poisson sur les claies. Ils tournent autour du mur, encore et encore, et ils appellent. Toute la nuit. On garde les feux hauts, on dort chacun son tour, et les enfants ne dorment plus du tout.",
          "Repousse-les dans les dunes. Bats-en trois, et peut-être que les autres comprendront.",
        ],
        accepted:
          "Le jour, ils chassent dans les herbes des dunes. Tu n'auras pas à chercher longtemps.",
        summary:
          "Chaque nuit depuis le début de l'été, des chasseurs rayés tournent autour du mur de Driftwall en appelant. Bats trois Lourinhanosaurus à Emberstrand, puis retourne voir Lusa.",
        reminder: "Trois. Après, on dormira peut-être.",
        complete: [
          "Ils sont revenus cette nuit quand même. Moins nombreux, mais ils sont venus, et ils ont appelé pareil.",
          "Et il y a une chose qui ne me sort pas de la tête. Ils ne flairent ni les claies ni les paniers de poisson. C'est de la hutte aux provisions qu'ils s'approchent le plus. Chaque nuit, la hutte aux provisions.",
          "Il n'y a rien là-dedans que du sel et des paniers.",
        ],
      },
    },
  },
  {
    id: "the-great-nest",
    giverId: "lusa",
    turnInId: "lusa",
    requires: ["round-the-wall"],
    level: 37,
    objectives: [{ kind: "visit", mapId: "emberstrand", area: "Great Nest", count: 1 }],
    reward: { xp: 2600, money: 500, items: {} },
    text: {
      en: {
        title: "The Great Nest",
        offer: [
          "The hunters' mothers dig one nest together every summer, out by the steamholes where the sand is hottest. A ring of hollows, a hundred eggs or more, and one mother always lying across it while the others hunt.",
          "Our law has two halves. One egg in ten from the turtles, and never one from the hunters' nest. Never. Nobody from Driftwall goes near it.",
          "But something has upset them, and it started at that nest. Go and look. Keep low, keep downwind, and don't touch anything.",
        ],
        accepted: "East of the gate, where the steam comes out of the sand. Don't touch anything.",
        summary:
          "The hunters' mothers share one great nest by the steamholes, and Driftwall's law says never to go near it. Something there has upset them. Go to the Great Nest in Emberstrand, look without touching, then return to Lusa.",
        reminder: "Out by the steamholes. Look, don't touch.",
        complete: [
          "Footprints? Whose? ...Bare feet. Small ones. All the way out to the nest, and all the way back.",
          "And one hollow in the ring with no egg in it, smoothed over flat, as if somebody pressed the sand down with their hand so it wouldn't show.",
          "The store hut. They always come closest to the store hut. ...Tilo has slept in there since the summer started. He said the sand under it was warmest.",
        ],
      },
      fr: {
        title: "Le grand nid",
        offer: [
          "Chaque été, les mères des chasseurs creusent un seul nid, toutes ensemble, près des trous à vapeur, là où le sable est le plus chaud. Un anneau de creux, cent œufs ou plus, et toujours une mère couchée dessus pendant que les autres chassent.",
          "Notre loi a deux moitiés. Un œuf sur dix aux tortues, et jamais un seul au nid des chasseurs. Jamais. Personne de Driftwall ne s'en approche.",
          "Mais quelque chose les a mis en colère, et ça a commencé à ce nid. Va voir. Reste bas, reste sous le vent, et ne touche à rien.",
        ],
        accepted: "À l'est de la porte, là où la vapeur sort du sable. Ne touche à rien.",
        summary:
          "Les mères des chasseurs partagent un grand nid près des trous à vapeur, et la loi de Driftwall interdit d'en approcher. Quelque chose, là-bas, les a mises en colère. Va au Great Nest, à Emberstrand, regarde sans toucher, puis retourne voir Lusa.",
        reminder: "Près des trous à vapeur. Regarde, ne touche pas.",
        complete: [
          "Des empreintes ? De qui ? ... Des pieds nus. Des petits. Jusqu'au nid, et retour.",
          "Et un creux de l'anneau sans œuf dedans, lissé bien à plat, comme si quelqu'un avait tassé le sable de la main pour que ça ne se voie pas.",
          "La hutte aux provisions. C'est toujours de la hutte aux provisions qu'ils s'approchent. ... Tilo dort là-dedans depuis le début de l'été. Il disait que le sable y était plus chaud.",
        ],
      },
    },
  },
  {
    id: "toward-the-brightest-light",
    giverId: "lusa",
    turnInId: "lusa",
    requires: ["round-the-wall"],
    level: 37,
    objectives: [{ kind: "visit", mapId: "emberstrand", area: "Moonwash Beach", count: 1 }],
    reward: { xp: 2400, money: 500, items: {} },
    text: {
      en: {
        title: "Toward the Brightest Light",
        offer: [
          "This morning the children found turtle hatchlings in the dunes behind the wall. Dozens. Dried out in the sun, every one, a long walk from the water.",
          "The shell-mothers bury their eggs on Moonwash Beach every summer, and every summer the young dig themselves out at night and run down to the sea. They don't go inland. They never go inland.",
          "Go down to the beach and read the tracks for me. Tell me which way they run.",
        ],
        accepted:
          "Out of the south gate and down to the water. The tracks are fresh every morning.",
        summary:
          "Turtle hatchlings have been dying in the dunes behind Driftwall instead of reaching the sea. Go to Moonwash Beach in Emberstrand, see which way their tracks run, then return to Lusa.",
        reminder: "Moonwash Beach. Which way do the tracks run?",
        complete: [
          "Up the beach. Toward the wall. Toward us.",
          "My grandmother told me hatchlings crawl toward the brightest sky. On a dark night, that's the sea, with the moon on the water. This summer, the brightest thing on this shore is our fires. We've kept them high every night because of the hunters.",
          "And I can't let them down. Not while those hunters walk round the wall. So the fires stay, and the little ones walk the wrong way. I hate it.",
        ],
      },
      fr: {
        title: "Vers la lumière la plus vive",
        offer: [
          "Ce matin, les enfants ont trouvé des bébés tortues dans les dunes derrière le mur. Des dizaines. Desséchés au soleil, tous, à une longue marche de l'eau.",
          "Les mères-à-carapace enterrent leurs œufs sur Moonwash Beach chaque été, et chaque été les petits sortent du sable la nuit et courent jusqu'à la mer. Ils ne vont pas vers les terres. Jamais.",
          "Descends à la plage et lis les traces pour moi. Dis-moi dans quel sens elles vont.",
        ],
        accepted:
          "Sors par la porte sud et descends jusqu'à l'eau. Les traces sont fraîches chaque matin.",
        summary:
          "Des bébés tortues meurent dans les dunes derrière Driftwall au lieu de rejoindre la mer. Va à Moonwash Beach, à Emberstrand, regarde dans quel sens vont leurs traces, puis retourne voir Lusa.",
        reminder: "Moonwash Beach. Dans quel sens vont les traces ?",
        complete: [
          "Vers le haut de la plage. Vers le mur. Vers nous.",
          "Ma grand-mère disait que les petits rampent vers le ciel le plus clair. Par une nuit noire, c'est la mer, avec la lune sur l'eau. Cet été, la chose la plus claire de ce rivage, ce sont nos feux. On les garde hauts toutes les nuits, à cause des chasseurs.",
          "Et je ne peux pas les baisser. Pas tant que ces chasseurs tournent autour du mur. Alors les feux restent, et les petits partent du mauvais côté. Je déteste ça.",
        ],
      },
    },
  },
  {
    id: "under-the-store-hut",
    giverId: "lusa",
    turnInId: "tilo",
    requires: ["the-great-nest"],
    level: 37,
    objectives: [],
    reward: { xp: 2400, money: 400, items: {} },
    text: {
      en: {
        title: "Under the Store Hut",
        offer: [
          "Go and talk to Tilo. He's by the store hut. He always is, these days.",
          "If I ask him, he'll lie to me, and then I'll shout, and then he'll never tell me. He won't lie to you. Find out what he's keeping in there.",
        ],
        accepted: "By the store hut. Be gentle with him. Gentler than I'd be.",
        summary:
          "Small footprints lead from the hunters' nest back to Driftwall, and the hunters always come closest to the store hut, where Lusa's son sleeps. Talk to Tilo by the store hut in Driftwall.",
        reminder: "He's by the store hut. Find out what he's keeping.",
        complete: [
          "She sent you, didn't she. ...Fine. Come in. Shut the flap. Don't make any noise, he's asleep.",
          "Here. Under the baskets, in the warm sand. That's Nib. He hatched in my hands. He thinks I'm his mother.",
          "I took his egg at the start of summer, while the mother on the nest was down at the water. Just one. There were more than a hundred. Everything on this beach leaves: the turtles leave their eggs, the hatchlings leave for the sea, the traders leave. I wanted one thing that would stay.",
        ],
      },
      fr: {
        title: "Sous la hutte aux provisions",
        offer: [
          "Va parler à Tilo. Il est près de la hutte aux provisions. Il y est toujours, ces temps-ci.",
          "Si je lui demande, il va me mentir, alors je vais crier, et alors il ne me dira jamais rien. À toi, il ne mentira pas. Découvre ce qu'il garde là-dedans.",
        ],
        accepted:
          "Près de la hutte aux provisions. Sois doux avec lui. Plus doux que je ne le serais.",
        summary:
          "Des petites empreintes mènent du nid des chasseurs à Driftwall, et les chasseurs s'approchent toujours de la hutte aux provisions, où dort le fils de Lusa. Va parler à Tilo, près de la hutte aux provisions de Driftwall.",
        reminder: "Il est près de la hutte aux provisions. Découvre ce qu'il garde.",
        complete: [
          "C'est elle qui t'envoie, hein. ... Bon. Entre. Ferme le rabat. Pas de bruit, il dort.",
          "Là. Sous les paniers, dans le sable chaud. C'est Nib. Il est sorti de l'œuf dans mes mains. Il croit que je suis sa mère.",
          "J'ai pris son œuf au début de l'été, pendant que la mère du nid était descendue boire. Un seul. Il y en avait plus de cent. Tout part, sur cette plage : les tortues laissent leurs œufs, les petits partent pour la mer, les marchands repartent. Je voulais une seule chose qui reste.",
        ],
      },
    },
  },
  {
    id: "the-same-call",
    giverId: "tilo",
    turnInId: "tilo",
    requires: ["under-the-store-hut"],
    level: 38,
    objectives: [{ kind: "catch", speciesId: "lourinhanosaurus", mapId: "emberstrand", count: 1 }],
    reward: { xp: 3000, money: 600, items: { "horsetail-poultice": 2 } },
    text: {
      en: {
        title: "The Same Call",
        offer: [
          "Mother says Nib goes back to the nest. She says it like it's easy. But he smells of me now. Of the hut, and the smoke, and the dried fish. The mothers will smell it and tear him apart.",
          "Nobody knows what a hunter does with a chick that smells of people. Nobody's ever been stupid enough to find out. ...Except me.",
          "If you had a grown one, tamed, we could see what it does when it smells him. Before we take him anywhere. Please.",
        ],
        accepted: "Bring it to the hut. Slowly. If it goes for him, I'm standing in the way.",
        summary:
          "Tilo is afraid the hunters will kill Nib because he smells of people. Tame a Lourinhanosaurus in Emberstrand and bring it to Tilo at Driftwall, to see what a grown hunter does with the chick.",
        reminder: "A grown one, tamed. Bring it slowly.",
        complete: [
          "Wait. Don't let go of it yet. ...Nib's awake. Listen. That's the call he makes every night when I leave the hut.",
          "And it's answering him. Low, from the chest. That's the call from round the wall. Every night, round and round, all summer. They weren't hunting us. They were answering him.",
          "Look at him, he's gone right under its chest. It doesn't care what he smells of. It cares what he sounds like. I can tell every creature on this beach by its call, and I never once listened to that one.",
        ],
      },
      fr: {
        title: "Le même cri",
        offer: [
          "Mère dit que Nib retourne au nid. Elle le dit comme si c'était facile. Mais il sent comme moi, maintenant. La hutte, la fumée, le poisson séché. Les mères vont le sentir et le mettre en pièces.",
          "Personne ne sait ce qu'un chasseur fait d'un petit qui sent les gens. Personne n'a jamais été assez bête pour essayer. ... Sauf moi.",
          "Si tu avais un adulte, apprivoisé, on pourrait voir ce qu'il fait quand il le sent. Avant de l'emmener où que ce soit. S'il te plaît.",
        ],
        accepted: "Amène-le à la hutte. Doucement. S'il s'en prend à lui, je me mets devant.",
        summary:
          "Tilo a peur que les chasseurs tuent Nib parce qu'il sent les gens. Apprivoise un Lourinhanosaurus à Emberstrand et amène-le à Tilo, à Driftwall, pour voir ce qu'un chasseur adulte fait du petit.",
        reminder: "Un adulte, apprivoisé. Amène-le doucement.",
        complete: [
          "Attends. Ne le lâche pas tout de suite. ... Nib est réveillé. Écoute. C'est le cri qu'il fait chaque nuit quand je quitte la hutte.",
          "Et il lui répond. Grave, du fond de la poitrine. C'est le cri qu'on entend autour du mur. Chaque nuit, tout l'été, en tournant. Ils ne nous chassaient pas. Ils lui répondaient.",
          "Regarde-le, il s'est fourré juste sous son poitrail. Ça lui est égal, ce qu'il sent. Ce qui compte, c'est sa voix. Je reconnais chaque créature de cette plage à son cri, et celui-là, je ne l'ai jamais écouté.",
        ],
      },
    },
  },
  {
    id: "the-mother-on-the-nest",
    giverId: "lusa",
    turnInId: "tilo",
    requires: ["the-same-call"],
    level: 39,
    objectives: [{ kind: "setBattle", setBattleId: "great-nest-lourinhanosaurus", count: 1 }],
    reward: { xp: 4200, money: 900, items: {} },
    text: {
      en: {
        title: "The Mother on the Nest",
        offer: [
          "So they were answering him. All summer, and we lit fires against them.",
          "Tonight he goes back. Tilo carries him, because he's the one who took him. But the mother lying on the nest has lain there all summer over one empty hollow, and she won't let anyone near.",
          "Hold her off long enough for Tilo to set him down at the rim. Don't hurt her more than you have to. She's done nothing wrong. None of them have.",
        ],
        accepted: "Tilo's waiting at the gate with Nib in his arms. Go together.",
        summary:
          "The hunters circled Driftwall all summer answering Nib's calls. Go with Tilo to the Great Nest in Emberstrand and hold off the mother guarding it, beat her or tame her, so Tilo can give Nib back. Then talk to Tilo.",
        reminder: "Hold her off. Let Tilo get to the rim.",
        complete: [
          "She backed onto the nest and lay down, and I put him at the edge, and he just... ran. Squeaking. Straight under her chest. She put her head down over him.",
          "He didn't look back. ...Yes, he did. Once. Then the other mothers came up out of the dunes and lay down round the ring, all of them, and I couldn't see him any more.",
          "They take turns, you know. All summer. He's going to have more mothers than anyone on this beach.",
        ],
        completeIfTamed: [
          "She's yours now? She keeps looking back at the nest. ...It's all right. Look.",
          "The other mothers came up out of the dunes as soon as she stepped off, and one of them lay straight down in her place. I put Nib at the rim and he ran right under her, squeaking. He didn't look back. ...Yes, he did. Once.",
          "They take turns, you know. All summer. He's going to have more mothers than anyone on this beach.",
        ],
      },
      fr: {
        title: "La mère du nid",
        offer: [
          "Alors ils lui répondaient. Tout l'été, et nous, on allumait des feux contre eux.",
          "Ce soir, il retourne au nid. C'est Tilo qui le porte, puisque c'est lui qui l'a pris. Mais la mère couchée sur le nid y est restée tout l'été, au-dessus d'un creux vide, et elle ne laissera personne approcher.",
          "Retiens-la assez longtemps pour que Tilo le dépose au bord. Ne lui fais pas plus de mal qu'il ne faut. Elle n'a rien fait de mal. Aucune d'entre elles.",
        ],
        accepted: "Tilo t'attend à la porte, avec Nib dans les bras. Allez-y ensemble.",
        summary:
          "Tout l'été, les chasseurs ont tourné autour de Driftwall en répondant aux cris de Nib. Va avec Tilo au Great Nest, à Emberstrand, et retiens la mère qui le garde, bats-la ou apprivoise-la, pour que Tilo puisse rendre Nib. Puis parle à Tilo.",
        reminder: "Retiens-la. Laisse Tilo arriver jusqu'au bord.",
        complete: [
          "Elle a reculé sur le nid et elle s'est couchée, et je l'ai posé au bord, et il a... couru. En piaillant. Droit sous son poitrail. Elle a baissé la tête sur lui.",
          "Il ne s'est pas retourné. ... Si. Une fois. Puis les autres mères sont sorties des dunes et se sont couchées tout autour de l'anneau, toutes, et je ne l'ai plus vu.",
          "Elles se relaient, tu sais. Tout l'été. Il va avoir plus de mères que n'importe qui sur cette plage.",
        ],
        completeIfTamed: [
          "Elle est à toi, maintenant ? Elle n'arrête pas de regarder le nid. ... Ça va. Regarde.",
          "Les autres mères sont sorties des dunes dès qu'elle en est descendue, et l'une d'elles s'est couchée tout de suite à sa place. J'ai posé Nib au bord et il a couru droit sous elle, en piaillant. Il ne s'est pas retourné. ... Si. Une fois.",
          "Elles se relaient, tu sais. Tout l'été. Il va avoir plus de mères que n'importe qui sur cette plage.",
        ],
      },
    },
  },
  {
    id: "a-new-message-stick",
    giverId: "tilo",
    turnInId: "joro",
    requires: ["the-mother-on-the-nest"],
    level: 39,
    objectives: [],
    reward: { xp: 2600, money: 600, items: { "clear-amber": 3 } },
    text: {
      en: {
        title: "A New Message Stick",
        offer: [
          "Last night nobody walked round the wall. Mother let the fires burn down, and everyone slept, even the babies. I lay awake and listened to the nest instead. You can hear it from here, if the wind's right.",
          "The night-fishers should have come down for salt by now. They didn't, because of my stick. So I carved them a new one.",
          "Will you take it to Joro? Tell him I carved this one too.",
        ],
        accepted: "Don't drop it in the river. It took me all morning.",
        summary:
          "The hunters have stopped circling Driftwall, and Tilo has carved a new message stick for the night-fishers. Take it to Joro at Torchreed, in Ashmere Woods.",
        reminder: "Joro, up at the lake. Don't drop it in the river.",
        complete: [
          "Another stick from Driftwall? Let me see. A wall. A hunter... and a little hunter beside it. And a hand, held open this time.",
          "Come. That's what an open hand means. Come down, the trade's on.",
          "Hunters circling a wall all summer for one small voice, and a whole camp lighting fires against them. And us, lighting torches all summer to call the eye-wings home. Everybody's calling someone. We'll load the raft tomorrow.",
        ],
      },
      fr: {
        title: "Un nouveau bâton-message",
        offer: [
          "Cette nuit, personne n'a tourné autour du mur. Mère a laissé les feux baisser, et tout le monde a dormi, même les bébés. Moi, je suis resté éveillé à écouter le nid. On l'entend d'ici, quand le vent est bon.",
          "Les pêcheurs de nuit auraient dû descendre chercher du sel, depuis le temps. Ils ne sont pas venus, à cause de mon bâton. Alors je leur en ai gravé un nouveau.",
          "Tu veux bien le porter à Joro ? Dis-lui que celui-là aussi, c'est moi qui l'ai gravé.",
        ],
        accepted: "Ne le fais pas tomber dans la rivière. J'y ai passé toute la matinée.",
        summary:
          "Les chasseurs ne tournent plus autour de Driftwall, et Tilo a gravé un nouveau bâton-message pour les pêcheurs de nuit. Porte-le à Joro, à Torchreed, dans Ashmere Woods.",
        reminder: "Joro, là-haut au lac. Ne le fais pas tomber dans la rivière.",
        complete: [
          "Encore un bâton de Driftwall ? Montre. Un mur. Un chasseur... et un petit chasseur à côté. Et une main, ouverte cette fois.",
          "Venez. C'est ce que veut dire une main ouverte. Descendez, l'échange reprend.",
          "Des chasseurs qui tournent tout l'été autour d'un mur pour une petite voix, et tout un camp qui allume des feux contre eux. Et nous, qui allumions des torches tout l'été pour faire revenir les ailes-à-yeux. Tout le monde appelle quelqu'un. On charge le radeau demain.",
        ],
      },
    },
  },
  {
    id: "the-moon-on-the-water",
    giverId: "lusa",
    turnInId: "tilo",
    requires: ["the-mother-on-the-nest", "toward-the-brightest-light"],
    level: 39,
    objectives: [{ kind: "catch", speciesId: "plesiochelys", mapId: "emberstrand", count: 1 }],
    reward: { xp: 3000, money: 600, items: { "horsetail-poultice": 2 } },
    text: {
      en: {
        title: "The Moon on the Water",
        offer: [
          "No hunters at the wall, so the seaward fires stay dark tonight. Tomorrow we'll know whether my grandmother was right.",
          "Tilo has walked the beach every night since. Up and down, listening toward the nest. He gave back the one thing he wanted to keep, and he's trying to be proud of it.",
          "Find him a shell-mother. A grown one, come ashore to lay. I want him to sit with something that leaves its young behind and is still a good mother.",
        ],
        accepted: "They come up out of the shallows at dusk. Walk softly, they spook.",
        summary:
          "With the hunters gone, Driftwall lets its seaward fires go dark, and Lusa wants Tilo to meet a turtle mother. Tame a Plesiochelys in Emberstrand and bring it to Tilo at Driftwall.",
        reminder: "A shell-mother, for Tilo. Walk softly.",
        complete: [
          "A shell-mother? She's heavy. ...She buries her eggs above the tideline, and goes back into the sea, and never sees them. Not once.",
          "And they still find the water. On their own, in the dark, by the moon. This morning every track on Moonwash Beach went down to the sea. Every one.",
          "So the hunters stay, and the turtles go, and they're both mothers. ...I think Nib's going to be all right. I think I am too.",
        ],
      },
      fr: {
        title: "La lune sur l'eau",
        offer: [
          "Plus de chasseurs autour du mur : ce soir, les feux côté mer restent éteints. Demain, on saura si ma grand-mère avait raison.",
          "Tilo arpente la plage toutes les nuits depuis. De long en large, l'oreille tournée vers le nid. Il a rendu la seule chose qu'il voulait garder, et il essaie d'en être fier.",
          "Trouve-lui une mère-à-carapace. Une adulte, venue à terre pour pondre. Je veux qu'il passe un moment avec une bête qui laisse ses petits derrière elle et qui est quand même une bonne mère.",
        ],
        accepted:
          "Elles sortent des hauts-fonds au crépuscule. Marche doucement, elles s'effraient vite.",
        summary:
          "Les chasseurs partis, Driftwall laisse ses feux côté mer s'éteindre, et Lusa voudrait que Tilo rencontre une mère tortue. Apprivoise un Plesiochelys à Emberstrand et amène-le à Tilo, à Driftwall.",
        reminder: "Une mère-à-carapace, pour Tilo. Marche doucement.",
        complete: [
          "Une mère-à-carapace ? Elle est lourde. ... Elle enterre ses œufs au-dessus de la laisse de mer, elle retourne dans l'eau, et elle ne les voit jamais. Pas une fois.",
          "Et eux trouvent quand même la mer. Tout seuls, dans le noir, grâce à la lune. Ce matin, toutes les traces de Moonwash Beach descendaient vers la mer. Toutes.",
          "Alors les chasseurs restent, et les tortues s'en vont, et ce sont des mères toutes les deux. ... Je crois que Nib va bien s'en sortir. Et moi aussi.",
        ],
      },
    },
  },
  {
    id: "seventeen-bones",
    giverId: "tilo",
    turnInId: "tilo",
    requires: ["the-same-call"],
    level: 39,
    objectives: [
      {
        kind: "catch",
        speciesId: "miragaia",
        mapId: "emberstrand",
        count: 1,
      },
    ],
    reward: {
      xp: 2800,
      money: 600,
      items: {
        "clear-amber": 2,
      },
    },
    text: {
      en: {
        title: "Seventeen Bones",
        offer: [
          "There's a call on this beach I've got wrong for years. A long, low one from the river mouth, the kind a long-neck makes. So I always said: long-neck.",
          "Then this morning I saw what was making it. Plates on its back, spikes on its tail, like the plated ones. And a neck as long as a long-neck's.",
          "I don't trust my ears any more. Tame me one and bring it to Driftwall. I want to count its neck.",
        ],
        accepted: "Up by the river mouth, in the morning. Listen for the long-neck that isn't one.",
        summary:
          "The long, low call Tilo always took for a long-neck's comes from a plated creature with a very long neck. Tame a Miragaia in Emberstrand and bring it to Tilo at Driftwall.",
        reminder: "The plated one with the long neck, from the river mouth.",
        complete: [
          "Hold its head. I'll go down the neck, bone by bone. ...Fifteen. Sixteen. Seventeen.",
          "Seventeen bones in its neck. Mother says even the big whip-tails inland have fewer than that. It's a plated one that grew a long-neck's neck, and it got the call with it.",
          "So I wasn't wrong about the call. I was wrong about the rest of it.",
        ],
      },
      fr: {
        title: "Dix-sept os",
        offer: [
          "Il y a un cri sur cette plage que je reconnais de travers depuis des années. Un long cri grave, venu de l'embouchure, comme celui d'un long-cou. Alors j'ai toujours dit : long-cou.",
          "Et ce matin, j'ai vu qui le poussait. Des plaques sur le dos, des pointes sur la queue, comme les bêtes à plaques. Et un cou aussi long que celui d'un long-cou.",
          "Je ne me fie plus à mes oreilles. Apprivoise-m'en une et amène-la à Driftwall. Je veux compter son cou.",
        ],
        accepted: "Du côté de l'embouchure, le matin. Écoute le long-cou qui n'en est pas un.",
        summary:
          "Le long cri grave que Tilo prenait pour celui d'un long-cou vient d'une bête à plaques au cou très long. Apprivoise un Miragaia à Emberstrand et amène-le à Tilo, à Driftwall.",
        reminder: "La bête à plaques au long cou, de l'embouchure.",
        complete: [
          "Tiens-lui la tête. Je descends le long du cou, os par os. ...Quinze. Seize. Dix-sept.",
          "Dix-sept os dans le cou. Maman dit que même les grands fouets-queues de l'intérieur en ont moins. C'est une bête à plaques à qui il a poussé un cou de long-cou, et le cri est venu avec.",
          "Alors je ne me trompais pas sur le cri. Je me trompais sur tout le reste.",
        ],
      },
    },
  },
];

import type { QuestContent } from "./questContent";

/**
 * Small stories beside the main road, each about the people of one camp: Tavo's brother, the
 * flute he never finished and the flies that keep him awake, a sea creature the storm left on
 * Ketu's beach and a mother his net brought up in stone, the old hunter Sefa feeds in secret, the beast he never caught and the gliders he
 * watches once it is beaten, the creature
 * Ilka painted twice, the herd-keepers' apprentice who finds out where long-neck calves come
 * from, a stone holding a creature's last walk, which Maren sends to Ysa to be read, a fish in
 * Ossa's fen that lifts its head to look about, and ink kept in a stone, which Ilka paints with.
 * At Drumstone, Pell counts the long-necks' fallen teeth, and Hadu finally sees the grazers he has
 * only ever heard change from four feet to two.
 */
export const SIDE_QUESTS: readonly QuestContent[] = [
  {
    id: "the-unfinished-flute",
    giverId: "tavo",
    turnInId: "ren",
    requires: ["word-for-the-warden"],
    level: 6,
    objectives: [],
    reward: { xp: 160, money: 100, items: {} },
    text: {
      en: {
        title: "The Unfinished Flute",
        offer: [
          "You've been to the fen, haven't you? Then maybe you can do something for me.",
          "That flute by the campfire. My brother Ren started carving it two summers ago, then went off to see the fen and never came back. Nobody's touched it since.",
          "A trader says there's a scout at Mossbank called Ren, who sleeps more than he scouts. That sounds like my brother. Find him, and tell him the flute is still waiting.",
        ],
        accepted: "If he's asleep, shake him. Hard. He sleeps like a stone.",
        summary:
          "Tavo's brother Ren left Fernhollow two summers ago with a flute half carved. Find the scout called Ren at Mossbank, in Mirefen.",
        reminder: "Look for Ren at Mossbank. Follow the snoring.",
        complete: [
          "Mm? I'm awake. I'm awake! ...Who sent you?",
          "Tavo. Of course. Two summers, and he still guards that flute like the camp gate.",
          "I meant to go back. Then a scorpion stung me in the reeds and I lay sick for a whole moon. Ossa nursed me, and I've scouted for her ever since.",
          "As for the sleeping... The biting flies keep me up all night, so I sleep in the day. It makes sense if you don't think about it.",
        ],
      },
      fr: {
        title: "La flûte inachevée",
        offer: [
          "Tu as vu le marais, non ? Alors tu peux peut-être faire quelque chose pour moi.",
          "La flûte près du feu de camp. Mon frère Ren a commencé à la sculpter il y a deux étés, puis il est parti voir le marais et il n'est jamais revenu. Personne n'y a touché depuis.",
          "Un marchand dit qu'il y a un éclaireur à Mossbank, un certain Ren, qui dort plus qu'il n'éclaire. Ça ressemble à mon frère. Trouve-le, et dis-lui que la flûte l'attend toujours.",
        ],
        accepted: "S'il dort, secoue-le. Fort. Il dort comme une pierre.",
        summary:
          "Ren, le frère de Tavo, a quitté Fernhollow il y a deux étés en laissant une flûte à moitié sculptée. Trouve l'éclaireur nommé Ren à Mossbank, dans le Mirefen.",
        reminder: "Cherche Ren à Mossbank. Suis les ronflements.",
        complete: [
          "Hein ? Je suis réveillé. Je suis réveillé ! ... Qui t'envoie ?",
          "Tavo. Évidemment. Deux étés, et il garde encore cette flûte comme l'entrée du camp.",
          "Je voulais rentrer. Puis un scorpion m'a piqué dans les roseaux et je suis resté malade toute une lune. Ossa m'a soigné, et depuis, je suis son éclaireur.",
          "Quant au sommeil... Les mouches qui piquent me tiennent éveillé toute la nuit, alors je dors le jour. C'est logique, si on n'y réfléchit pas.",
        ],
      },
    },
  },
  {
    id: "bites-in-the-reeds",
    giverId: "ren",
    turnInId: "ren",
    requires: ["the-unfinished-flute"],
    level: 7,
    objectives: [{ kind: "defeat", speciesId: "castorocauda", mapId: "mirefen", count: 3 }],
    reward: { xp: 260, money: 0, items: { "fern-salve": 2 } },
    text: {
      en: {
        title: "Bites in the Reeds",
        offer: [
          "Truth is, I'd have gone home long ago, but I can't make myself walk past the reed beds. Not since the bite.",
          "The Castorocauda dig their dens all along the trail banks, and they think the trail is theirs. Teeth like fish-hooks. Every time I try, my legs just stop.",
          "If you drove a few of them off, three or so, I think I could walk it. And I'd finish that flute while I wait.",
        ],
        accepted:
          "Their dens are under the bank, right where you put your feet. Look before you step. I didn't.",
        summary:
          "Since one bit him, Ren can't face the Castorocauda that dig their dens along the fen's trails. Beat three of them in Mirefen, then return to Ren at Mossbank.",
        reminder: "Three diggers, on the banks. I'll be here. Awake. Probably.",
        complete: [
          "Three? You're braver than I am. Thank you.",
          "I couldn't sleep anyway while you were out there, so I finished it. Listen.",
          "...Well. It sounds like a goose with a cold. But it's finished.",
        ],
      },
      fr: {
        title: "Morsures dans les roseaux",
        offer: [
          "À vrai dire, je serais rentré depuis longtemps, mais je n'arrive pas à passer près des roselières. Plus depuis la morsure.",
          "Les Castorocauda creusent leurs terriers tout le long des berges du sentier, et ils croient que le sentier est à eux. Des dents comme des hameçons. Chaque fois que j'essaie, mes jambes s'arrêtent toutes seules.",
          "Si tu en chassais quelques-uns, trois environ, je crois que je pourrais y aller. Et je finirais la flûte en attendant.",
        ],
        accepted:
          "Leurs terriers sont sous la berge, juste là où tu poses les pieds. Regarde où tu mets les pieds. Moi, je ne l'ai pas fait.",
        summary:
          "Depuis que l'un d'eux l'a mordu, Ren n'ose plus affronter les Castorocauda qui creusent leurs terriers le long des sentiers du marais. Bats-en trois dans le Mirefen, puis retourne voir Ren à Mossbank.",
        reminder: "Trois creuseurs, sur les berges. Je serai là. Réveillé. Sans doute.",
        complete: [
          "Trois ? Tu as plus de courage que moi. Merci.",
          "De toute façon, je ne pouvais pas dormir pendant que tu étais là-bas, alors je l'ai finie. Écoute.",
          "... Bon. On dirait une oie enrhumée. Mais elle est finie.",
        ],
      },
    },
  },
  {
    id: "a-finished-song",
    giverId: "ren",
    turnInId: "tavo",
    requires: ["bites-in-the-reeds"],
    level: 7,
    objectives: [],
    reward: { xp: 200, money: 150, items: { "cycad-nut": 2 } },
    text: {
      en: {
        title: "A Finished Song",
        offer: [
          "Will you take the flute to Tavo for me? I'll follow as soon as Ossa can spare me. I promise, this time.",
          "Tell him I'm sorry I never sent word. And tell him the high note is supposed to sound like that.",
        ],
        accepted: "South through the fen to the jungle. Mind the reeds.",
        summary:
          "Ren has finished the bone flute at last. Carry it to Tavo at Fernhollow's gate, in Verdant Hollow.",
        reminder: "Tavo is at Fernhollow's gate. Give him the flute, and my words.",
        complete: [
          "He finished it? Two summers late, but he finished it.",
          "A bitten ankle, a job with the warden... and not one word sent home. That's my brother.",
          "...Ha! It sounds like a goose with a cold. It sounds exactly like him.",
          "Thank you. Tonight, when the camp is quiet, I'll play it. Maybe he'll hear it from the fen.",
        ],
      },
      fr: {
        title: "Une chanson terminée",
        offer: [
          "Tu veux bien apporter la flûte à Tavo ? Je le rejoindrai dès qu'Ossa pourra se passer de moi. Promis, cette fois.",
          "Dis-lui que je regrette de ne jamais avoir donné de nouvelles. Et dis-lui que la note aiguë est censée sonner comme ça.",
        ],
        accepted: "Au sud à travers le marais, jusqu'à la jungle. Attention aux roseaux.",
        summary:
          "Ren a enfin terminé la flûte en os. Apporte-la à Tavo, à l'entrée de Fernhollow, à Verdant Hollow.",
        reminder: "Tavo est à l'entrée de Fernhollow. Donne-lui la flûte, et mon message.",
        complete: [
          "Il l'a finie ? Avec deux étés de retard, mais il l'a finie.",
          "Une cheville mordue, un travail pour la gardienne... et pas un mot envoyé à la maison. C'est bien mon frère.",
          "... Ha ! On dirait une oie enrhumée. On dirait exactement lui.",
          "Merci. Ce soir, quand le camp sera calme, j'en jouerai. Il l'entendra peut-être depuis le marais.",
        ],
      },
    },
  },
  {
    id: "wings-against-the-flies",
    giverId: "ren",
    turnInId: "ren",
    requires: ["a-finished-song"],
    level: 8,
    objectives: [{ kind: "catch", speciesId: "dimorphodon", mapId: "mirefen", count: 1 }],
    reward: { xp: 320, money: 150, items: {} },
    text: {
      en: {
        title: "Wings Against the Flies",
        offer: [
          "You again! Did Tavo laugh at the flute? Don't answer that. I have a favour to ask, and it's a selfish one.",
          "The biting flies. Every night there's a cloud of them around my hut. Reed smoke doesn't stop them, nets don't stop them, and I haven't slept a whole night in two summers.",
          "Dimorphodon snap flies out of the air by the hundred, but the wild ones stay out over the open water. Tame one and let it hunt around Mossbank for a night. A tamed creature always comes back to you by morning.",
        ],
        accepted:
          "They hunt low over the reeds at dusk. Big heads, bigger teeth. You can't miss them.",
        summary:
          "The biting flies keep Ren awake every night. Tame a Dimorphodon in Mirefen so it can hunt around Mossbank for a night, then return to Ren.",
        reminder: "A Dimorphodon, tamed. They hunt low over the reeds.",
        complete: [
          "Last night it circled my hut until dawn, snapping flies out of the air. I heard every snap. Then I heard nothing at all, because I was asleep.",
          "And look up. Its wild cousins followed it in. They've been hunting over the camp since sunrise.",
          "A whole night's sleep. I feel like a new man. A new man who is going to take a nap.",
        ],
      },
      fr: {
        title: "Des ailes contre les mouches",
        offer: [
          "Encore toi ! Tavo a ri de la flûte ? Ne réponds pas. J'ai un service à te demander, et il est égoïste.",
          "Les mouches qui piquent. Toutes les nuits, il y en a un nuage autour de ma hutte. La fumée des roseaux ne les arrête pas, les filets non plus, et je n'ai pas dormi une nuit entière depuis deux étés.",
          "Les Dimorphodon happent les mouches au vol par centaines, mais les sauvages restent au-dessus de l'eau libre. Apprivoises-en un et laisse-le chasser une nuit autour de Mossbank. Une créature apprivoisée revient toujours vers toi au matin.",
        ],
        accepted:
          "Ils chassent au ras des roseaux au crépuscule. Une grosse tête, des dents encore plus grosses. Impossible de les manquer.",
        summary:
          "Les mouches qui piquent empêchent Ren de dormir toutes les nuits. Apprivoise un Dimorphodon dans le Mirefen pour qu'il chasse une nuit autour de Mossbank, puis retourne voir Ren.",
        reminder: "Un Dimorphodon, apprivoisé. Ils chassent au ras des roseaux.",
        complete: [
          "Cette nuit, il a tourné autour de ma hutte jusqu'à l'aube en happant les mouches au vol. J'ai entendu chaque claquement de mâchoires. Puis plus rien du tout, parce que je dormais.",
          "Et regarde là-haut. Ses cousins sauvages l'ont suivi. Ils chassent au-dessus du camp depuis le lever du soleil.",
          "Une nuit entière de sommeil. Je me sens un autre homme. Un autre homme qui va faire une sieste.",
        ],
      },
    },
  },
  {
    id: "washed-ashore",
    giverId: "ketu",
    turnInId: "ketu",
    requires: ["eye-of-the-deep"],
    level: 12,
    objectives: [{ kind: "setBattle", setBattleId: "stranded-plesiosaurus", count: 1 }],
    reward: { xp: 520, money: 200, items: {} },
    text: {
      en: {
        title: "Washed Ashore",
        offer: [
          "Did you hear the storm last night? The waves came right up to my door.",
          "And they left something behind, on the beach south of my hut. A long neck, four big flippers, a body like a canoe. I've never seen one so close to shore.",
          "It keeps trying to crawl back to the sea, but it's too heavy for the sand, and it snaps at anyone who comes near. Help it, will you? Before the sun dries it out.",
        ],
        accepted:
          "Calm it down first. A frightened creature that size will take your arm off, even if it means no harm.",
        summary:
          "The storm left a Plesiosaurus stranded on the beach south of Ketu's hut. Face it, beat it or tame it so it can be helped, then return to Ketu.",
        reminder: "It's on the sand south of my hut. Hurry, the sun is getting high.",
        complete: [
          "Once it was too tired to snap, we rolled it down to the water on palm trunks. It took us all morning.",
          "When the first wave reached it, it just... floated. Then it was gone, out past the reef, quick as a fish.",
          "The sea sends us stranger things every season. First the Ichthyosaurus, now this. I wonder what will come after them.",
        ],
        completeIfTamed: [
          "It's in the shallows behind you, waiting like a dog on a rope. I've seen many things come out of the sea, but never that.",
          "Let it swim in deep water when you can. It'll be happier there, and so will my nets.",
          "The sea sends us stranger things every season. First the Ichthyosaurus, now this. I wonder what will come after them.",
        ],
      },
      fr: {
        title: "Rejeté par la mer",
        offer: [
          "Tu as entendu la tempête cette nuit ? Les vagues sont montées jusqu'à ma porte.",
          "Et elles ont laissé quelque chose derrière elles, sur la plage au sud de ma hutte. Un long cou, quatre grandes nageoires, un corps comme une pirogue. Je n'en ai jamais vu un si près du rivage.",
          "Il essaie de ramper jusqu'à la mer, mais il est trop lourd pour le sable, et il mord tous ceux qui s'approchent. Tu veux bien l'aider ? Avant que le soleil ne le dessèche.",
        ],
        accepted:
          "Calme-le d'abord. Une créature de cette taille qui a peur peut t'arracher le bras, même sans le vouloir.",
        summary:
          "La tempête a laissé un Plesiosaurus échoué sur la plage au sud de la hutte de Ketu. Affronte-le, bats-le ou apprivoise-le pour qu'on puisse l'aider, puis retourne voir Ketu.",
        reminder: "Il est sur le sable, au sud de ma hutte. Fais vite, le soleil monte.",
        complete: [
          "Une fois qu'il a été trop fatigué pour mordre, on l'a roulé jusqu'à l'eau sur des troncs de palmier. Ça nous a pris toute la matinée.",
          "Quand la première vague l'a atteint, il s'est simplement... mis à flotter. Puis il est parti, au-delà du récif, vif comme un poisson.",
          "La mer nous envoie des choses plus étranges à chaque saison. D'abord les Ichthyosaurus, maintenant ça. Je me demande ce qui viendra après.",
        ],
        completeIfTamed: [
          "Il est dans les hauts-fonds derrière toi, à t'attendre comme un chien au bout d'une corde. J'ai vu beaucoup de choses sortir de la mer, mais jamais ça.",
          "Laisse-le nager en eau profonde quand tu peux. Il y sera plus heureux, et mes filets aussi.",
          "La mer nous envoie des choses plus étranges à chaque saison. D'abord les Ichthyosaurus, maintenant ça. Je me demande ce qui viendra après.",
        ],
      },
    },
  },
  {
    id: "born-at-sea",
    giverId: "ketu",
    turnInId: "ketu",
    requires: ["washed-ashore"],
    level: 13,
    objectives: [{ kind: "show", speciesId: "ichthyosaurus", count: 1 }],
    reward: { xp: 560, money: 250, items: { "amber-lure": 2 } },
    text: {
      en: {
        title: "Born at Sea",
        offer: [
          "My net came up heavy this morning. Not fish: a slab of stone off the reef, split down the middle.",
          "Inside it lies an Ichthyosaurus, a big one, turned to stone. And inside its belly lies a little one. Whole. Every bone in its place.",
          "So they eat their own young? Is that why they come so close to shore, to hunt their calves in the shallows? I won't believe it until I've seen a living one up close. Bring one to me in your team.",
        ],
        accepted: "Tame one where the water turns pale by the reef, and bring it to my hut.",
        summary:
          "Ketu's net brought up a stone holding an Ichthyosaurus with a little one whole inside its belly, and he fears they eat their young. Tame an Ichthyosaurus on the Saltreef Coast and bring it to Ketu in your team.",
        reminder: "A living one, in your team. I want to look at it properly.",
        complete: [
          "Let me look. See how round its belly is? And how it rolls up to breathe? It breathes air, like us. It's no fish at all.",
          "A swimmer that breathes air can't lay eggs in the sea: they would drown. And it can't crawl up a beach to lay them either, not on those flippers.",
          "So the little one in my stone was never eaten. It was waiting to be born. They give birth out in the water, tail first so the calf doesn't drown, and the mothers come into the warm shallows to do it.",
          "Forty seasons I've cursed them for swimming into my nets. This year I'll set them further out.",
        ],
      },
      fr: {
        title: "Né en mer",
        offer: [
          "Mon filet est remonté lourd ce matin. Pas de poisson : une dalle de pierre arrachée au récif, fendue par le milieu.",
          "Dedans est couché un Ichthyosaurus, un grand, changé en pierre. Et dans son ventre est couché un petit. Entier. Chaque os à sa place.",
          "Alors ils mangent leurs petits ? C'est pour ça qu'ils viennent si près du rivage, pour chasser leurs jeunes dans les hauts-fonds ? Je ne le croirai pas avant d'en avoir vu un vivant de près. Amène-m'en un dans ton équipe.",
        ],
        accepted: "Apprivoise-en un là où l'eau pâlit près du récif, et amène-le à ma hutte.",
        summary:
          "Le filet de Ketu a remonté une pierre où un Ichthyosaurus garde un petit entier dans son ventre, et il craint qu'ils mangent leurs jeunes. Apprivoise un Ichthyosaurus sur la Saltreef Coast et amène-le à Ketu dans ton équipe.",
        reminder: "Un vivant, dans ton équipe. Je veux le regarder comme il faut.",
        complete: [
          "Fais voir. Tu vois comme son ventre est rond ? Et comme il roule sur le côté pour respirer ? Il respire l'air, comme nous. Ce n'est pas un poisson du tout.",
          "Une bête qui respire l'air ne peut pas pondre dans la mer : ses œufs se noieraient. Et elle ne peut pas ramper sur une plage pour pondre, pas avec ces nageoires.",
          "Alors le petit de ma pierre n'a jamais été mangé. Il attendait de naître. Elles mettent bas en pleine eau, la queue d'abord pour que le petit ne se noie pas, et les mères viennent le faire dans les hauts-fonds tièdes.",
          "Quarante saisons que je les maudis parce qu'elles nagent dans mes filets. Cette année, je les poserai plus loin.",
        ],
      },
    },
  },
  {
    id: "her-own-share",
    giverId: "sefa",
    turnInId: "kell",
    requires: ["share-of-the-fire"],
    level: 13,
    objectives: [],
    reward: { xp: 450, money: 150, items: {} },
    text: {
      en: {
        title: "Her Own Share",
        offer: [
          "You're staring at my meat. Everyone stares at my meat. It's spoken for.",
          "...Fine. If you must know, it's for my grandfather. Old Kell was the best hunter Redcrag ever had. Now his legs won't carry him to the fire, and he's too proud to be fed in front of everyone.",
          "So he sits on his ledge above the south trail and says he isn't hungry. Take him this share today. He might eat it if it comes from a stranger. He won't if it comes from me.",
        ],
        accepted:
          "His ledge is just off the south trail, against the mesa. Don't tell him I sent it.",
        summary:
          "Sefa saves her share of the fire for her grandfather, Old Kell, who is too proud to eat at the fire. Take it to Kell's ledge, off the south trail in the Redcrag Badlands.",
        reminder:
          "Kell's ledge is off the south trail, against the mesa. Don't tell him I sent you.",
        complete: [
          "Hm. Meat, carried up by a stranger, cooked exactly the way my granddaughter cooks it. What a mystery.",
          "Sit. I'm not hungry, of course. But it would be rude to waste it.",
          "...She's a good girl. Too good. She should be eating her own share, not climbing up here with mine every night.",
        ],
      },
      fr: {
        title: "Sa propre part",
        offer: [
          "Tu regardes ma viande. Tout le monde regarde ma viande. Elle est déjà prise.",
          "... Bon. Puisque tu veux savoir, elle est pour mon grand-père. Le vieux Kell était le meilleur chasseur que Redcrag ait jamais eu. Maintenant, ses jambes ne le portent plus jusqu'au feu, et il est trop fier pour qu'on le nourrisse devant tout le monde.",
          "Alors il reste sur son rebord au-dessus du sentier sud et dit qu'il n'a pas faim. Porte-lui cette part aujourd'hui. Il la mangera peut-être si elle vient d'un inconnu. Pas si elle vient de moi.",
        ],
        accepted:
          "Son rebord est juste à côté du sentier sud, contre la mesa. Ne lui dis pas que c'est moi qui t'envoie.",
        summary:
          "Sefa garde sa part du feu pour son grand-père, le vieux Kell, trop fier pour manger au feu. Apporte-la sur le rebord de Kell, près du sentier sud des Redcrag Badlands.",
        reminder:
          "Le rebord de Kell est près du sentier sud, contre la mesa. Ne lui dis pas que c'est moi qui t'envoie.",
        complete: [
          "Hm. De la viande, montée par un inconnu, cuite exactement comme la cuit ma petite-fille. Quel mystère.",
          "Assieds-toi. Je n'ai pas faim, bien sûr. Mais ce serait impoli de la gâcher.",
          "... C'est une bonne petite. Trop bonne. Elle devrait manger sa propre part, au lieu de monter ici avec la mienne tous les soirs.",
        ],
      },
    },
  },
  {
    id: "the-last-trophy",
    giverId: "kell",
    turnInId: "kell",
    requires: ["her-own-share"],
    level: 16,
    objectives: [{ kind: "setBattle", setBattleId: "old-scar", count: 1 }],
    reward: { xp: 900, money: 300, items: { "amber-lure": 3 } },
    text: {
      en: {
        title: "The Last Trophy",
        offer: [
          "See that gully to the west, at the end of its own little trail? Something sleeps there that I've hunted for thirty summers.",
          "A Torvosaurus. My spear opened its face from jaw to shoulder the year Sefa was born, and it took the strength from my leg in return. The hunters call it Old Scar.",
          "I can't hunt it any more. But I'd like to see it beaten once before I go. Not killed. Beaten. So it knows the old man on the ledge was a match for it. Will you hunt it for me? I'll watch from here.",
        ],
        accepted:
          "Scar Gully is west of the main trail. Don't let it get behind you. That's how it got me.",
        summary:
          "Old Kell wants to see Old Scar, the Torvosaurus he has hunted for thirty summers, beaten at last. Face it in Scar Gully, in the west of the Redcrag Badlands, then return to Kell.",
        reminder: "Old Scar sleeps in the gully to the west. I'll be watching.",
        complete: [
          "I saw it all from up here. It went down. Old Scar went down!",
          "Then it got up and limped off into the rocks, looking back at me the whole way. Good. That's how it should be.",
          "Thirty summers. I thought I needed a trophy. Turns out I only needed to see it.",
          "Tell Sefa to eat her own share tonight. I'll come down to the fire myself. Slowly.",
        ],
        completeIfTamed: [
          "I saw it all from up here, and I still don't believe it. Old Scar, walking at your heel like a camp dog!",
          "Thirty summers I hunted that beast, and you made it a friend in one afternoon. I don't know whether to laugh or throw my spear at you.",
          "...I'll laugh. It's a better trophy than a skull. Every time Sefa sees it, she'll tell the story, and she'll tell it right.",
          "Tell her to eat her own share tonight. I'll come down to the fire myself. Slowly.",
        ],
      },
      fr: {
        title: "Le dernier trophée",
        offer: [
          "Tu vois ce ravin à l'ouest, au bout de son petit sentier ? Il y dort une bête que je chasse depuis trente étés.",
          "Un Torvosaurus. Ma lance lui a ouvert la face de la mâchoire à l'épaule l'année de la naissance de Sefa, et en échange, il a pris la force de ma jambe. Les chasseurs l'appellent Vieille-Balafre.",
          "Je ne peux plus la chasser. Mais j'aimerais la voir battue une fois avant de partir. Pas tuée. Battue. Qu'elle sache que le vieux du rebord était de taille. Tu veux bien la chasser pour moi ? Je regarderai d'ici.",
        ],
        accepted:
          "Le Scar Gully est à l'ouest du sentier principal. Ne la laisse pas passer derrière toi. C'est comme ça qu'elle m'a eu.",
        summary:
          "Le vieux Kell veut voir enfin battue Vieille-Balafre, le Torvosaurus qu'il chasse depuis trente étés. Affronte-la dans le Scar Gully, à l'ouest des Redcrag Badlands, puis retourne voir Kell.",
        reminder: "Vieille-Balafre dort dans le ravin à l'ouest. Je regarderai.",
        complete: [
          "J'ai tout vu d'ici. Elle est tombée. Vieille-Balafre est tombée !",
          "Puis elle s'est relevée et elle est partie en boitant dans les rochers, en me regardant tout du long. Bien. C'est comme ça que ça devait finir.",
          "Trente étés. Je croyais avoir besoin d'un trophée. En fait, j'avais seulement besoin de la voir.",
          "Dis à Sefa de manger sa propre part ce soir. Je descendrai au feu moi-même. Lentement.",
        ],
        completeIfTamed: [
          "J'ai tout vu d'ici, et je n'y crois toujours pas. Vieille-Balafre, sur tes talons comme un chien de camp !",
          "Trente étés que je chasse cette bête, et tu en as fait une amie en un après-midi. Je ne sais pas si je dois rire ou te lancer ma lance.",
          "... Je vais rire. C'est un meilleur trophée qu'un crâne. Chaque fois que Sefa la verra, elle racontera l'histoire, et elle la racontera bien.",
          "Dis-lui de manger sa propre part ce soir. Je descendrai au feu moi-même. Lentement.",
        ],
      },
    },
  },
  {
    id: "three-kinds-of-teeth",
    giverId: "kell",
    turnInId: "kell",
    requires: ["the-last-trophy"],
    level: 16,
    objectives: [
      { kind: "catch", speciesId: "heterodontosaurus", mapId: "redcrag-badlands", count: 1 },
    ],
    reward: { xp: 900, money: 300, items: { "cycad-nut": 3 } },
    text: {
      en: {
        title: "Three Kinds of Teeth",
        offer: [
          "Since you beat Old Scar, I've nothing left to hunt. So I sit on my ledge and watch. You see things sitting still that you never see with a spear in your hand.",
          "Every morning, the little runners come out among the rocks below me and dig. Roots, beetles, whatever they turn up. And when a hunter comes too close, they bare a pair of tusks at it like a hunter's own. So which are they, hunter or grazer?",
          "Thirty summers I never asked. My knees won't take me down to the rocks any more. Tame one and bring it to my ledge.",
        ],
        accepted: "They dig among the rocks in the morning. Look for the ones that hiss back.",
        summary:
          "Old Kell watches small runners dig up roots among the rocks and bare tusks at any hunter. Tame a Heterodontosaurus in the Redcrag Badlands and bring it to Kell's ledge.",
        reminder: "A little runner with tusks. Bring it to my ledge.",
        complete: [
          "Let me see its mouth. Hold it still... There. Little nipping teeth at the front, like a rabbit's.",
          "Then the tusks, one on each side, long enough to make Old Scar think twice. And at the back, flat teeth with edges, for chewing. A hunter's mouth has only the one kind.",
          "Three kinds of teeth in one jaw: one to nip, one to warn, one to chew. It's a grazer that learned to bluff. Thirty summers, and I took it for a hunter every time. Sefa will laugh at me. Let her.",
        ],
      },
      fr: {
        title: "Trois sortes de dents",
        offer: [
          "Depuis que tu as battu Vieille-Balafre, je n'ai plus rien à chasser. Alors je m'assieds sur mon rebord et je regarde. On voit des choses, assis sans bouger, qu'on ne voit jamais une lance à la main.",
          "Chaque matin, les petits coureurs sortent entre les rochers sous mon rebord et creusent. Des racines, des scarabées, tout ce qu'ils déterrent. Et quand un chasseur s'approche trop, ils lui montrent une paire de crocs, comme ceux d'un chasseur. Alors, qu'est-ce qu'ils sont : chasseurs ou brouteurs ?",
          "Trente étés que je ne me suis pas posé la question. Mes genoux ne me portent plus jusqu'aux rochers. Apprivoise-en un et amène-le sur mon rebord.",
        ],
        accepted: "Ils creusent entre les rochers, le matin. Cherche ceux qui sifflent en retour.",
        summary:
          "Le vieux Kell voit de petits coureurs déterrer des racines entre les rochers et montrer les crocs à tout chasseur. Apprivoise un Heterodontosaurus dans les Redcrag Badlands et amène-le sur le rebord de Kell.",
        reminder: "Un petit coureur avec des crocs. Amène-le sur mon rebord.",
        complete: [
          "Fais voir sa gueule. Tiens-le... Là. De petites dents pour pincer, devant, comme celles d'un lapin.",
          "Puis les crocs, un de chaque côté, assez longs pour faire réfléchir Vieille-Balafre. Et au fond, des dents plates à arêtes, pour mâcher. La gueule d'un chasseur n'en a qu'une sorte.",
          "Trois sortes de dents dans une seule mâchoire : une pour pincer, une pour menacer, une pour mâcher. C'est un brouteur qui a appris à bluffer. Trente étés, et je l'ai pris pour un chasseur à chaque fois. Sefa va se moquer de moi. Qu'elle se moque.",
        ],
      },
    },
  },
  {
    id: "lost-teeth",
    giverId: "ilka",
    turnInId: "ilka",
    requires: ["signal-fire"],
    level: 21,
    objectives: [{ kind: "defeat", speciesId: "limusaurus", mapId: "greypine-heights", count: 3 }],
    reward: { xp: 1100, money: 0, items: { "cone-flower-nectar": 2 } },
    text: {
      en: {
        title: "Lost Teeth",
        offer: [
          "Something is wrong with my paintings, and it's driving me mad.",
          "See these two? A small runner with a mouth full of teeth, and a bigger one with a bare beak. Same colours, same legs, same neck. I painted them as two different creatures.",
          "But they run together, they feed together... Go and face some Limusaurus in the pines, three or so. Look in their mouths and tell me what you see.",
        ],
        accepted:
          "They like the bracken and the wet ground. Mind your fingers: the young ones bite.",
        summary:
          "Ilka can't tell whether her two paintings of Limusaurus show one creature or two. Beat three Limusaurus in Greypine Heights and look closely, then report back to her.",
        reminder: "Three Limusaurus. Look in their mouths, young and old.",
        complete: [
          "The young ones had teeth and the grown ones didn't? Not a single one?",
          "So they lose their teeth as they grow, and go from snapping at beetles to grazing like a long-neck... One creature, not two!",
          "Do you know how many paintings I'll have to redo? ...Never mind. Thank you. A painting that lies is worse than no painting at all.",
        ],
      },
      fr: {
        title: "Dents perdues",
        offer: [
          "Quelque chose cloche dans mes peintures, et ça me rend folle.",
          "Tu vois ces deux-là ? Un petit coureur avec une bouche pleine de dents, et un plus grand avec un bec nu. Mêmes couleurs, mêmes pattes, même cou. Je les ai peints comme deux créatures différentes.",
          "Mais ils courent ensemble, ils mangent ensemble... Va affronter quelques Limusaurus dans les pins, trois environ. Regarde dans leur bouche et dis-moi ce que tu vois.",
        ],
        accepted:
          "Ils aiment les fougères aigles et les terrains humides. Attention à tes doigts : les jeunes mordent.",
        summary:
          "Ilka ne sait pas si ses deux peintures de Limusaurus montrent une créature ou deux. Bats trois Limusaurus dans les Greypine Heights en les observant de près, puis retourne la voir.",
        reminder: "Trois Limusaurus. Regarde dans leur bouche, les jeunes comme les vieux.",
        complete: [
          "Les jeunes avaient des dents et les adultes non ? Pas une seule ?",
          "Alors ils perdent leurs dents en grandissant, et passent de la chasse aux scarabées au broutage, comme un long-cou... Une seule créature, pas deux !",
          "Tu sais combien de peintures je vais devoir refaire ? ... Peu importe. Merci. Une peinture qui ment, c'est pire que pas de peinture du tout.",
        ],
      },
    },
  },
  {
    id: "knots-without-calves",
    giverId: "pell",
    turnInId: "pell",
    requires: ["night-raiders"],
    level: 17,
    objectives: [{ kind: "visit", mapId: "longneck-plains", area: "Warm Sands", count: 1 }],
    reward: { xp: 820, money: 150, items: {} },
    text: {
      en: {
        title: "Knots Without Calves",
        offer: [
          "See this bone? One notch for every calf that joined the herd this season. Hadu ties the same count into his cords.",
          "Generations of knots hang in that hut, and nobody has ever seen a long-neck born. The calves just walk out of the bracken one day, already as tall as a hut. Hadu says the herd keeps its secrets.",
          "But I've watched the mothers. In the dry moon they slip off south of the camp, one at a time, and come back with sand on their bellies. Go and see where they go. I can't leave the fire: I'm on tally.",
        ],
        accepted:
          "South of the camp, before the bracken. If you find a calf, don't wake it. They kick.",
        summary:
          "Nobody at Drumstone has ever seen a long-neck born, but Pell has seen the mothers slip away south of the camp. Look around the Warm Sands, south of Drumstone in the Longneck Plains, then return to Pell.",
        reminder: "The Warm Sands, south of the camp, just before the bracken. Go and look!",
        complete: [
          "Hollows in the sand, and shards of shell as thick as my thumbnail? Eggs?",
          "The giants come out of eggs? Eggs no bigger than my head?",
          "And the mothers dig a hole, lay them, cover them over and walk back to the herd. Nobody sits on them. Nobody waits.",
          "...You said some of the hollows were still smooth. Not hatched yet. I want to see it.",
        ],
      },
      fr: {
        title: "Des nœuds sans naissances",
        offer: [
          "Tu vois cet os ? Une encoche pour chaque petit qui a rejoint le troupeau cette saison. Hadu fait le même compte avec les nœuds de ses cordes.",
          "Des générations de nœuds pendent dans cette hutte, et personne n'a jamais vu naître un long-cou. Les petits sortent des fougères un beau jour, déjà aussi hauts qu'une hutte. Hadu dit que le troupeau garde ses secrets.",
          "Mais j'ai observé les mères. À la lune sèche, elles s'éclipsent au sud du camp, une par une, et reviennent avec du sable sur le ventre. Va voir où elles vont. Je ne peux pas quitter le feu : c'est moi qui compte.",
        ],
        accepted:
          "Au sud du camp, avant les fougères. Si tu trouves un petit, ne le réveille pas. Ça rue.",
        summary:
          "Personne à Drumstone n'a jamais vu naître un long-cou, mais Pell a vu les mères s'éclipser au sud du camp. Inspecte les Warm Sands, au sud de Drumstone dans les Longneck Plains, puis retourne voir Pell.",
        reminder: "Les Warm Sands, au sud du camp, juste avant les fougères. Va voir !",
        complete: [
          "Des creux dans le sable, et des éclats de coquille épais comme mon ongle ? Des œufs ?",
          "Les géants sortent d'œufs ? D'œufs pas plus gros que ma tête ?",
          "Et les mères creusent un trou, pondent, recouvrent tout et retournent au troupeau. Personne ne les couve. Personne n'attend.",
          "... Tu as dit que certains creux étaient encore lisses. Pas encore éclos. Je veux voir ça.",
        ],
      },
    },
  },
  {
    id: "the-run-to-the-bracken",
    giverId: "pell",
    turnInId: "pell",
    requires: ["knots-without-calves"],
    level: 18,
    objectives: [
      { kind: "defeat", speciesId: "ornitholestes", mapId: "longneck-plains", count: 3 },
    ],
    reward: { xp: 940, money: 0, items: { "fern-salve": 3 } },
    text: {
      en: {
        title: "The Run to the Bracken",
        offer: [
          "I sat by the nests all night. Near dawn the sand started to twitch, as if something was scratching its way up from underneath.",
          "But I wasn't the only one waiting. Ornitholestes, a whole pack, lying flat in the bracken with their eyes on the sand. Hadu thought they came for the herd. They came for this.",
          "The next nests will open at first light. When the little ones run for the bracken, the pack will be in the way. Drive off three of them and give the calves a clear run.",
        ],
        accepted: "I'll count from the camp gate. Every one that makes it gets a notch.",
        summary:
          "An Ornitholestes pack waits at the Warm Sands for the long-neck eggs to hatch. Beat three Ornitholestes in the Longneck Plains so the hatchlings can reach the bracken, then return to Pell.",
        reminder: "Three of the pack. The nests open at first light.",
        complete: [
          "I saw them! Little grey things no longer than my arm, all legs and neck. They pushed up out of the sand and ran, straight for the bracken, every one.",
          "Nineteen notches. Nineteen made it.",
          "...Not one of them looked back. Not for the nest, not for a mother. They just knew where to run.",
          "They'll hide in there until they're big enough to keep up with the herd. That's why the calves are already half grown when they come to us. I have to tell Hadu.",
        ],
      },
      fr: {
        title: "La course aux fougères",
        offer: [
          "J'ai veillé près des nids toute la nuit. Vers l'aube, le sable s'est mis à frémir, comme si quelque chose grattait pour remonter.",
          "Mais je n'étais pas la seule à attendre. Des Ornitholestes, toute une meute, couchés à plat dans les fougères, les yeux sur le sable. Hadu croyait qu'ils en voulaient au troupeau. C'est pour ça qu'ils venaient.",
          "Les prochains nids s'ouvriront aux premières lueurs. Quand les petits fileront vers les fougères, la meute leur barrera la route. Chasses-en trois, et laisse le champ libre aux petits.",
        ],
        accepted:
          "Je compterai depuis l'entrée du camp. Chacun qui arrive au bout aura son encoche.",
        summary:
          "Une meute d'Ornitholestes guette l'éclosion des œufs de long-cous aux Warm Sands. Bats trois Ornitholestes dans les Longneck Plains pour que les petits atteignent les fougères, puis retourne voir Pell.",
        reminder: "Trois de la meute. Les nids s'ouvrent aux premières lueurs.",
        complete: [
          "Je les ai vus ! De petites choses grises pas plus longues que mon bras, tout en pattes et en cou. Ils ont percé le sable et ils ont couru, droit vers les fougères, tous.",
          "Dix-neuf encoches. Dix-neuf ont réussi.",
          "... Pas un ne s'est retourné. Ni vers le nid, ni vers une mère. Ils savaient où courir, c'est tout.",
          "Ils vont se cacher là-dedans jusqu'à être assez grands pour suivre le troupeau. Voilà pourquoi les petits sont déjà à moitié grands quand ils arrivent chez nous. Il faut que je le dise à Hadu.",
        ],
      },
    },
  },
  {
    id: "a-knot-for-each",
    giverId: "pell",
    turnInId: "hadu",
    requires: ["the-run-to-the-bracken"],
    level: 18,
    objectives: [],
    reward: { xp: 700, money: 300, items: { "cycad-nut": 2 } },
    text: {
      en: {
        title: "A Knot for Each",
        offer: [
          "Will you tell Hadu? He'll believe it from you. From me, he'll say I fell asleep at the fire and dreamed it.",
          "Here, take this shard of shell. Show it to him.",
        ],
        accepted:
          "He's in the middle of the camp, listening to the ground. Don't tell him I was out all night.",
        summary:
          "Long-neck calves hatch from eggs buried in the Warm Sands and grow up alone in the bracken. Bring Pell's shard of shell to Hadu at Drumstone and tell him what you saw.",
        reminder: "Hadu's in the middle of the camp. Show him the shell.",
        complete: [
          "A shard of shell, still gritty with warm sand. So that's where they come from.",
          "Since I was younger than Pell, I've tied a knot for every calf that walked out of the bracken, and I never once asked where it walked in from.",
          "The long-necks bury their eggs and leave them. The calves hatch alone, hide alone and grow alone, and only then do they come and find the herd. That's the long-necks' way.",
          "It isn't ours. Pell! I know you're listening. From now on the tally is yours, and it starts at the sands. Somebody should count them from the beginning.",
        ],
      },
      fr: {
        title: "Un nœud pour chacun",
        offer: [
          "Tu veux bien le dire à Hadu ? Toi, il te croira. Moi, il dira que je me suis endormie près du feu et que j'ai rêvé.",
          "Tiens, prends cet éclat de coquille. Montre-le-lui.",
        ],
        accepted:
          "Il est au milieu du camp, à écouter le sol. Ne lui dis pas que j'ai passé la nuit dehors.",
        summary:
          "Les petits des long-cous éclosent d'œufs enfouis dans les Warm Sands et grandissent seuls dans les fougères. Apporte l'éclat de coquille de Pell à Hadu, à Drumstone, et raconte-lui ce que tu as vu.",
        reminder: "Hadu est au milieu du camp. Montre-lui la coquille.",
        complete: [
          "Un éclat de coquille, encore plein de sable chaud. C'est donc de là qu'ils viennent.",
          "Depuis que je suis plus jeune que Pell, je fais un nœud pour chaque petit sorti des fougères, et je ne me suis jamais demandé d'où il venait.",
          "Les long-cous enterrent leurs œufs et s'en vont. Les petits éclosent seuls, se cachent seuls, grandissent seuls, et c'est seulement après qu'ils viennent trouver le troupeau. C'est la manière des long-cous.",
          "Ce n'est pas la nôtre. Pell ! Je sais que tu écoutes. Désormais, c'est toi qui comptes, et le compte commence aux sables. Il faut bien que quelqu'un les compte depuis le début.",
        ],
      },
    },
  },
  {
    id: "bitter-water",
    giverId: "maren",
    turnInId: "maren",
    requires: ["stone-and-colour"],
    level: 27,
    objectives: [{ kind: "visit", mapId: "stillwater-lagoon", area: "Bitter Shallows", count: 1 }],
    reward: { xp: 1700, money: 250, items: {} },
    text: {
      en: {
        title: "Bitter Water",
        offer: [
          "Every stone I split tells me the same strange thing, and I've only just heard it.",
          "On any beach, a dead fish is gone by morning. Crabs pick it clean, flyers carry it off, the tide breaks it up. But in my stones, everything is whole. Every fin, every scale, every feather. As if nothing ever came to eat them.",
          "The east shore of the lagoon, where the water is stillest. Everyone keeps away from it, me included, and I couldn't tell you why. Go and look into it, and tell me what lies on the bottom.",
        ],
        accepted: "Look, but don't drink. Nobody drinks from that side. That much I do know.",
        summary:
          "The creatures in Flatstone's split stones are always whole, as if nothing came to eat them. Look into the Bitter Shallows, on the east shore of Stillwater Lagoon, then return to Maren.",
        reminder: "The Bitter Shallows, on the east shore. Look, don't drink.",
        complete: [
          "Fish lying whole on the bottom, and not a crab or a worm near them? Not even weed?",
          "Then nothing lives down there at all. The deep water is too salty and too still. Even now the tide is back, it only stirs the top. Whatever sinks into it, nothing comes to eat. The mud covers it over, and in time the mud turns to stone.",
          "So the lagoon isn't still. It's holding its breath. And everything in my stones fell into that breath and was kept.",
        ],
      },
      fr: {
        title: "L'eau amère",
        offer: [
          "Chaque pierre que je fends me dit la même chose étrange, et je viens seulement de l'entendre.",
          "Sur n'importe quelle plage, un poisson mort a disparu au matin. Les crabes le nettoient, les volants l'emportent, la marée le brise. Mais dans mes pierres, tout est entier. Chaque nageoire, chaque écaille, chaque plume. Comme si rien n'était jamais venu les manger.",
          "La rive est de la lagune, là où l'eau est la plus immobile. Tout le monde l'évite, moi comprise, et je serais incapable de dire pourquoi. Va regarder dedans, et dis-moi ce qu'il y a au fond.",
        ],
        accepted:
          "Regarde, mais ne bois pas. Personne ne boit de ce côté-là. Ça, au moins, je le sais.",
        summary:
          "Les créatures des pierres fendues de Flatstone sont toujours entières, comme si rien n'était venu les manger. Regarde dans les Bitter Shallows, sur la rive est de Stillwater Lagoon, puis retourne voir Maren.",
        reminder: "Les Bitter Shallows, sur la rive est. Regarde, ne bois pas.",
        complete: [
          "Des poissons entiers au fond, et pas un crabe ni un ver autour ? Pas même une algue ?",
          "Alors rien ne vit là-dessous. L'eau profonde est trop salée et trop immobile. Même maintenant que la marée est revenue, elle ne remue que la surface. Ce qui coule là, rien ne vient le manger. La vase le recouvre, et avec le temps, la vase devient pierre.",
          "La lagune n'est donc pas immobile. Elle retient son souffle. Et tout ce qu'il y a dans mes pierres est tombé dans ce souffle et y a été gardé.",
        ],
      },
    },
  },
  {
    id: "a-trail-with-an-end",
    giverId: "maren",
    turnInId: "ysa",
    requires: ["bitter-water"],
    level: 27,
    objectives: [],
    reward: { xp: 1400, money: 300, items: {} },
    text: {
      en: {
        title: "A Trail With an End",
        offer: [
          "I split a stone this morning that I can't stop looking at. A little shelled crawler, like the one by the wall, but this time its whole trail is on the slab, from the first step to where it lay down.",
          "I know now why it lay down: it walked into the bitter water. But I read stones, not trails. Ilka says the elder of your camp reads tracks better than anyone alive.",
          "Will you carry it to her? It's heavy, and it's the best stone I've ever split. Ask her to read it for me. All of it, to the end.",
        ],
        accepted:
          "Wrap it in the hide and carry it flat. If it cracks, I'll walk south myself and tell her whose fault it was.",
        summary:
          "Maren has split a stone holding a crawler's whole last trail, from its first step to where it lay down. Carry it to Elder Ysa at the river ford in Verdant Hollow and ask her to read it.",
        reminder: "Ysa, at the river ford in Verdant Hollow. Carry it flat.",
        complete: [
          "A stone with a trail in it? Set it down. Gently. Let me look.",
          "Small feet, many of them, and a tail that dragged. See how even the first steps are, and how straight? It knew where it was going.",
          "Here it starts to turn. Here the steps grow short, and here it turns again, as if it was looking for a way out. Here the tail stops lifting.",
          "And here it lay down.",
          "I have followed tracks for forty summers, little one, and lost nearly every trail to a river or bare rock. This is the first one I have ever read all the way to its end.",
        ],
      },
      fr: {
        title: "Une piste qui a une fin",
        offer: [
          "J'ai fendu ce matin une pierre que je n'arrive pas à quitter des yeux. Un petit rampeur à carapace, comme celui près du mur, mais cette fois, toute sa piste est sur la dalle, du premier pas jusqu'à l'endroit où il s'est couché.",
          "Je sais maintenant pourquoi il s'est couché : il est entré dans l'eau amère. Mais moi, je lis les pierres, pas les pistes. Ilka dit que l'ancienne de ton camp lit les traces mieux que personne.",
          "Tu veux bien la lui apporter ? Elle est lourde, et c'est la plus belle pierre que j'aie jamais fendue. Demande-lui de la lire pour moi. Entièrement, jusqu'au bout.",
        ],
        accepted:
          "Enveloppe-la dans la peau et porte-la à plat. Si elle se fend, je descendrai moi-même lui dire à qui la faute.",
        summary:
          "Maren a fendu une pierre qui contient toute la dernière piste d'un rampeur, du premier pas jusqu'à l'endroit où il s'est couché. Apporte-la à l'ancienne Ysa, au gué de Verdant Hollow, et demande-lui de la lire.",
        reminder: "Ysa, au gué de Verdant Hollow. Porte-la à plat.",
        complete: [
          "Une pierre avec une piste dedans ? Pose-la. Doucement. Laisse-moi regarder.",
          "De petites pattes, beaucoup, et une queue qui traînait. Tu vois comme les premiers pas sont réguliers, et droits ? Il savait où il allait.",
          "Ici, il commence à tourner. Ici, les pas raccourcissent, et ici, il tourne encore, comme s'il cherchait une sortie. Ici, la queue ne se soulève plus.",
          "Et ici, il s'est couché.",
          "Je suis des traces depuis quarante étés, petit, et j'ai perdu presque toutes les pistes dans une rivière ou sur la roche nue. C'est la première que je lis jusqu'à sa fin.",
        ],
      },
    },
  },
  {
    id: "where-it-was-going",
    giverId: "ysa",
    turnInId: "maren",
    requires: ["a-trail-with-an-end"],
    level: 28,
    objectives: [],
    reward: { xp: 1600, money: 400, items: { "clear-amber": 2 } },
    text: {
      en: {
        title: "Where It Was Going",
        offer: [
          "Take it back to the stone-reader, and tell her what I read, every step of it.",
          "And tell her one more thing. You say she scratches on every stone's edge where she found it, and which way the reef lay? Then look: its last turn was towards the reef. It didn't lie down because it gave up. Whatever it was, it was trying to get back to the sea.",
        ],
        accepted:
          "North, and north again. Carry it flat, and walk slower than you did on the way here.",
        summary:
          "Elder Ysa has read the crawler's trail to its end. Carry the stone back to Maren at Flatstone, in Stillwater Lagoon, along with Ysa's reading.",
        reminder: "Back to the stone-reader, all the way north. Tell her every step.",
        complete: [
          "Its last turn was towards the reef? At the very end?",
          "I've held that stone for days and never saw it. Your elder read it in an afternoon. Maybe I should split fewer stones and look longer at the ones I have.",
          "I scratch on each stone's edge the place where it was found. On this one, I'll scratch where it was going.",
        ],
      },
      fr: {
        title: "Là où il allait",
        offer: [
          "Rapporte-la à la liseuse de pierres, et répète-lui ce que j'ai lu, pas à pas.",
          "Et dis-lui encore une chose. Tu dis qu'elle entaille sur le bord de chaque pierre l'endroit où elle l'a trouvée, et de quel côté était le récif ? Alors regarde : son dernier virage allait vers le récif. Il ne s'est pas couché parce qu'il abandonnait. Quoi qu'il ait été, il essayait de retourner à la mer.",
        ],
        accepted: "Au nord, et encore au nord. Porte-la à plat, et marche moins vite qu'à l'aller.",
        summary:
          "L'ancienne Ysa a lu la piste du rampeur jusqu'à sa fin. Rapporte la pierre à Maren, à Flatstone dans Stillwater Lagoon, avec la lecture d'Ysa.",
        reminder: "Retourne voir la liseuse de pierres, tout au nord. Raconte-lui chaque pas.",
        complete: [
          "Son dernier virage allait vers le récif ? Tout à la fin ?",
          "J'ai tenu cette pierre des jours entiers sans le voir. Ton ancienne l'a lue en un après-midi. Je devrais peut-être fendre moins de pierres et regarder plus longtemps celles que j'ai.",
          "Sur le bord de chaque pierre, j'entaille l'endroit où je l'ai trouvée. Sur celle-ci, j'entaillerai l'endroit où il allait.",
        ],
      },
    },
  },
  {
    id: "two-crests",
    giverId: "ossa",
    turnInId: "ossa",
    requires: ["empty-reeds"],
    level: 8,
    objectives: [{ kind: "catch", speciesId: "dilophosaurus", mapId: "mirefen", count: 1 }],
    reward: { xp: 260, money: 100, items: {} },
    text: {
      en: {
        title: "Two Crests",
        offer: [
          "The reed-cutters came back early today, white as bone. A hunter stood up out of the lake reeds in front of them, with two great crests on its head, side by side like a pair of shells. It swung them at the cutters and they ran.",
          "Crests like that are for fighting, they say. Butting, like the bulls do. They want me to fence the cutting beds.",
          "I want to see one up close before I fence anything. Tame one, if you can, and bring it to me. Carefully. It's a hunter, whatever its crests are for.",
        ],
        accepted:
          "Try the lake shore, where the reeds stand tallest. Look for the crests above them.",
        summary:
          "Mossbank's reed-cutters fled from a hunter with two tall crests on its head. Tame a Dilophosaurus in Mirefen and show it to Warden Ossa at Mossbank.",
        reminder: "A hunter with two crests, by the lake. Tame it, carefully, and bring it here.",
        complete: [
          "So that's what scared them. Hold its head still... Look at the crests against the light. You can see the sun through them.",
          "Thin as a fingernail. One butt and they'd snap like dry reed. Nobody fights with something that breaks.",
          "It swung them at the cutters to be seen, not to hit them. I won't fence the beds. I'll tell the cutters to stand tall and wave back.",
        ],
      },
      fr: {
        title: "Deux crêtes",
        offer: [
          "Les coupeurs de roseaux sont rentrés tôt aujourd'hui, blancs comme des os. Un chasseur s'est dressé devant eux dans les roseaux du lac, avec deux grandes crêtes sur la tête, côte à côte comme deux coquillages. Il les a agitées vers eux et ils ont couru.",
          "Des crêtes pareilles, c'est pour se battre, disent-ils. Pour cogner, comme les mâles. Ils veulent que je clôture les roselières.",
          "Je veux en voir un de près avant de clôturer quoi que ce soit. Apprivoise-en un, si tu peux, et amène-le-moi. Prudemment. C'est un chasseur, quoi que servent ses crêtes.",
        ],
        accepted:
          "Essaie la rive du lac, là où les roseaux sont les plus hauts. Cherche les crêtes qui dépassent.",
        summary:
          "Les coupeurs de roseaux de Mossbank ont fui un chasseur à deux hautes crêtes. Apprivoise un Dilophosaurus dans Mirefen et montre-le à la gardienne Ossa, à Mossbank.",
        reminder:
          "Un chasseur à deux crêtes, près du lac. Apprivoise-le, prudemment, et amène-le ici.",
        complete: [
          "Voilà donc ce qui leur a fait peur. Tiens-lui la tête... Regarde les crêtes à contre-jour. On voit le soleil au travers.",
          "Fines comme un ongle. Un seul coup et elles casseraient comme un roseau sec. Personne ne se bat avec quelque chose qui casse.",
          "Il les agitait pour être vu, pas pour frapper. Je ne clôturerai pas les roselières. Je dirai aux coupeurs de se tenir droits et de lui répondre d'un geste.",
        ],
      },
    },
  },
  {
    id: "too-thin-to-fight",
    giverId: "ossa",
    turnInId: "ysa",
    requires: ["two-crests"],
    level: 8,
    objectives: [],
    reward: { xp: 220, money: 150, items: { "fern-salve": 2 } },
    text: {
      en: {
        title: "Too Thin to Fight",
        offer: [
          "Take it to your elder. Ysa has been reading the ground longer than I've been reading the fen.",
          "I know why a bull grows horns. I want to know what she thinks a hunter grows these for.",
        ],
        accepted:
          "Back south to Fernhollow. Keep its head away from the brambles. Those crests won't take a knock.",
        summary:
          "Warden Ossa wants Elder Ysa to see the Dilophosaurus's crests, too thin to fight with. Bring your Dilophosaurus south to Ysa in Verdant Hollow.",
        reminder: "Ysa is in Verdant Hollow, south of the fen. Mind its crests.",
        complete: [
          "Two crests, thin as leaves. Let me see... yes. Hollow bone, and nothing behind it to take a blow.",
          "Some things grow for the fight: horns, claws, teeth. Some grow only to be looked at. A bright cloak at an assembly, a feather in the hair.",
          "This hunter wears its cloak on its head. It says who it is from across the lake, so nobody has to come close enough to find out.",
          "Tell Ossa her cutters were right to run, and right to come back.",
        ],
      },
      fr: {
        title: "Trop fines pour se battre",
        offer: [
          "Emmène-le à ton ancienne. Ysa lit le sol depuis plus longtemps que je ne lis le marais.",
          "Je sais pourquoi un mâle se fait pousser des cornes. Je veux savoir pourquoi elle pense qu'un chasseur se fait pousser ça.",
        ],
        accepted:
          "Redescends au sud jusqu'à Fernhollow. Éloigne sa tête des ronces. Ces crêtes ne supporteraient pas un choc.",
        summary:
          "La gardienne Ossa veut que l'ancienne Ysa voie les crêtes du Dilophosaurus, trop fines pour se battre. Emmène ton Dilophosaurus au sud, jusqu'à Ysa, à Verdant Hollow.",
        reminder: "Ysa est à Verdant Hollow, au sud du marais. Fais attention à ses crêtes.",
        complete: [
          "Deux crêtes, fines comme des feuilles. Fais voir... oui. De l'os creux, et rien derrière pour encaisser un coup.",
          "Certaines choses poussent pour le combat : les cornes, les griffes, les dents. D'autres poussent seulement pour être regardées. Une cape vive à l'assemblée, une plume dans les cheveux.",
          "Ce chasseur porte sa cape sur la tête. Il dit qui il est depuis l'autre rive du lac, pour que personne n'ait à s'approcher assez pour le découvrir.",
          "Dis à Ossa que ses coupeurs ont eu raison de fuir, et raison de revenir.",
        ],
      },
    },
  },
  {
    id: "black-at-the-heart",
    giverId: "maren",
    turnInId: "ilka",
    requires: ["stone-and-colour"],
    level: 26,
    objectives: [],
    reward: { xp: 1400, money: 200, items: {} },
    text: {
      en: {
        title: "Black at the Heart",
        offer: [
          "Ilka sent word with a trader: she's out of black. Soot goes grey in the rain, charcoal smudges, and her night skies look like dishwater. Her words, not mine.",
          "So look what I split this morning. A dart-squid, the kind that still swims out past the rafts. And here, behind its eyes: a lump, hard and black as a beetle's back. Its ink, kept in the stone.",
          "Ink that has waited this long ought to be used. Take it to her.",
        ],
        accepted:
          "South through the gorge to Coldspring. Wrap it up well: it may still stain whatever it touches.",
        summary:
          "Ilka has run out of black. Maren split a stone holding a dart-squid whose ink is still a hard black lump. Carry it south through the gorge to Ilka at Coldspring, in Greypine Heights.",
        reminder: "Ilka's at Coldspring. Tell her it's black. She'll know what I mean.",
        complete: [
          "A lump of black, out of a stone? Maren's teasing me. ...Pass me the grinding stone.",
          "A few drops of water... Look. Look at that. It runs. It's ink. It's still ink.",
          "Black as a night without a moon, and it doesn't go grey and it doesn't smudge. Older than the sea, Maren says, and it paints as if it was squeezed out this morning.",
          "But I won't paint the creature it came from. Not yet. I paint what I've seen with my own eyes, in its true colours, and I've never seen one of these alive.",
        ],
      },
      fr: {
        title: "Noir jusqu'au cœur",
        offer: [
          "Ilka m'a fait dire par un marchand qu'elle n'a plus de noir. La suie grisaille sous la pluie, le charbon bave, et ses ciels de nuit ressemblent à de l'eau de vaisselle. Ce sont ses mots, pas les miens.",
          "Alors regarde ce que j'ai fendu ce matin. Un calmar-dard, de ceux qui nagent encore au-delà des radeaux. Et là, derrière ses yeux : une boule, dure et noire comme le dos d'un scarabée. Son encre, gardée dans la pierre.",
          "Une encre qui a attendu si longtemps mérite qu'on s'en serve. Porte-la-lui.",
        ],
        accepted:
          "Au sud par les gorges, jusqu'à Coldspring. Emballe-la bien : elle tache peut-être encore tout ce qu'elle touche.",
        summary:
          "Ilka n'a plus de noir. Maren a fendu une pierre qui renferme un calmar-dard dont l'encre forme encore une boule noire et dure. Porte-la au sud par les gorges, jusqu'à Ilka, à Coldspring dans les Greypine Heights.",
        reminder: "Ilka est à Coldspring. Dis-lui que c'est du noir. Elle comprendra.",
        complete: [
          "Une boule de noir, sortie d'une pierre ? Maren se moque de moi. ... Passe-moi la pierre à broyer.",
          "Quelques gouttes d'eau... Regarde. Regarde-moi ça. Ça coule. C'est de l'encre. C'est encore de l'encre.",
          "Noire comme une nuit sans lune, et elle ne grisaille pas, elle ne bave pas. Plus vieille que la mer, dit Maren, et elle peint comme si on venait de la presser ce matin.",
          "Mais je ne peindrai pas la créature dont elle vient. Pas encore. Je peins ce que j'ai vu de mes yeux, dans ses vraies couleurs, et je n'en ai jamais vu une vivante.",
        ],
      },
    },
  },
  {
    id: "the-colour-of-the-living",
    giverId: "ilka",
    turnInId: "ilka",
    requires: ["black-at-the-heart"],
    level: 27,
    objectives: [
      { kind: "catch", speciesId: "belemnotheutis", mapId: "stillwater-lagoon", count: 1 },
    ],
    reward: { xp: 1700, money: 0, items: { "clear-amber": 2 } },
    text: {
      en: {
        title: "The Colour of the Living",
        offer: [
          "Maren says the dart-squids still swim in the lagoon, out where the water is deep and clear. Whole shoals of them.",
          "Tame one and bring it here. I want to see its true colours, and how it moves, before I put a single line of that old ink on the wall.",
        ],
        accepted: "They're shy. And if you startle one, you'll see why I wanted its ink.",
        summary:
          "Ilka won't paint the dart-squid until she has seen a living one. Tame a Belemnotheutis in Stillwater Lagoon and bring it to Ilka at Coldspring.",
        reminder: "A living dart-squid, from the lagoon. Mind the ink.",
        complete: [
          "Oh, it's pink! Spotted and pink, and it blushes darker when it's cross. Nobody could have guessed that from a stone.",
          "There. You startled it, and now my hands are black. ...Hold still. Let me put a drop of each side by side.",
          "The same black. The ink it squirted just now and the ink from the stone: I can't tell which is which. All that time in the dark, and it never changed colour. Nothing I paint with keeps its colour for a single summer.",
          "Now I'll paint it: its body in its own pink, and its outline in its grandmother's ink.",
        ],
      },
      fr: {
        title: "La couleur des vivants",
        offer: [
          "Maren dit que les calmars-dards nagent encore dans la lagune, là où l'eau est profonde et claire. Des bancs entiers.",
          "Apprivoises-en un et amène-le ici. Je veux voir ses vraies couleurs, et comment il bouge, avant de poser le moindre trait de cette vieille encre sur le mur.",
        ],
        accepted:
          "Ils sont farouches. Et si tu en effraies un, tu verras pourquoi je voulais son encre.",
        summary:
          "Ilka ne peindra pas le calmar-dard avant d'en avoir vu un vivant. Apprivoise un Belemnotheutis dans la Stillwater Lagoon et amène-le à Ilka, à Coldspring.",
        reminder: "Un calmar-dard vivant, de la lagune. Attention à l'encre.",
        complete: [
          "Oh, il est rose ! Rose et tacheté, et il fonce quand il se fâche. Personne n'aurait pu le deviner d'après une pierre.",
          "Voilà. Tu l'as effrayé, et maintenant j'ai les mains noires. ... Ne bouge pas. Laisse-moi poser une goutte de chaque côte à côte.",
          "Le même noir. L'encre qu'il vient de cracher et l'encre de la pierre : je ne sais pas les distinguer. Tout ce temps dans le noir, et elle n'a jamais changé de couleur. Rien de ce que j'utilise pour peindre ne garde sa couleur un seul été.",
          "Maintenant, je vais le peindre : son corps dans son rose à lui, et son contour avec l'encre de sa grand-mère.",
        ],
      },
    },
  },
  {
    id: "ink-returned",
    giverId: "ilka",
    turnInId: "maren",
    requires: ["the-colour-of-the-living"],
    level: 27,
    objectives: [],
    reward: { xp: 1500, money: 400, items: { "cone-flower-nectar": 2 } },
    text: {
      en: {
        title: "Ink Returned",
        offer: [
          "It's finished. A dart-squid in its true colours, drawn in its own old ink. I painted a second one, a small one, on this flat stone, for Maren.",
          "Stone-readers take things out of stones. I thought, just this once, one of them should get something put back in.",
        ],
        accepted: "Carry it flat, like you carried the stone-bird. Tell her the black is hers.",
        summary:
          "Ilka painted the dart-squid with its own ancient ink, and a second one on a flat stone for Maren. Carry it north through the gorge to Maren at Flatstone, in Stillwater Lagoon.",
        reminder: "Maren's at Flatstone, north through the gorge. Carry it flat.",
        complete: [
          "A painting, on a stone? ...That's my dart-squid. That's the very one I split. And look at the colours on it.",
          "Every stone I've ever split, I've taken something from. A bird, a fish, a crawler's last walk. I never once thought of giving something back.",
          "It goes on the shelf with the others. The scratch on its edge will say: found here, read here, and painted by Ilka in its own ink.",
        ],
      },
      fr: {
        title: "L'encre rendue",
        offer: [
          "C'est fini. Un calmar-dard dans ses vraies couleurs, dessiné avec sa propre vieille encre. J'en ai peint un second, un petit, sur cette pierre plate, pour Maren.",
          "Les liseurs de pierres sortent des choses des pierres. Je me suis dit que, pour une fois, l'une d'elles devait recevoir quelque chose en retour.",
        ],
        accepted:
          "Porte-la à plat, comme tu as porté l'oiseau de pierre. Dis-lui que le noir est à elle.",
        summary:
          "Ilka a peint le calmar-dard avec sa propre encre ancienne, et un second sur une pierre plate pour Maren. Porte-la au nord par les gorges, jusqu'à Maren, à Flatstone dans la Stillwater Lagoon.",
        reminder: "Maren est à Flatstone, au nord par les gorges. Porte la pierre à plat.",
        complete: [
          "Une peinture, sur une pierre ? ... C'est mon calmar-dard. C'est celui-là même que j'ai fendu. Et regarde ses couleurs.",
          "Chaque pierre que j'ai fendue, je lui ai pris quelque chose. Un oiseau, un poisson, la dernière piste d'un rampeur. Je n'ai jamais pensé à lui rendre quoi que ce soit.",
          "Elle ira sur l'étagère avec les autres. L'entaille sur sa tranche dira : trouvée ici, lue ici, et peinte par Ilka avec sa propre encre.",
        ],
      },
    },
  },
  {
    id: "shells-above-the-tide",
    giverId: "asi",
    turnInId: "asi",
    requires: ["night-thieves"],
    level: 10,
    objectives: [{ kind: "visit", mapId: "saltreef-coast", area: "Spiral Rocks", count: 1 }],
    reward: { xp: 420, money: 150, items: {} },
    text: {
      en: {
        title: "Shells Above the Tide",
        offer: [
          "See this string? Every spiral on it came out of a rock. I pick up the blocks that fall at the foot of the headland, north up the beach, grind the stone off, and there they are, ribbed and shining.",
          "Last storm, a big piece of the headland came down. Now you can see the cliff where it broke, and the spirals run right across the face of it in a band. Higher than the hut roof. Higher than any wave I've ever seen.",
          "Ketu says I've counted wrong. Go and look, and tell me how high the sea would have to come to leave shells up there.",
        ],
        accepted: "North along the beach, where the sand ends in pale rock.",
        summary:
          "Asi grinds her necklace spirals out of stone blocks fallen from a headland, and its cliff shows a band of them higher than any wave. Go to the Spiral Rocks at the north end of the Saltreef Coast, then return to Asi.",
        reminder: "North end of the beach. How high are they?",
        complete: [
          "Higher than the hut. I knew it.",
          "So either the sea came up that high once, over the beach and into the jungle, or the rock was down here under the water and something pushed it up. I don't know which is stranger.",
          "And the shells were living things when they got in there. They must have been. Nothing grows a spiral that neat by accident.",
        ],
      },
      fr: {
        title: "Des coquilles au-dessus de la marée",
        offer: [
          "Tu vois ce collier ? Chaque spirale est sortie d'une pierre. Je ramasse les blocs qui tombent au pied du promontoire, au nord de la plage, je ponce la roche, et elles apparaissent, côtelées et brillantes.",
          "À la dernière tempête, un gros morceau du promontoire est tombé. Maintenant on voit la falaise là où elle a cassé, et les spirales la traversent en bande. Plus haut que le toit de la hutte. Plus haut qu'aucune vague que j'aie jamais vue.",
          "Ketu dit que j'ai mal compté. Va voir, et dis-moi jusqu'où la mer devrait monter pour laisser des coquilles là-haut.",
        ],
        accepted: "Au nord le long de la plage, là où le sable finit sur de la roche pâle.",
        summary:
          "Asi tire les spirales de ses colliers de blocs tombés d'un promontoire, et sa falaise en montre toute une bande, plus haut qu'aucune vague. Va aux Spiral Rocks, au nord du Saltreef Coast, puis retourne voir Asi.",
        reminder: "Au bout nord de la plage. À quelle hauteur sont-elles ?",
        complete: [
          "Plus haut que la hutte. Je le savais.",
          "Alors soit la mer est montée jusque-là un jour, par-dessus la plage et jusque dans la jungle, soit la roche était ici sous l'eau et quelque chose l'a poussée vers le haut. Je ne sais pas ce qui est le plus étrange.",
          "Et les coquilles étaient vivantes quand elles sont entrées là-dedans. Forcément. Rien ne pousse en spirale aussi nette par hasard.",
        ],
      },
    },
  },
  {
    id: "the-living-spiral",
    giverId: "asi",
    turnInId: "asi",
    requires: ["shells-above-the-tide", "across-the-tidewalk"],
    level: 13,
    objectives: [{ kind: "catch", speciesId: "perisphinctes", mapId: "tidewalk-isle", count: 1 }],
    reward: { xp: 620, money: 200, items: { "amber-lure": 2 } },
    text: {
      en: {
        title: "The Living Spiral",
        offer: [
          "I've strung a thousand spirals and never seen one alive. Ketu has fished this coast all his life and never pulled one up.",
          "But the shell-folk on the island live on a mound of every shell they ever opened. If anyone eats spirals, it's them. Mine are stone. Theirs would still smell of the sea.",
          "Bring me a living one. I want to see what was inside.",
        ],
        accepted:
          "Over the tidewalk while the sand's dry. Look in the warm shallows round the island.",
        summary:
          "Asi has never seen a living spiral-shell, but the shell-folk of Tidewalk Isle might know where they swim. Tame a Perisphinctes on Tidewalk Isle and bring it to Asi on the Saltreef Coast.",
        reminder: "A living spiral, from the island's shallows.",
        complete: [
          "Oh. It's got arms. A whole ring of them round its mouth, and an eye looking straight at me.",
          "And it only lives in the last room of the shell, the biggest one, right at the mouth. The rest are empty, sealed off one behind the other. That's how it floats: it fills them up or lets them out.",
          "My stone ones have the same rooms. So the cliff isn't full of shells. It's full of these, the whole band, and every one of them was swimming once.",
        ],
      },
      fr: {
        title: "La spirale vivante",
        offer: [
          "J'ai enfilé mille spirales et je n'en ai jamais vu une vivante. Ketu pêche sur cette côte depuis toujours et n'en a jamais remonté une.",
          "Mais le peuple des coquillages, sur l'île, vit sur un tas de toutes les coquilles qu'il a jamais ouvertes. Si quelqu'un mange des spirales, c'est eux. Les miennes sont en pierre. Les leurs sentiraient encore la mer.",
          "Ramène-m'en une vivante. Je veux voir ce qu'il y avait dedans.",
        ],
        accepted:
          "Traverse le passage pendant que le sable est sec. Cherche dans les hauts-fonds tièdes autour de l'île.",
        summary:
          "Asi n'a jamais vu de coquille-spirale vivante, mais le peuple des coquillages de Tidewalk Isle sait peut-être où elles nagent. Apprivoise un Perisphinctes à Tidewalk Isle et amène-le à Asi, au Saltreef Coast.",
        reminder: "Une spirale vivante, des hauts-fonds de l'île.",
        complete: [
          "Oh. Elle a des bras. Toute une couronne autour de la bouche, et un œil qui me regarde droit.",
          "Et elle ne vit que dans la dernière chambre de la coquille, la plus grande, tout au bord. Les autres sont vides, fermées l'une derrière l'autre. C'est comme ça qu'elle flotte : elle les remplit ou les vide.",
          "Mes spirales de pierre ont les mêmes chambres. Alors la falaise n'est pas pleine de coquilles. Elle est pleine de ça, toute la bande, et chacune d'elles a nagé un jour.",
        ],
      },
    },
  },
  {
    id: "a-string-for-the-tide-reader",
    giverId: "asi",
    turnInId: "ondi",
    requires: ["the-living-spiral", "when-the-sea-goes-out"],
    level: 15,
    objectives: [],
    reward: { xp: 800, money: 300, items: { "fern-salve": 3 } },
    text: {
      en: {
        title: "A String for the Tide-Reader",
        offer: [
          "The tide-reader on the island, Ondi. They say she cuts a notch in her post at the lowest tide every year, and the notches keep stepping down, and it's eating her up.",
          "I've strung her something. Stone spirals, only the ones from the cliff band. Every one of them swam in a sea that stood higher than my hut.",
          "Take it to her. Tell her the sea has gone up and down before, further than her post can count, and the spirals kept on swimming the whole time.",
        ],
        accepted: "Mind the knots. And tell her it's from the Saltreef Coast.",
        summary:
          "Asi has strung a necklace of stone spirals from the cliff band for Ondi, the tide-reader who watches the sea go out. Take it to Ondi at Shellmound, on Tidewalk Isle.",
        reminder: "Ondi, on the island. Tell her the spirals kept swimming.",
        complete: [
          "For me? From the shell-stringer on the coast? ...These aren't shells. They're stone. They're as heavy as stone.",
          "Higher than a hut, she says. So the sea once stood over that beach, and over this whole island, and the spirals swam above it. Then one day it went out, a long way, and here we all are.",
          "I've been cutting notches as if I were counting down to something. Maybe I was only counting. I'll wear these at the tide post. Tell Asi thank you.",
        ],
      },
      fr: {
        title: "Un collier pour la liseuse de marées",
        offer: [
          "La liseuse de marées de l'île, Ondi. On dit qu'elle taille une encoche dans son poteau chaque année à la plus basse marée, que les encoches descendent sans arrêt, et que ça la ronge.",
          "Je lui ai enfilé quelque chose. Des spirales de pierre, rien que celles de la bande de la falaise. Chacune a nagé dans une mer plus haute que ma hutte.",
          "Porte-le-lui. Dis-lui que la mer est déjà montée et descendue, plus loin que son poteau ne sait compter, et que les spirales ont continué à nager tout ce temps.",
        ],
        accepted: "Attention aux nœuds. Et dis-lui que ça vient du Saltreef Coast.",
        summary:
          "Asi a enfilé pour Ondi, la liseuse de marées qui regarde la mer se retirer, un collier de spirales de pierre tirées de la falaise. Porte-le à Ondi, à Shellmound, sur Tidewalk Isle.",
        reminder: "Ondi, sur l'île. Dis-lui que les spirales ont continué à nager.",
        complete: [
          "Pour moi ? De l'enfileuse de coquilles de la côte ? ... Ce ne sont pas des coquilles. C'est de la pierre. C'est lourd comme de la pierre.",
          "Plus haut qu'une hutte, dit-elle. Alors un jour la mer a recouvert cette plage, et toute cette île, et les spirales nageaient au-dessus. Puis un jour elle s'est retirée, très loin, et nous voilà tous.",
          "Je taillais mes encoches comme si je comptais à rebours. Peut-être que je comptais, simplement. Je les porterai au poteau des marées. Dis merci à Asi.",
        ],
      },
    },
  },
  {
    id: "teeth-under-the-trees",
    giverId: "pell",
    turnInId: "pell",
    requires: ["a-knot-for-each"],
    level: 19,
    objectives: [
      {
        kind: "catch",
        speciesId: "camarasaurus",
        mapId: "longneck-plains",
        count: 1,
      },
    ],
    reward: {
      xp: 950,
      money: 300,
      items: {
        "cycad-nut": 2,
      },
    },
    text: {
      en: {
        title: "Teeth Under the Trees",
        offer: [
          "Now the tally is mine, I count everything. Calves, eggshells, droppings. And teeth: under the trees where the big round-headed long-necks feed, the ground is covered in them.",
          "Wide teeth, shaped like little spoons. Fresh ones, too, not old and worn. Hadu says they're losing them because they're getting old.",
          "But I've seen young ones drop them too. Tame me one from the Warm Sands, and we'll look.",
        ],
        accepted:
          "The round-headed ones come down to the Warm Sands, by the nests. There aren't many; be patient.",
        summary:
          "Pell keeps finding fresh spoon-shaped teeth under the trees where the round-headed long-necks feed. Tame a Camarasaurus at the Warm Sands in the Longneck Plains and bring it to Pell.",
        reminder: "A round-headed long-neck, from the Warm Sands.",
        complete: [
          "Lift its lip. ...There. A new tooth coming up under the old one, already pushing. And under that one, another, smaller.",
          "They chew branches all day, and the teeth wear down fast. So each one falls out, and the next one is ready. I've counted the teeth under one tree: every tooth in its mouth, new about every two moons.",
          "So they're not getting old. They're just eating. I'm putting that in the tally too.",
        ],
      },
      fr: {
        title: "Des dents sous les arbres",
        offer: [
          "Depuis que le compte est à moi, je compte tout. Les petits, les coquilles, les crottes. Et les dents : sous les arbres où mangent les grands long-cous à tête ronde, le sol en est couvert.",
          "Des dents larges, en forme de petites cuillères. Fraîches, en plus, pas vieilles et usées. Hadu dit qu'ils les perdent parce qu'ils vieillissent.",
          "Mais j'en ai vu des jeunes en perdre aussi. Apprivoise-m'en un aux Warm Sands, et on regardera.",
        ],
        accepted:
          "Ceux à tête ronde descendent aux Warm Sands, près des nids. Ils ne sont pas nombreux ; prends patience.",
        summary:
          "Pell trouve sans cesse des dents fraîches en forme de cuillère sous les arbres où mangent les long-cous à tête ronde. Apprivoise un Camarasaurus aux Warm Sands, dans les Longneck Plains, et amène-le à Pell.",
        reminder: "Un long-cou à tête ronde, des Warm Sands.",
        complete: [
          "Soulève-lui la lèvre. ...Là. Une nouvelle dent qui monte sous l'ancienne, et qui pousse déjà. Et sous celle-là, une autre, plus petite.",
          "Ils mâchent des branches toute la journée, et les dents s'usent vite. Alors chacune tombe, et la suivante est prête. J'ai compté les dents sous un arbre : toutes les dents de sa bouche, neuves environ toutes les deux lunes.",
          "Alors ils ne vieillissent pas. Ils mangent, c'est tout. Je mets ça dans le compte aussi.",
        ],
      },
    },
  },
  {
    id: "two-legs-or-four",
    giverId: "hadu",
    turnInId: "hadu",
    requires: ["counting-heads"],
    level: 18,
    objectives: [
      {
        kind: "catch",
        speciesId: "camptosaurus",
        mapId: "longneck-plains",
        count: 1,
      },
    ],
    reward: {
      xp: 900,
      money: 250,
      items: {
        "fern-salve": 2,
      },
    },
    text: {
      en: {
        title: "Two Legs or Four",
        offer: [
          "While you were counting, I was listening. Under the long-necks' hum there's another sound in the ground. Lighter. It changes as you listen.",
          "It's the beaked grazers that walk with the herd. When they eat, the ground says four feet. When something frightens them, it says two.",
          "I've listened to them all my life and never once seen it with my own eyes. Tame me one, and show me.",
        ],
        accepted:
          "They keep close to the herd, all over the plains. Come at them slowly, then fast.",
        summary:
          "Hadu hears the beaked grazers that walk with the herd go from four feet to two when they are frightened. Tame a Camptosaurus in the Longneck Plains and bring it to Hadu at Drumstone.",
        reminder: "A beaked grazer, from among the herd.",
        complete: [
          "Look at its hands. The fingers are short and blunt, with flat nails like little hooves. Hands for standing on, not for holding.",
          "So it grazes on all fours, nose to the grass. Then it lifts its front end, and the back legs carry it away. The ground was telling the truth.",
          "All my life listening, and I only ever needed to look up.",
        ],
      },
      fr: {
        title: "Deux pattes ou quatre",
        offer: [
          "Pendant que tu comptais, moi j'écoutais. Sous le bourdonnement des long-cous, il y a un autre bruit dans le sol. Plus léger. Il change pendant qu'on l'écoute.",
          "Ce sont les brouteurs à bec qui marchent avec le troupeau. Quand ils mangent, le sol dit quatre pattes. Quand quelque chose les effraie, il dit deux.",
          "Je les écoute depuis toujours, et je ne l'ai jamais vu de mes yeux. Apprivoise-m'en un, et montre-moi.",
        ],
        accepted:
          "Ils restent près du troupeau, partout dans les plaines. Approche-les doucement, puis vite.",
        summary:
          "Hadu entend les brouteurs à bec qui suivent le troupeau passer de quatre pattes à deux quand ils ont peur. Apprivoise un Camptosaurus dans les Longneck Plains et amène-le à Hadu, à Drumstone.",
        reminder: "Un brouteur à bec, parmi le troupeau.",
        complete: [
          "Regarde ses mains. Les doigts sont courts et émoussés, avec des ongles plats comme de petits sabots. Des mains pour se tenir debout, pas pour attraper.",
          "Alors il broute à quatre pattes, le nez dans l'herbe. Puis il lève l'avant, et les pattes arrière l'emportent. Le sol disait vrai.",
          "Toute une vie à écouter, et il suffisait de lever les yeux.",
        ],
      },
    },
  },
];

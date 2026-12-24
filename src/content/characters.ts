import type { Localized } from "@/domain/shared/language";

/** Outfits a character can be drawn in; each has its own sprite sheet. */
export const CHARACTER_LOOKS = [
  "hunter",
  "elder",
  "warden",
  "fisher",
  "chief",
  "herder",
  "scout",
  "reedcutter",
  "huntress",
  "veteran",
  "stonereader",
  "apprentice",
  "tidereader",
  "welldigger",
  "nightfisher",
  "sandwarden",
  "beachcomber",
  "shellstringer",
  "herbalist",
  "knapper",
  "speaker",
  "rootkeeper",
  "trader",
  "weaver",
  "resintapper",
  "springkeeper",
  "nestwarden",
  "leafcutter",
  "minekeeper",
  "furcloak",
  "piper",
] as const;
export type CharacterLook = (typeof CHARACTER_LOOKS)[number];

export interface CharacterText {
  readonly name: string;
  /** What they say when they have nothing about quests to tell. */
  readonly idle: string;
}

export interface CharacterContent {
  readonly id: string;
  readonly look: CharacterLook;
  readonly text: Localized<CharacterText>;
}

export const CHARACTERS = [
  {
    id: "tavo",
    look: "hunter",
    text: {
      en: { name: "Tavo", idle: "Nothing gets past this gate while I'm on watch." },
      fr: { name: "Tavo", idle: "Rien ne franchit cette porte quand je monte la garde." },
    },
  },
  {
    id: "ysa",
    look: "elder",
    text: {
      en: { name: "Elder Ysa", idle: "Read the ground, little one. It never lies." },
      fr: { name: "L'ancienne Ysa", idle: "Lis le sol, petit. Il ne ment jamais." },
    },
  },
  {
    id: "ossa",
    look: "warden",
    text: {
      en: {
        name: "Warden Ossa",
        idle: "Every trail in the fen leads past this fire. Lately, nobody walks them.",
      },
      fr: {
        name: "La gardienne Ossa",
        idle: "Tous les sentiers du marais passent par ce feu. Ces temps-ci, personne ne les emprunte.",
      },
    },
  },
  {
    id: "ketu",
    look: "fisher",
    text: {
      en: {
        name: "Ketu",
        idle: "The tide brings something new every morning. Mostly seaweed.",
      },
      fr: {
        name: "Ketu",
        idle: "La marée apporte du nouveau chaque matin. Surtout des algues.",
      },
    },
  },
  {
    id: "varga",
    look: "chief",
    text: {
      en: {
        name: "Chieftain Varga",
        idle: "Redcrag feeds those who hunt. Everyone else, sit downwind.",
      },
      fr: {
        name: "La cheffe Varga",
        idle: "Redcrag nourrit ceux qui chassent. Les autres, asseyez-vous sous le vent.",
      },
    },
  },
  {
    id: "hadu",
    look: "herder",
    text: {
      en: {
        name: "Herd-keeper Hadu",
        idle: "Listen. When the ground hums like that, the herd is calm.",
      },
      fr: {
        name: "Hadu, gardien des troupeaux",
        idle: "Écoute. Quand le sol vibre comme ça, le troupeau est calme.",
      },
    },
  },
  {
    id: "ilka",
    look: "scout",
    text: {
      en: {
        name: "Ilka the Watcher",
        idle: "From up here you can see three days' walk in every direction. Nothing moves that I don't see.",
      },
      fr: {
        name: "Ilka la guetteuse",
        idle: "D'ici, on voit à trois jours de marche dans toutes les directions. Rien ne bouge sans que je le voie.",
      },
    },
  },
  {
    id: "brann",
    look: "resintapper",
    text: {
      en: {
        name: "Brann",
        idle: "Amber's easy to find up here. You just have to climb higher than anyone sensible.",
      },
      fr: {
        name: "Brann",
        idle: "L'ambre, c'est facile à trouver ici. Il suffit de grimper plus haut que n'importe qui de raisonnable.",
      },
    },
  },
  {
    id: "ren",
    look: "reedcutter",
    text: {
      en: {
        name: "Ren",
        idle: "Mm? I wasn't asleep. I was listening to the reeds. With my eyes shut.",
      },
      fr: {
        name: "Ren",
        idle: "Hein ? Je ne dormais pas. J'écoutais les roseaux. Les yeux fermés.",
      },
    },
  },
  {
    id: "sefa",
    look: "huntress",
    text: {
      en: {
        name: "Sefa",
        idle: "This share is spoken for. Go and hunt your own.",
      },
      fr: {
        name: "Sefa",
        idle: "Cette part est déjà prise. Va chasser la tienne.",
      },
    },
  },
  {
    id: "kell",
    look: "veteran",
    text: {
      en: {
        name: "Old Kell",
        idle: "From this ledge I can see every trail in the canyon. My legs can't walk them any more, but my eyes still can.",
      },
      fr: {
        name: "Le vieux Kell",
        idle: "De ce rebord, je vois tous les sentiers du canyon. Mes jambes ne peuvent plus les parcourir, mais mes yeux, si.",
      },
    },
  },
  {
    id: "maren",
    look: "stonereader",
    text: {
      en: {
        name: "Maren the Stone-Reader",
        idle: "Split a stone along its grain and it opens like a book. Most pages are empty. Not all.",
      },
      fr: {
        name: "Maren, liseuse de pierres",
        idle: "Fends une pierre dans le sens du grain et elle s'ouvre comme un livre. La plupart des pages sont vides. Pas toutes.",
      },
    },
  },
  {
    id: "pell",
    look: "apprentice",
    text: {
      en: {
        name: "Pell",
        idle: "Hadu says a good keeper can count the herd with her eyes shut. I count with them open. Twice.",
      },
      fr: {
        name: "Pell",
        idle: "Hadu dit qu'une bonne gardienne sait compter le troupeau les yeux fermés. Moi, je compte les yeux ouverts. Deux fois.",
      },
    },
  },
  {
    id: "ondi",
    look: "tidereader",
    text: {
      en: {
        name: "Ondi the Tide-Reader",
        idle: "The sea breathes in, the sea breathes out. Lately it breathes out a little further every time.",
      },
      fr: {
        name: "Ondi, liseuse de marées",
        idle: "La mer inspire, la mer expire. Ces temps-ci, elle expire un peu plus loin à chaque fois.",
      },
    },
  },
  {
    id: "suli",
    look: "weaver",
    text: {
      en: {
        name: "Suli the trap-weaver",
        idle: "Every trap on Shellmound is mine. I weave the spikes to point inward, so what swims in can't swim out.",
      },
      fr: {
        name: "Suli, tresseuse de nasses",
        idle: "Toutes les nasses de Shellmound sont à moi. Je tresse les pointes vers l'intérieur : ce qui entre à la nage ne ressort pas.",
      },
    },
  },
  {
    id: "oru",
    look: "welldigger",
    text: {
      en: {
        name: "Oru the Well-Digger",
        idle: "Dig where the reeds stay green the longest. The river hasn't gone, it's only gone down.",
      },
      fr: {
        name: "Oru, le puisatier",
        idle: "Creuse là où les roseaux restent verts le plus longtemps. La rivière n'est pas partie, elle est seulement descendue.",
      },
    },
  },
  {
    id: "dess",
    look: "apprentice",
    text: {
      en: {
        name: "Dess",
        idle: "Oru finds the water. I dig down to it. The sand is cool at the bottom of a well, and it's the only cool place in the basin.",
      },
      fr: {
        name: "Dess",
        idle: "Oru trouve l'eau. Moi, je creuse jusqu'à elle. Au fond d'un puits, le sable est frais, et c'est le seul endroit frais du bassin.",
      },
    },
  },
  {
    id: "joro",
    look: "nightfisher",
    text: {
      en: {
        name: "Joro the Night-Fisher",
        idle: "We fish by torchlight and sleep through the day. Lately the days are as grey as the nights.",
      },
      fr: {
        name: "Joro, pêcheur de nuit",
        idle: "Nous pêchons à la lueur des torches et dormons le jour. Ces temps-ci, les jours sont aussi gris que les nuits.",
      },
    },
  },
  {
    id: "lusa",
    look: "sandwarden",
    text: {
      en: {
        name: "Lusa the Sand-Warden",
        idle: "One egg in ten from the turtles, and never one from the hunters' nest. That's our whole law, and it has fed us longer than anyone can count.",
      },
      fr: {
        name: "Lusa, gardienne des sables",
        idle: "Un œuf sur dix aux tortues, et jamais un seul au nid des chasseurs. C'est toute notre loi, et elle nous nourrit depuis plus longtemps que personne ne sait compter.",
      },
    },
  },
  {
    id: "tilo",
    look: "beachcomber",
    text: {
      en: {
        name: "Tilo",
        idle: "I can tell every creature on this beach by its call. Go on, pick one. I'll do it for you.",
      },
      fr: {
        name: "Tilo",
        idle: "Je reconnais chaque créature de cette plage à son cri. Vas-y, choisis-en une. Je te la fais.",
      },
    },
  },
  {
    id: "asi",
    look: "shellstringer",
    text: {
      en: {
        name: "Asi the Shell-Stringer",
        idle: "Every spiral on my strings came out of a rock. Grind off the stone and they shine like the inside of a wave.",
      },
      fr: {
        name: "Asi, l'enfileuse de coquilles",
        idle: "Chaque spirale de mes colliers est sortie d'une pierre. Ponce la roche et elles brillent comme l'intérieur d'une vague.",
      },
    },
  },
  {
    id: "nema",
    look: "herbalist",
    text: {
      en: {
        name: "Nema",
        idle: "Smell that? Fern, resin, smoke. That's what a healer's hut should smell like.",
      },
      fr: {
        name: "Nema",
        idle: "Tu sens ? Fougère, résine, fumée. C'est l'odeur que doit avoir la hutte d'une guérisseuse.",
      },
    },
  },
  {
    id: "oskel",
    look: "knapper",
    text: {
      en: {
        name: "Oskel",
        idle: "Strike too hard and the stone breaks wrong. Strike too soft and it laughs at you.",
      },
      fr: {
        name: "Oskel",
        idle: "Frappe trop fort et la pierre casse de travers. Trop doucement, et elle se moque de toi.",
      },
    },
  },
  {
    id: "tova",
    look: "minekeeper",
    text: {
      en: {
        name: "Tova",
        idle: "Every mesa's flint rings its own note. Listen first, then strike.",
      },
      fr: {
        name: "Tova",
        idle: "Le silex de chaque mesa sonne sa propre note. Écoute d'abord, frappe ensuite.",
      },
    },
  },
  {
    id: "vado",
    look: "trader",
    text: {
      en: {
        name: "Vado",
        idle: "Hunters pay in hides, miners in flint, travellers in shells. I take all three.",
      },
      fr: {
        name: "Vado",
        idle: "Les chasseurs paient en peaux, les mineurs en silex, les voyageurs en coquillages. Je prends les trois.",
      },
    },
  },
  {
    id: "tarn",
    look: "hunter",
    text: {
      en: {
        name: "Tarn",
        idle: "Nobody goes into the smoke. Varga's orders, and good ones: I've heard it breathing.",
      },
      fr: {
        name: "Tarn",
        idle: "Personne n'entre dans la fumée. Ordre de Varga, et un bon : je l'ai entendue respirer.",
      },
    },
  },
  {
    id: "abri",
    look: "speaker",
    text: {
      en: {
        name: "Speaker Abri",
        idle: "Everyone who comes out of the smoke is welcome at our fire. Hardly anyone does.",
      },
      fr: {
        name: "Abri, la porte-parole",
        idle: "Tous ceux qui sortent de la fumée sont les bienvenus à notre feu. Presque personne n'en sort.",
      },
    },
  },
  {
    id: "tesh",
    look: "welldigger",
    text: {
      en: {
        name: "Tesh the digger",
        idle: "Every fall of ash lays a floor. Dig down and you walk back through the years.",
      },
      fr: {
        name: "Tesh la fouilleuse",
        idle: "Chaque chute de cendre pose un sol. Creuse, et tu remontes les années à pied.",
      },
    },
  },
  {
    id: "pahi",
    look: "trader",
    text: {
      en: {
        name: "Pahi the trader",
        idle: "Salt from the shore, salve from the fens, lures from anywhere. What do you need?",
      },
      fr: {
        name: "Pahi le marchand",
        idle: "Du sel de la côte, des baumes des marais, des leurres de partout. Qu'est-ce qu'il te faut ?",
      },
    },
  },
  {
    id: "ebba",
    look: "herder",
    text: {
      en: {
        name: "Herd-singer Ebba",
        idle: "We go where the long-necks go. They know where the water is, and we know their songs.",
      },
      fr: {
        name: "Ebba, la chanteuse de troupeau",
        idle: "Nous allons où vont les longs-cous. Ils savent où est l'eau, et nous savons leurs chants.",
      },
    },
  },
  {
    id: "sira",
    look: "weaver",
    text: {
      en: {
        name: "Sira",
        idle: "Every water skin in Redfold is full of dust. Out at the holes it's all mud and tusks now.",
      },
      fr: {
        name: "Sira",
        idle: "Toutes les outres de Redfold sont pleines de poussière. Là-bas, aux points d'eau, il n'y a plus que de la boue et des défenses.",
      },
    },
  },
  {
    id: "kiri",
    look: "reedcutter",
    text: {
      en: {
        name: "Kiri the rain-watcher",
        idle: "One notch for every day without rain. The post has never been this full.",
      },
      fr: {
        name: "Kiri, qui guette la pluie",
        idle: "Une entaille pour chaque jour sans pluie. Le poteau n'a jamais été aussi plein.",
      },
    },
  },
  {
    id: "ubo",
    look: "fisher",
    text: {
      en: {
        name: "Ubo",
        idle: "The fish have gone down into the mud to wait for the rain. I fish with a digging stick now.",
      },
      fr: {
        name: "Ubo",
        idle: "Les poissons sont descendus dans la boue attendre la pluie. Maintenant, je pêche avec un bâton à fouir.",
      },
    },
  },
  {
    id: "pesa",
    look: "shellstringer",
    text: {
      en: {
        name: "Pesa the reef-gatherer",
        idle: "At low tide the beds come up out of the water, and we go down the ladders with our baskets.",
      },
      fr: {
        name: "Pesa, qui cueille le récif",
        idle: "À marée basse, les bancs sortent de l'eau, et nous descendons les échelles avec nos paniers.",
      },
    },
  },
  {
    id: "lomi",
    look: "nightfisher",
    text: {
      en: {
        name: "Lomi",
        idle: "Our grandparents lived on the beach. Then the sea came up a little every year, so we stood the houses on legs.",
      },
      fr: {
        name: "Lomi",
        idle: "Nos grands-parents vivaient sur la plage. Puis la mer est montée un peu chaque année, alors nous avons mis les maisons sur des pattes.",
      },
    },
  },
  {
    id: "garo",
    look: "hunter",
    text: {
      en: {
        name: "Garo the ash-tracker",
        idle: "Ash keeps a track better than mud. Every morning the fields tell me who walked them in the night.",
      },
      fr: {
        name: "Garo, pisteur des cendres",
        idle: "La cendre garde une trace mieux que la boue. Chaque matin, les champs me disent qui les a foulés pendant la nuit.",
      },
    },
  },
  {
    id: "yeli",
    look: "apprentice",
    text: {
      en: {
        name: "Yeli",
        idle: "Sabu lets me sit up with the spring at night. The old ones come to drink, and they don't mind me any more.",
      },
      fr: {
        name: "Yeli",
        idle: "Sabu me laisse veiller la source la nuit. Les vieilles bêtes viennent boire, et elles ne font plus attention à moi.",
      },
    },
  },
  {
    id: "wenna",
    look: "tidereader",
    text: {
      en: {
        name: "Wenna the tide-reader",
        idle: "Everything the world ocean is going to do, it does first a long way off. The swell brings the news.",
      },
      fr: {
        name: "Wenna, qui lit les marées",
        idle: "Tout ce que l'océan du monde va faire, il le fait d'abord très loin d'ici. La houle apporte la nouvelle.",
      },
    },
  },
  {
    id: "tuo",
    look: "nightfisher",
    text: {
      en: {
        name: "Tuo",
        idle: "At the lowest tides the reef comes up out of the sea, bar after bar. My grandfather walked it to the second heap and turned back. The sea comes in faster than you can run.",
      },
      fr: {
        name: "Tuo",
        idle: "Aux plus basses marées, le récif sort de la mer, une barre après l'autre. Mon grand-père l'a suivi jusqu'au deuxième tas, puis il a fait demi-tour. La mer remonte plus vite qu'on ne court.",
      },
    },
  },
  {
    id: "haru",
    look: "fisher",
    text: {
      en: {
        name: "Haru",
        idle: "Two huts, one fire, and the best fish on the whole coast. Nobody's ever come to Chalkmouth from the sea side before. Mind you, nobody's ever come much at all.",
      },
      fr: {
        name: "Haru",
        idle: "Deux huttes, un feu, et le meilleur poisson de toute la côte. Personne n'était jamais venu à Chalkmouth par la mer. Remarque, il ne vient pas grand monde par ailleurs non plus.",
      },
    },
  },
  {
    id: "ama",
    look: "beachcomber",
    text: {
      en: {
        name: "Ama",
        idle: "Every storm, the cliff lets go of something. Last winter it was a fish as long as a boat. I keep the bones under Haru's hut. He pretends not to know.",
      },
      fr: {
        name: "Ama",
        idle: "À chaque tempête, la falaise lâche quelque chose. L'hiver dernier, c'était un poisson aussi long qu'une barque. Je garde les os sous la hutte de Haru. Il fait semblant de ne pas savoir.",
      },
    },
  },
  {
    id: "onni",
    look: "speaker",
    text: {
      en: {
        name: "Speaker Onni",
        idle: "The tree was flowering when my grandmother's grandmother was a girl, and it will be flowering when your grandchildren are old. Sit with it a while.",
      },
      fr: {
        name: "Onni, la Parole",
        idle: "L'arbre fleurissait quand la grand-mère de ma grand-mère était petite, et il fleurira encore quand tes petits-enfants seront vieux. Assieds-toi un moment avec lui.",
      },
    },
  },
  {
    id: "sela",
    look: "trader",
    text: {
      en: {
        name: "Sela the trader",
        idle: "Cones from the forest, salt from the coast, amber from the wood. Everything that goes up or down the river stops at Firstbloom.",
      },
      fr: {
        name: "Sela, la marchande",
        idle: "Des cônes de la forêt, du sel de la côte, de l'ambre du bois. Tout ce qui monte ou descend la rivière s'arrête à Firstbloom.",
      },
    },
  },
  {
    id: "tama",
    look: "knapper",
    text: {
      en: {
        name: "Tama the carver",
        idle: "Wood remembers how you cut it. So does stone. People, less so.",
      },
      fr: {
        name: "Tama, le sculpteur",
        idle: "Le bois se souvient de la façon dont on l'a taillé. La pierre aussi. Les gens, beaucoup moins.",
      },
    },
  },
  {
    id: "rena",
    look: "huntress",
    text: {
      en: {
        name: "Rena",
        idle: "East of the gate the wood gets thick, and what hunts in it hunts in threes.",
      },
      fr: {
        name: "Rena",
        idle: "À l'est de la porte, le bois s'épaissit, et ce qui y chasse chasse par trois.",
      },
    },
  },
  {
    id: "kobi",
    look: "reedcutter",
    text: {
      en: {
        name: "Kobi",
        idle: "I pole the raft down to Chalkmouth with cones and back up with fish. The river does half the work, one way.",
      },
      fr: {
        name: "Kobi",
        idle: "Je descends le radeau jusqu'à Chalkmouth avec des cônes et je remonte avec du poisson. La rivière fait la moitié du travail, dans un sens.",
      },
    },
  },
  {
    id: "mabe",
    look: "herder",
    text: {
      en: {
        name: "Mabe",
        idle: "The grazers in the glade know me. They let me walk among them, as long as I keep away from the calves.",
      },
      fr: {
        name: "Mabe",
        idle: "Les brouteurs de la clairière me connaissent. Ils me laissent marcher parmi eux, tant que je ne m'approche pas des petits.",
      },
    },
  },
  {
    id: "pip",
    look: "scout",
    text: {
      en: {
        name: "Pip",
        idle: "I climb the tallest trees in the canopy. You see things up there that nobody believes.",
      },
      fr: {
        name: "Pip",
        idle: "Je grimpe aux plus grands arbres de la canopée. On voit des choses, là-haut, que personne ne croit.",
      },
    },
  },
  {
    id: "hesk",
    look: "elder",
    text: {
      en: {
        name: "Hesk the hearth-keeper",
        idle: "When the sun goes down behind those mountains in autumn, it doesn't come up again for weeks. This fire is the only sunrise we get.",
      },
      fr: {
        name: "Hesk, gardienne du foyer",
        idle: "Quand le soleil passe derrière ces montagnes en automne, il ne se relève pas avant des semaines. Ce feu, c'est le seul lever de soleil qu'on ait.",
      },
    },
  },
  {
    id: "taavi",
    look: "veteran",
    text: {
      en: {
        name: "Taavi",
        idle: "I've hunted these pines through forty long nights. You learn to listen, because there's nothing to see.",
      },
      fr: {
        name: "Taavi",
        idle: "J'ai chassé dans ces pins pendant quarante longues nuits. On apprend à écouter, parce qu'il n'y a rien à voir.",
      },
    },
  },
  {
    id: "lumi",
    look: "weaver",
    text: {
      en: {
        name: "Lumi",
        idle: "I'm weaving a blanket from duckbill down. Well, from moss. The duckbills won't give me any down.",
      },
      fr: {
        name: "Lumi",
        idle: "Je tisse une couverture en duvet de bec-de-canard. Enfin, en mousse. Les becs-de-canard ne veulent pas me donner de duvet.",
      },
    },
  },
  {
    id: "brisa",
    look: "chief",
    text: {
      en: {
        name: "Brisa of Hornwatch",
        idle: "From the rise you can see every herd on the plain, and every herd can see you. That's the bargain, out here.",
      },
      fr: {
        name: "Brisa de Hornwatch",
        idle: "Depuis la butte, on voit chaque troupeau de la plaine, et chaque troupeau te voit. C'est le marché, par ici.",
      },
    },
  },
  {
    id: "oddo",
    look: "warden",
    text: {
      en: { name: "Oddo", idle: "I keep the south gate. Mostly I keep it from being butted down." },
      fr: {
        name: "Oddo",
        idle: "Je garde la porte sud. Surtout, je l'empêche de se faire défoncer à coups de tête.",
      },
    },
  },
  {
    id: "tor",
    look: "hunter",
    text: {
      en: {
        name: "Tor",
        idle: "Nobody hunts the club-tails. You only hunt something you can get close to.",
      },
      fr: {
        name: "Tor",
        idle: "Personne ne chasse les queues-à-massue. On ne chasse que ce dont on peut s'approcher.",
      },
    },
  },
  {
    id: "wren",
    look: "apprentice",
    text: {
      en: {
        name: "Wren",
        idle: "I count horns. Three on the big ones, one on the frilly ones and lots on their frills. I'm up to four thousand.",
      },
      fr: {
        name: "Wren",
        idle: "Je compte les cornes. Trois sur les gros, une sur ceux à collerette, et plein sur leurs collerettes. J'en suis à quatre mille.",
      },
    },
  },
  {
    id: "yara",
    look: "stonereader",
    text: {
      en: {
        name: "Yara the egg-reader",
        idle: "An egg tells you who laid it, if you know how to read the shell. Thick or thin, round or long, rough or smooth. I've read them all my life.",
      },
      fr: {
        name: "Yara la liseuse d'œufs",
        idle: "Un œuf te dit qui l'a pondu, si tu sais lire la coquille. Épaisse ou fine, ronde ou longue, rugueuse ou lisse. Je les lis depuis toujours.",
      },
    },
  },
  {
    id: "zeki",
    look: "welldigger",
    text: {
      en: {
        name: "Zeki",
        idle: "Dig a well out here and you find more bones than water. I've stopped complaining. The bones are more interesting.",
      },
      fr: {
        name: "Zeki",
        idle: "Creuse un puits par ici et tu trouves plus d'os que d'eau. J'ai arrêté de me plaindre. Les os sont plus intéressants.",
      },
    },
  },
  {
    id: "nuri",
    look: "springkeeper",
    text: {
      en: {
        name: "Nuri",
        idle: "I carry the water up from the oasis. Or I did, until the big one with the hands moved in.",
      },
      fr: {
        name: "Nuri",
        idle: "Je monte l'eau de l'oasis. Enfin, je la montais, avant que le gros aux mains ne s'y installe.",
      },
    },
  },
  {
    id: "ilo",
    look: "apprentice",
    text: {
      en: {
        name: "Ilo",
        idle: "When the sun goes down the cliffs turn red, then orange, then red again, like a fire. That's why it's called the Flaming Cliffs. I named it. Well, my grandmother did.",
      },
      fr: {
        name: "Ilo",
        idle: "Quand le soleil se couche, les falaises deviennent rouges, puis orange, puis rouges encore, comme un feu. C'est pour ça qu'on dit les Flaming Cliffs. C'est moi qui les ai nommées. Enfin, ma grand-mère.",
      },
    },
  },
  {
    id: "oren",
    look: "reedcutter",
    text: {
      en: {
        name: "Oren the ferryman",
        idle: "Every raft in this bridge is reeds, bound and dried and bound again. The river takes one a month. I make one a month. That's the job.",
      },
      fr: {
        name: "Oren le passeur",
        idle: "Chaque radeau de ce pont est fait de roseaux, liés, séchés et liés encore. Le fleuve en emporte un par mois. J'en fais un par mois. C'est ça, le métier.",
      },
    },
  },
  {
    id: "mira",
    look: "huntress",
    text: {
      en: {
        name: "Mira",
        idle: "Too many hunters on this river, and not enough to hunt. Nobody can work out how they all eat.",
      },
      fr: {
        name: "Mira",
        idle: "Trop de chasseurs sur ce fleuve, et pas assez de gibier. Personne ne comprend comment ils mangent tous.",
      },
    },
  },
  {
    id: "sula",
    look: "fisher",
    text: {
      en: {
        name: "Sula",
        idle: "I fish from the rafts. So does something else, with a sail on its back. It's better at it than me.",
      },
      fr: {
        name: "Sula",
        idle: "Je pêche depuis les radeaux. Quelque chose d'autre aussi, avec une voile sur le dos. Il est meilleur que moi.",
      },
    },
  },
  {
    id: "pim",
    look: "apprentice",
    text: {
      en: {
        name: "Pim",
        idle: "If you put your ear to the water in the morning you can hear the crested ones honking all the way from the reed beds.",
      },
      fr: {
        name: "Pim",
        idle: "Si tu colles l'oreille à l'eau le matin, tu entends les crêtes cancaner depuis les roselières.",
      },
    },
  },
  {
    id: "aska",
    look: "elder",
    text: {
      en: {
        name: "Aska of Stonestep",
        idle: "We don't herd them and we don't hunt them. We walk beside them, a little way off, and pick up what they leave. Stones, mostly.",
      },
      fr: {
        name: "Aska de Stonestep",
        idle: "On ne les mène pas et on ne les chasse pas. On marche à côté d'eux, à bonne distance, et on ramasse ce qu'ils laissent. Des pierres, surtout.",
      },
    },
  },
  {
    id: "kai",
    look: "hunter",
    text: {
      en: {
        name: "Kai",
        idle: "Out here you learn to tell a hunter by its walk. The horned ones out on the flats run like they mean it.",
      },
      fr: {
        name: "Kai",
        idle: "Ici, on apprend à reconnaître un chasseur à sa démarche. Les cornus des plaines courent comme s'ils le pensaient vraiment.",
      },
    },
  },
  {
    id: "ume",
    look: "nestwarden",
    text: {
      en: {
        name: "Ume",
        idle: "Every year they come back to the same flats and lay in the same rows. Thousands of eggs. I count the ones that hatch.",
      },
      fr: {
        name: "Ume",
        idle: "Chaque année, ils reviennent sur les mêmes plaines et pondent dans les mêmes rangées. Des milliers d'œufs. Je compte ceux qui éclosent.",
      },
    },
  },
  {
    id: "olu",
    look: "scout",
    text: {
      en: {
        name: "Olu",
        idle: "I climbed the mesa to see the end of the plains. There isn't one. It just goes red, then blue, then sky.",
      },
      fr: {
        name: "Olu",
        idle: "J'ai grimpé sur la mesa pour voir le bout des plaines. Il n'y en a pas. Ça devient rouge, puis bleu, puis ciel.",
      },
    },
  },
  {
    id: "imke",
    look: "beachcomber",
    text: {
      en: {
        name: "Imke",
        idle: "The beach below is the best in the world for driftwood. Whole trees, from lands nobody has ever seen.",
      },
      fr: {
        name: "Imke",
        idle: "La plage d'en bas est la meilleure du monde pour le bois flotté. Des arbres entiers, venus de terres que personne n'a jamais vues.",
      },
    },
  },
  {
    id: "sabu",
    look: "springkeeper",
    text: {
      en: {
        name: "Sabu the spring-keeper",
        idle: "The water comes up warm from under the sand, the same as it did for my mother's mother. Out here, that's the only news that matters.",
      },
      fr: {
        name: "Sabu, gardien de la source",
        idle: "L'eau remonte chaude de sous le sable, comme pour la mère de ma mère. Ici, c'est la seule nouvelle qui compte.",
      },
    },
  },
  {
    id: "teru",
    look: "nestwarden",
    text: {
      en: {
        name: "Teru the nest-warden",
        idle: "The giants were laying on these slopes before anyone thought to paint them. All we do is keep the count.",
      },
      fr: {
        name: "Teru, gardienne des nids",
        idle: "Les géants pondaient sur ces pentes bien avant que quiconque pense à les peindre. Nous, on ne fait que tenir le compte.",
      },
    },
  },
  {
    id: "nilo",
    look: "apprentice",
    text: {
      en: {
        name: "Nilo",
        idle: "Teru says I'm too young to sit up with the nests. So I watch the leaf-gliders instead. They fall the wrong way.",
      },
      fr: {
        name: "Nilo",
        idle: "Teru dit que je suis trop jeune pour veiller les nids. Alors je regarde les planeurs-feuilles. Ils tombent dans le mauvais sens.",
      },
    },
  },
  {
    id: "odo",
    look: "leafcutter",
    text: {
      en: {
        name: "Odo the leaf-cutter",
        idle: "A herd-singer with a sore throat is no use to anyone. That's what the forkfern is for.",
      },
      fr: {
        name: "Odo, coupeur de feuilles",
        idle: "Un chanteur de troupeau qui a mal à la gorge ne sert à rien. C'est à ça que sert la fourchefougère.",
      },
    },
  },
  {
    id: "tamu",
    look: "speaker",
    text: {
      en: {
        name: "Speaker Tamu",
        idle: "Every family in the Hollow has a seat by our fire. Even yours, cave-dweller.",
      },
      fr: {
        name: "Tamu, la Porte-parole",
        idle: "Chaque famille du Creux a sa place près de notre feu. Même la tienne, habitant des grottes.",
      },
    },
  },
  {
    id: "orra",
    look: "rootkeeper",
    text: {
      en: {
        name: "Orra the Root-Healer",
        idle: "A leaf heals a scratch. A root heals a fever. Knowing which root takes a lifetime.",
      },
      fr: {
        name: "Orra, guérisseuse des racines",
        idle: "Une feuille soigne une égratignure. Une racine soigne une fièvre. Savoir laquelle prend une vie entière.",
      },
    },
  },
  {
    id: "ivi",
    look: "rootkeeper",
    text: {
      en: {
        name: "Ivi the bloom-keeper",
        idle: "Each flower on the tree opens for one night only. I've watched them open for sixty years, and I still sit up for it.",
      },
      fr: {
        name: "Ivi, gardienne des fleurs",
        idle: "Chaque fleur de l'arbre ne s'ouvre qu'une seule nuit. Je les regarde s'ouvrir depuis soixante ans, et je veille encore pour ça.",
      },
    },
  },
  {
    id: "duna",
    look: "trader",
    text: {
      en: {
        name: "Duna",
        idle: "Nuts from the terraces, flint from the badlands, salves from Orra. Everything has a price.",
      },
      fr: {
        name: "Duna",
        idle: "Des noix des terrasses, du silex des terres rouges, des onguents d'Orra. Tout a un prix.",
      },
    },
  },
  {
    id: "vesa",
    look: "weaver",
    text: {
      en: {
        name: "Vesa the Weaver",
        idle: "Each mat I weave is a map. This one is the river; that one, the trail to Mirefen.",
      },
      fr: {
        name: "Vesa la tisserande",
        idle: "Chaque natte que je tisse est une carte. Celle-ci, c'est la rivière ; celle-là, le sentier de Mirefen.",
      },
    },
  },
  {
    id: "hanno",
    look: "veteran",
    text: {
      en: {
        name: "Hanno",
        idle: "I carve a mark for every creature that sleeps by this fire. The post is nearly full.",
      },
      fr: {
        name: "Hanno",
        idle: "Je grave une marque pour chaque créature qui dort près de ce feu. Le poteau est presque plein.",
      },
    },
  },
  {
    id: "miro",
    look: "apprentice",
    text: {
      en: {
        name: "Miro",
        idle: "Ysa says I'll read the ground before I'm grown. Hanno says I'll fall out of the great tree first.",
      },
      fr: {
        name: "Miro",
        idle: "Ysa dit que je saurai lire le sol avant d'être grand. Hanno dit que je tomberai du grand arbre avant.",
      },
    },
  },
  {
    id: "kesh",
    look: "resintapper",
    text: {
      en: {
        name: "Kesh the Resin-Tapper",
        idle: "Cut the bark at dawn, collect at dusk. The conifers give what they can spare.",
      },
      fr: {
        name: "Kesh, saigneur de résine",
        idle: "On entaille l'écorce à l'aube, on récolte au crépuscule. Les conifères donnent ce qu'ils peuvent.",
      },
    },
  },
  {
    id: "lio",
    look: "scout",
    text: {
      en: {
        name: "Lio",
        idle: "The spring never freezes and never dries. Sapwell drinks from it, and so does the whole Hollow.",
      },
      fr: {
        name: "Lio",
        idle: "La source ne gèle jamais et ne tarit jamais. Sapwell y boit, et tout le Creux avec.",
      },
    },
  },
  {
    id: "bero",
    look: "minekeeper",
    text: {
      en: {
        name: "Bero",
        idle: "Below the line, thirty years of bones. Above it, ferns. I keep looking anyway.",
      },
      fr: {
        name: "Bero",
        idle: "Sous la ligne, trente ans d'os. Au-dessus, des fougères. Je continue à chercher quand même.",
      },
    },
  },
  {
    id: "noor",
    look: "elder",
    text: {
      en: {
        name: "Noor of Peatlight",
        idle: "It rains, it steams, it rains. You stop noticing. Your boots don't.",
      },
      fr: {
        name: "Noor de Peatlight",
        idle: "Il pleut, ça fume, il pleut. On finit par ne plus y penser. Tes bottes, si.",
      },
    },
  },
  {
    id: "fenn",
    look: "reedcutter",
    text: {
      en: {
        name: "Fenn the peat-cutter",
        idle: "Peat's only old swamp. You burn it, and last century's summer comes out.",
      },
      fr: {
        name: "Fenn, coupeur de tourbe",
        idle: "La tourbe, ce n'est que du vieux marais. Tu la brûles, et il en sort un été du temps de nos anciens.",
      },
    },
  },
  {
    id: "cass",
    look: "beachcomber",
    text: {
      en: {
        name: "Cass",
        idle: "The sea keeps nothing for long. It all comes to me in the end, one bone at a time.",
      },
      fr: {
        name: "Cass",
        idle: "La mer ne garde rien longtemps. Tout finit par venir à moi, un os à la fois.",
      },
    },
  },
  {
    id: "halla",
    look: "chief",
    text: {
      en: {
        name: "Halla of Tallgate",
        idle: "Build the gate for the tallest thing that might come through it. Then add a hand.",
      },
      fr: {
        name: "Halla de Tallgate",
        idle: "Bâtis ta porte pour la plus grande bête qui puisse y passer. Puis ajoute une main.",
      },
    },
  },
  {
    id: "dov",
    look: "trader",
    text: {
      en: {
        name: "Dov the trader",
        idle: "Everything here came a long way, and so did you. Have a look.",
      },
      fr: {
        name: "Dov le marchand",
        idle: "Tout ce que j'ai vient de loin, et toi aussi. Jette un œil.",
      },
    },
  },
  {
    id: "joss",
    look: "veteran",
    text: {
      en: {
        name: "Joss",
        idle: "East gate. Eleven years. Nothing to report, which is how I like it.",
      },
      fr: {
        name: "Joss",
        idle: "Porte est. Onze ans. Rien à signaler, et c'est très bien comme ça.",
      },
    },
  },
  {
    id: "iben",
    look: "apprentice",
    text: {
      en: { name: "Iben", idle: "I know every hole in the bank. Some of them are somebody's." },
      fr: {
        name: "Iben",
        idle: "Je connais tous les trous de la berge. Il y en a qui sont à quelqu'un.",
      },
    },
  },
  {
    id: "anouk",
    look: "furcloak",
    text: {
      en: {
        name: "Anouk of Bonehall",
        idle: "Listen. Hear it creak? That's the ice saying good evening.",
      },
      fr: {
        name: "Anouk de Bonehall",
        idle: "Écoute. Tu l'entends grincer ? C'est la glace qui dit bonsoir.",
      },
    },
  },
  {
    id: "vigg",
    look: "furcloak",
    text: {
      en: {
        name: "Vigg",
        idle: "Two things keep you alive up here. A fire, and somebody to sit at it with.",
      },
      fr: {
        name: "Vigg",
        idle: "Deux choses te gardent en vie, ici. Un feu, et quelqu'un avec qui s'y asseoir.",
      },
    },
  },
  {
    id: "etta",
    look: "apprentice",
    text: {
      en: { name: "Etta", idle: "You have to paint them moving. They never stood still for me." },
      fr: {
        name: "Etta",
        idle: "Il faut les peindre en mouvement. Ils ne sont jamais restés tranquilles pour moi.",
      },
    },
  },
  {
    id: "rusk",
    look: "minekeeper",
    text: {
      en: {
        name: "Rusk",
        idle: "I started digging for flint. Then the walls started looking back at me, and I couldn't stop.",
      },
      fr: {
        name: "Rusk",
        idle: "Au début, je creusais pour du silex. Puis les murs se sont mis à me regarder, et je n'ai plus pu m'arrêter.",
      },
    },
  },
  {
    id: "corin",
    look: "tidereader",
    text: {
      en: {
        name: "Corin of Stairfoot",
        idle: "Count the days down here. They're shorter. The world used to spin faster, and nobody told it to slow down.",
      },
      fr: {
        name: "Corin de Stairfoot",
        idle: "Compte les jours, ici. Ils sont plus courts. Le monde tournait plus vite, avant, et personne ne lui a demandé de ralentir.",
      },
    },
  },
  {
    id: "skerry",
    look: "nightfisher",
    text: {
      en: {
        name: "Skerry",
        idle: "I fish with my feet. If it tickles, it's supper. If it pinches, I run.",
      },
      fr: {
        name: "Skerry",
        idle: "Je pêche avec les pieds. Si ça chatouille, c'est le dîner. Si ça pince, je cours.",
      },
    },
  },
  {
    id: "marl",
    look: "chief",
    text: {
      en: {
        name: "Marl of Landfall",
        idle: "We built above the tide line. Lately I'm not sure the tide is all that comes up the beach.",
      },
      fr: {
        name: "Marl de Landfall",
        idle: "On a bâti au-dessus de la marée. Ces temps-ci, je me demande si la marée est la seule à remonter la plage.",
      },
    },
  },
  {
    id: "reva",
    look: "huntress",
    text: {
      en: { name: "Reva", idle: "Never dangle anything in red water that you'd like to keep." },
      fr: {
        name: "Reva",
        idle: "Ne laisse jamais pendre dans l'eau rouge quelque chose à quoi tu tiens.",
      },
    },
  },
  {
    id: "bram",
    look: "trader",
    text: {
      en: {
        name: "Bram the trader",
        idle: "Everything I sell, I carried down that stair on my back. Remember that when you look at the price.",
      },
      fr: {
        name: "Bram, qui tient l'étal",
        idle: "Tout ce que je vends, je l'ai descendu par cet escalier sur mon dos. Penses-y en regardant le prix.",
      },
    },
  },
  {
    id: "oona",
    look: "elder",
    text: {
      en: {
        name: "Oona of Hollowlog",
        idle: "No birds. That's what's wrong with the quiet here. It took me a year to work it out.",
      },
      fr: {
        name: "Oona de Hollowlog",
        idle: "Pas d'oiseaux. C'est ça qui cloche dans ce silence. J'ai mis un an à trouver.",
      },
    },
  },
  {
    id: "lorn",
    look: "scout",
    text: {
      en: {
        name: "Lorn",
        idle: "Breathe slowly. There's more in the air here than you're used to, and it makes you brave.",
      },
      fr: {
        name: "Lorn",
        idle: "Respire doucement. L'air est plus riche ici que chez toi, et ça rend téméraire.",
      },
    },
  },
  {
    id: "mary",
    look: "piper",
    text: {
      en: {
        name: "Mary",
        idle: "An air isn't over when you stop playing. It's over when something answers.",
      },
      fr: {
        name: "Mary",
        idle: "Un air n'est pas fini quand on s'arrête de jouer. Il est fini quand quelque chose répond.",
      },
    },
  },
] as const satisfies readonly CharacterContent[];

export type CharacterId = (typeof CHARACTERS)[number]["id"];

const byId: ReadonlyMap<string, CharacterContent> = new Map(
  CHARACTERS.map((character) => [character.id, character]),
);

export const findCharacter = (id: string): CharacterContent | undefined => byId.get(id);

export function getCharacter(id: string): CharacterContent {
  const character = byId.get(id);
  if (character === undefined) throw new Error(`Unknown character: ${id}`);
  return character;
}

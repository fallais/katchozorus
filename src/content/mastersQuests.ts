import type { QuestContent } from "./questContent";

/**
 * The last masters, in Laramidia, who take each trade from rank 20 to 30: Ivi keeps the flowering
 * tree at Firstbloom and teaches flowers after Orra's roots; Tama, Firstbloom's carver, wants rainbow
 * shell lifted whole out of the shale under the white cliffs; and Zeki at Duneholm, who digs more
 * bones than water, sets a digger to find out who laid the stone clutches in the cliffs.
 */
export const MASTERS_QUESTS: readonly QuestContent[] = [
  {
    id: "the-bloom-keepers-trial",
    giverId: "ivi",
    turnInId: "ivi",
    requires: ["the-root-healers-trial", "where-the-flowers-begin"],
    level: 64,
    objectives: [{ kind: "gather", itemId: "magnolia-petal", count: 3 }],
    reward: {
      xp: 7000,
      money: 1500,
      items: { "lily-root": 2 },
      mastery: { profession: "herbalism", upTo: 30 },
    },
    text: {
      en: {
        title: "The Bloom-Keeper's Trial",
        offer: [
          "Orra's hands. I'd know them anywhere: roots, roots, always roots.",
          "Here we have something the Hollow never had. Look up. That white cup on the branch isn't a leaf or a cone. It's a flower, and the seed grows inside it, wrapped up safe.",
          "Magnolias are in bloom in the meadow north of the gate. Bring me three petals, picked without a bruise. If your hands are ready, the beetles will let you.",
        ],
        accepted: "Pick from the open flowers only. And mind the beetles: they were there first.",
        summary:
          "Ivi, the bloom-keeper of Firstbloom, will teach the last ranks of herbalism to a healer who can pick a flower without bruising it. Gather three Magnolia Petals: magnolias grow in the Wealdwood and need Herbalism 20.",
        reminder: "Three magnolia petals, whole. The Flower Meadow is north of the gate.",
        complete: [
          "Not a bruise on them. Smell: that's what the beetles come for. They crawl in at night, eat a little of the dust, and carry the rest to the next flower.",
          "A flower trades with the creatures. Sweetness for carrying its dust, fruit for carrying its seeds. That's why there are so many kinds now, and more every year.",
          "Orra taught you leaves and roots. I'll teach you flowers, and the grass the giants spread in the south. There's nothing after that. Healing goes no further.",
        ],
      },
      fr: {
        title: "L'épreuve de la gardienne des fleurs",
        offer: [
          "Les mains d'Orra. Je les reconnaîtrais n'importe où : des racines, des racines, toujours des racines.",
          "Ici, on a quelque chose que le Creux n'a jamais eu. Lève les yeux. Cette coupe blanche sur la branche, ce n'est ni une feuille ni un cône. C'est une fleur, et la graine pousse dedans, bien à l'abri.",
          "Les magnolias sont en fleur dans la prairie au nord de la porte. Rapporte-moi trois pétales, cueillis sans une meurtrissure. Si tes mains sont prêtes, les scarabées te laisseront faire.",
        ],
        accepted:
          "Ne cueille que les fleurs ouvertes. Et fais attention aux scarabées : ils étaient là avant toi.",
        summary:
          "Ivi, la gardienne des fleurs de Firstbloom, enseigne les derniers rangs de l'herboristerie à qui sait cueillir une fleur sans la meurtrir. Récolte trois Pétales de magnolia : les magnolias poussent dans le Wealdwood et demandent Herboristerie 20.",
        reminder:
          "Trois pétales de magnolia, entiers. La prairie aux fleurs est au nord de la porte.",
        complete: [
          "Pas une meurtrissure. Sens-les : c'est pour ça que viennent les scarabées. Ils entrent la nuit, mangent un peu de la poussière et portent le reste à la fleur suivante.",
          "Une fleur fait commerce avec les bêtes. Du sucre pour porter sa poussière, des fruits pour porter ses graines. C'est pour ça qu'il y en a tant de sortes maintenant, et davantage chaque année.",
          "Orra t'a appris les feuilles et les racines. Moi, je vais t'apprendre les fleurs, et l'herbe que les géants répandent au sud. Après ça, il n'y a plus rien. La guérison ne va pas plus loin.",
        ],
      },
    },
  },
  {
    id: "the-rainbow-in-the-shale",
    giverId: "tama",
    turnInId: "tama",
    requires: ["the-oldest-seam", "where-the-flowers-begin"],
    level: 65,
    objectives: [{ kind: "gather", itemId: "ammolite", count: 2 }],
    reward: {
      xp: 7200,
      money: 1550,
      items: {},
      mastery: { profession: "mining", upTo: 30 },
    },
    text: {
      en: {
        title: "The Rainbow in the Shale",
        offer: [
          "Tova's mark is on your hands. She'll have made you cut flint until your fingers bled. Good. Then you can cut anything.",
          "Down at Chalkmouth, under the white cliffs, there's an older stone, dark and flaky. Sometimes the sea opens it, and there's a shell inside as wide as a shield, burning every colour at once.",
          "It breaks if you look at it wrong. Bring me two pieces whole, and I'll know your hands are ready.",
        ],
        accepted:
          "Don't strike it. Lift it along the layers, the way the shale wants to come apart.",
        summary:
          "Tama, Firstbloom's carver, will teach the last ranks of mining to someone who can lift a rainbow shell out of the shale without breaking it. Mine two Ammolite at the foot of the White Cliffs, on the Chalk Coast: it needs Mining 20.",
        reminder: "Two pieces of rainbow shell, whole. Under the White Cliffs, by Chalkmouth.",
        complete: [
          "Whole, both of them. Turn one in the light. Red, then green, then blue.",
          "Asi of Saltreef strings little stone spirals on a cord, doesn't she? These are their great cousins, from a sea that once lay where the downs are. Their shells were pearly inside, like a mussel's. The stone kept the shine and set it burning.",
          "You have patience in your hands now, as well as strength. There's nothing left I can teach you but to keep going. The old pines of the Longnight weep amber with feathers in it. Go and see.",
        ],
      },
      fr: {
        title: "L'arc-en-ciel dans le schiste",
        offer: [
          "Tu as la marque de Tova sur les mains. Elle a dû te faire tailler du silex jusqu'à ce que tes doigts saignent. Tant mieux. Alors tu peux tout tailler.",
          "En bas, à Chalkmouth, sous les falaises blanches, il y a une pierre plus vieille, sombre et feuilletée. Parfois la mer l'ouvre, et dedans il y a une coquille large comme un bouclier, qui brûle de toutes les couleurs à la fois.",
          "Elle se brise si on la regarde de travers. Rapporte-m'en deux morceaux entiers, et je saurai que tes mains sont prêtes.",
        ],
        accepted:
          "Ne la frappe pas. Soulève-la le long des couches, comme le schiste veut s'ouvrir.",
        summary:
          "Tama, le sculpteur de Firstbloom, enseigne les derniers rangs du minage à qui sait tirer une coquille arc-en-ciel du schiste sans la briser. Extrais deux Ammolites au pied des falaises blanches, sur la Chalk Coast : il faut Minage 20.",
        reminder:
          "Deux morceaux de coquille arc-en-ciel, entiers. Sous les falaises blanches, près de Chalkmouth.",
        complete: [
          "Entiers, tous les deux. Tourne-en un dans la lumière. Rouge, puis vert, puis bleu.",
          "Asi, à Saltreef, enfile de petites spirales de pierre sur une cordelette, non ? Celles-ci sont leurs grandes cousines, d'une mer qui s'étendait autrefois là où sont les collines. Leur coquille était nacrée dedans, comme celle d'une moule. La pierre a gardé l'éclat et l'a fait brûler.",
          "Tu as de la patience dans les mains maintenant, en plus de la force. Je n'ai plus rien à t'apprendre, sauf à continuer. Les vieux pins de la Longnight pleurent de l'ambre où sont prises des plumes. Va voir.",
        ],
      },
    },
  },
  {
    id: "the-thiefs-own-eggs",
    giverId: "zeki",
    turnInId: "zeki",
    requires: ["what-the-ash-covers", "the-egg-thief"],
    level: 74,
    objectives: [{ kind: "dig", speciesId: "oviraptor", count: 1 }],
    reward: {
      xp: 9200,
      money: 2050,
      items: { eggshell: 2 },
      mastery: { profession: "digging", upTo: 30 },
    },
    text: {
      en: {
        title: "The Thief's Own Eggs",
        offer: [
          "Yara reads eggs. I dig them up. We argue about which is harder. She's wrong.",
          "You've seen the stone clutches in the cliffs? Long eggs, laid in a ring, two by two. My grandfather said the egg thief never laid any of them. It only came to steal.",
          "Dig one out for me, with whatever is lying on it. Slowly. If Tesh taught you anything, you'll know when to stop scraping.",
        ],
        accepted: "Brush, don't scrape. The shell is thinner than it looks.",
        summary:
          "Zeki, Duneholm's well-digger, wants to know who laid the stone clutches in the cliffs. Dig an Oviraptor out of a stone clutch in the Flaming Cliffs (Digging 20), then go back to Zeki.",
        reminder: "A stone clutch in the cliffs, and whatever lies on it. Brush, don't scrape.",
        complete: [
          "There. Look in the cracked one, under the arms. No, closer.",
          "Little bones, curled up tight, with a beak no bigger than my fingernail. The same beak as the one lying on top. It never stole these eggs. They were its own, and it died keeping them.",
          "Grandfather would have hated that. Here: you dig better than I do now, and I've never told anyone that. Go and read the drowned herd's bank in the Longnight. It's the hardest stone there is to read.",
        ],
      },
      fr: {
        title: "Les propres œufs du voleur",
        offer: [
          "Yara lit les œufs. Moi, je les déterre. On se dispute pour savoir ce qui est le plus dur. Elle a tort.",
          "Tu as vu les couvées de pierre dans les falaises ? Des œufs longs, pondus en cercle, deux par deux. Mon grand-père disait que le voleur d'œufs n'en avait jamais pondu un seul. Qu'il venait seulement les voler.",
          "Déterres-en une pour moi, avec ce qui est couché dessus. Doucement. Si Tesh t'a appris quelque chose, tu sauras quand arrêter de gratter.",
        ],
        accepted: "Brosse, ne gratte pas. La coquille est plus fine qu'elle n'en a l'air.",
        summary:
          "Zeki, le puisatier de Duneholm, veut savoir qui a pondu les couvées de pierre des falaises. Déterre un Oviraptor d'une couvée de pierre dans les Flaming Cliffs (Fouille 20), puis retourne voir Zeki.",
        reminder:
          "Une couvée de pierre dans les falaises, et ce qui est couché dessus. Brosse, ne gratte pas.",
        complete: [
          "Là. Regarde dans celui qui est fendu, sous les bras. Non, plus près.",
          "Des petits os, roulés serré, avec un bec pas plus grand que mon ongle. Le même bec que celui qui est couché dessus. Il n'a jamais volé ces œufs. C'étaient les siens, et il est mort en les gardant.",
          "Grand-père aurait détesté ça. Tiens : tu creuses mieux que moi maintenant, et je ne l'ai jamais dit à personne. Va lire le talus du troupeau noyé, dans la Longnight. C'est la pierre la plus dure à lire qui soit.",
        ],
      },
    },
  },
];

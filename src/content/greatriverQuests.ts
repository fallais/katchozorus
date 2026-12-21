import type { QuestContent } from "./questContent";

/**
 * Reedraft's errands: a child who knocks on a crested duckbill to hear it ring, and the crocodile
 * that left round holes in the bones at the river bend, and a horn in the reeds that plays two notes.
 */
export const GREATRIVER_QUESTS: readonly QuestContent[] = [
  {
    id: "the-hollow-crest",
    giverId: "pim",
    turnInId: "pim",
    requires: ["the-ferry-at-reedraft"],
    level: 77,
    objectives: [{ kind: "catch", speciesId: "corythosaurus", mapId: "greatriver", count: 1 }],
    reward: { xp: 9800, money: 2200, items: { "lily-root-broth": 3 } },
    text: {
      en: {
        title: "The Hollow Crest",
        offer: [
          "The crested ones in the reed beds have a crest on their heads like half a plate, standing up. When they honk, the whole river hears it.",
          "Oren says the crest is solid. I say it's hollow, like a horn you blow. Catch one and let me knock on it.",
        ],
        accepted: "The reed beds, north-west, past the ford. Follow the honking.",
        summary:
          "Pim thinks a Corythosaurus's crest is hollow like a horn. Tame a Corythosaurus in Greatriver and bring it to Pim at Reedraft.",
        reminder: "A crested one from the reed beds. I want to knock on it.",
        complete: [
          "Knock, knock... it's hollow! It rings! The air goes up its nose, round inside the crest and back down, like the coils of a horn.",
          "That's why they're so loud. Each one sounds a bit different, too, so I bet they can tell each other apart from the other side of the river.",
          "Oren owes me a fish.",
        ],
      },
      fr: {
        title: "La crête creuse",
        offer: [
          "Les bêtes à crête des roselières ont sur la tête une crête comme une moitié d'assiette, dressée. Quand elles cancanent, tout le fleuve l'entend.",
          "Oren dit que la crête est pleine. Moi je dis qu'elle est creuse, comme une corne dans laquelle on souffle. Attrapes-en une et laisse-moi frapper dessus.",
        ],
        accepted: "Les roselières, au nord-ouest, après le gué. Suis les cancanements.",
        summary:
          "Pim pense que la crête d'un Corythosaurus est creuse comme une corne. Apprivoise un Corythosaurus à Greatriver et rapporte-le à Pim, à Reedraft.",
        reminder: "Une bête à crête des roselières. Je veux frapper dessus.",
        complete: [
          "Toc, toc... c'est creux ! Ça résonne ! L'air monte par le nez, fait le tour à l'intérieur de la crête et redescend, comme les boucles d'une corne.",
          "C'est pour ça qu'elles sont si bruyantes. Et chacune sonne un peu différemment, alors je parie qu'elles se reconnaissent d'une rive à l'autre.",
          "Oren me doit un poisson.",
        ],
      },
    },
  },
  {
    id: "bitten-bones",
    giverId: "mira",
    turnInId: "mira",
    requires: ["river-of-hunters"],
    level: 78,
    objectives: [{ kind: "show", speciesId: "deinosuchus", count: 1 }],
    reward: { xp: 10200, money: 2300, items: { "stonewood-lure": 2 } },
    text: {
      en: {
        title: "Bitten Bones",
        offer: [
          "Down at the bend where the cold river comes in, the mud is full of bones: duckbills, horned beasts, even a tyrant's shin. And every one of them has bite marks, deep round holes in rows.",
          "It wasn't the shark-tooths: their teeth cut, they don't punch holes. It wasn't the great crocodile either: it doesn't come up the cold river. Something else in that bend bites through bone. Bring it to me, if you can get it out of the water.",
        ],
        accepted:
          "The bend where the two rivers meet, west of the village. It lies in the shallows with only its eyes showing.",
        summary:
          "Bones at the river bend carry deep, round bite marks. Tame a Deinosuchus and show it to Mira at Reedraft.",
        reminder: "Whatever bites through bones in the bend where the rivers meet.",
        complete: [
          "Open wide... look at those teeth. Thick and blunt, like river stones. They don't cut, they crush: that's what punched those holes.",
          "A crocodile as long as a raft, waiting at the bend for whatever comes down to drink. Duckbills. Horned beasts. Even, once, a tyrant.",
          "Four hunters on this river, then. I'll have to start counting again.",
        ],
      },
      fr: {
        title: "Les os mordus",
        offer: [
          "En bas, au coude où arrive la rivière froide, la boue est pleine d'os : des becs-de-canard, des bêtes à cornes, même un tibia de tyran. Et chacun porte des traces de morsure, des trous ronds et profonds, en rangées.",
          "Ce ne sont pas les dents-de-requin : leurs dents coupent, elles ne percent pas de trous. Ce n'est pas non plus le grand crocodile : il ne remonte pas la rivière froide. Il y a autre chose dans ce coude qui mord à travers les os. Amène-le-moi, si tu arrives à le sortir de l'eau.",
        ],
        accepted:
          "Le coude où les deux rivières se rejoignent, à l'ouest du village. Il reste dans les hauts-fonds, seuls les yeux dépassent.",
        summary:
          "Les os du coude de la rivière portent des traces de morsure rondes et profondes. Apprivoise un Deinosuchus et montre-le à Mira, à Reedraft.",
        reminder: "Ce qui mord à travers les os, dans le coude où les rivières se rejoignent.",
        complete: [
          "Ouvre grand... regarde-moi ces dents. Épaisses et émoussées, comme des galets. Elles ne coupent pas, elles écrasent : c'est ça qui a percé ces trous.",
          "Un crocodile aussi long qu'un radeau, qui attend au coude tout ce qui descend boire. Des becs-de-canard. Des bêtes à cornes. Même, une fois, un tyran.",
          "Quatre chasseurs sur ce fleuve, alors. Il va falloir que je recompte.",
        ],
      },
    },
  },
  {
    id: "the-horn-in-the-reeds",
    giverId: "sula",
    turnInId: "sula",
    requires: ["the-sail-in-the-water"],
    level: 77,
    objectives: [
      {
        kind: "catch",
        speciesId: "parasaurolophus",
        mapId: "greatriver",
        count: 1,
      },
    ],
    reward: {
      xp: 9800,
      money: 2200,
      items: {
        "lily-root-broth": 2,
      },
    },
    text: {
      en: {
        title: "The Horn in the Reeds",
        offer: [
          "At dusk, from the reed beds, something blows a horn. A deep note that you feel in the raft before you hear it. Then, from further in, the same note, but high and thin.",
          "Pim says it's the duckbills with the long swept-back crests. The high one too? Something that size squeaking?",
          "Tame me one of the swept-back ones. I want to see where the note comes out.",
        ],
        accepted: "The reed beds, north-west of the rafts. Follow the low note.",
        summary:
          "Each dusk Sula hears a deep horn from the reed beds, then the same note high and thin. Tame a Parasaurolophus in the Greatriver and bring it to Sula at Reedraft.",
        reminder: "A duckbill with a long swept-back crest, from the reed beds.",
        complete: [
          "The crest's hollow. Look, the air goes up from the nose, all the way round inside it, and back down. A horn, grown on its head.",
          "A long crest makes a long tube, and a long tube makes a deep note. The young ones' crests are only little bumps yet, so their tubes are short and their call is high.",
          "So the thin note is a calf, calling to its mother. I'll stop laughing at it.",
        ],
      },
      fr: {
        title: "Le cor dans les roseaux",
        offer: [
          "Au crépuscule, quelque chose sonne du cor dans les roselières. Une note grave, qu'on sent dans le radeau avant de l'entendre. Puis, plus loin, la même note, mais aiguë et grêle.",
          "Pim dit que ce sont les becs-de-canard à la longue crête tirée en arrière. L'aiguë aussi ? Une bête de cette taille qui couine ?",
          "Apprivoise-m'en un, de ceux à la crête en arrière. Je veux voir par où sort la note.",
        ],
        accepted: "Les roselières, au nord-ouest des radeaux. Suis la note grave.",
        summary:
          "Chaque soir, Sula entend un cor grave dans les roselières, puis la même note aiguë et grêle. Apprivoise un Parasaurolophus à Greatriver et amène-le à Sula, à Reedraft.",
        reminder: "Un bec-de-canard à la longue crête tirée en arrière, des roselières.",
        complete: [
          "La crête est creuse. Regarde, l'air monte par le nez, fait tout le tour dedans, et redescend. Un cor, qui lui a poussé sur la tête.",
          "Une longue crête fait un long tuyau, et un long tuyau fait une note grave. Chez les petits, la crête n'est encore qu'une bosse, alors leur tuyau est court et leur cri aigu.",
          "Alors la note grêle, c'est un petit qui appelle sa mère. Je vais arrêter d'en rire.",
        ],
      },
    },
  },
];

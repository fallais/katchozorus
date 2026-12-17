import type { QuestContent } from "./questContent";

/**
 * Reedraft's errands: a child who knocks on a crested duckbill to hear it ring, and the crocodile
 * that left round holes in the bones at the river bend.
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
];

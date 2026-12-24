import type { Item } from "@/domain/item/item";
import type { Localized } from "@/domain/shared/language";

export interface ItemText {
  readonly name: string;
  readonly description: string;
}

export interface ItemContent extends Item {
  readonly text: Localized<ItemText>;
}

export const ITEMS = [
  {
    id: "amber-lure",
    price: 200,
    effect: { kind: "lure", bonus: 1 },
    text: {
      en: {
        name: "Amber Lure",
        description: "A glowing chunk of amber that calms wild creatures.",
      },
      fr: {
        name: "Leurre d'ambre",
        description: "Un éclat d'ambre lumineux qui apaise les créatures sauvages.",
      },
    },
  },
  {
    id: "bone-lure",
    price: 350,
    effect: { kind: "lure", bonus: 1.2 },
    text: {
      en: {
        name: "Bone Lure",
        description:
          "Carved from bone gone to stone. Heavier than amber, and creatures trust its smell of old earth.",
      },
      fr: {
        name: "Leurre d'os",
        description:
          "Taillé dans de l'os devenu pierre. Plus lourd que l'ambre, et les créatures se fient à son odeur de vieille terre.",
      },
    },
  },
  {
    id: "fern-salve",
    price: 300,
    effect: { kind: "restoreHp", amount: 25 },
    text: {
      en: { name: "Fern Salve", description: "A soothing paste of crushed ferns. Restores 25 HP." },
      fr: {
        name: "Baume de fougère",
        description: "Une pâte apaisante de fougères écrasées. Rend 25 PV.",
      },
    },
  },
  {
    id: "cycad-nut",
    price: 250,
    effect: { kind: "restoreStamina", amount: 12 },
    text: {
      en: { name: "Cycad Nut", description: "An energy-rich seed. Restores 12 stamina." },
      fr: {
        name: "Noix de cycas",
        description: "Une graine pleine d'énergie. Rend 12 points d'endurance.",
      },
    },
  },
  {
    id: "horsetail-poultice",
    price: 700,
    effect: { kind: "restoreHp", amount: 70 },
    text: {
      en: {
        name: "Horsetail Poultice",
        description: "Horsetail stems boiled soft and bound in a leaf. Restores 70 HP.",
      },
      fr: {
        name: "Cataplasme de prêle",
        description: "Des tiges de prêle bouillies et liées dans une feuille. Rend 70 PV.",
      },
    },
  },
  {
    id: "cone-flower-nectar",
    price: 650,
    effect: { kind: "restoreStamina", amount: 30 },
    text: {
      en: {
        name: "Cone-Flower Nectar",
        description:
          "Sweet night drops from a cone-flower, sealed in a shell. Restores 30 stamina.",
      },
      fr: {
        name: "Nectar de fleur-cône",
        description:
          "Les gouttes sucrées qu'une fleur-cône offre la nuit, scellées dans une coquille. Rend 30 points d'endurance.",
      },
    },
  },
  {
    id: "clear-amber",
    price: 600,
    effect: { kind: "lure", bonus: 1.5 },
    text: {
      en: {
        name: "Clear Amber",
        description:
          "Amber so clear the light passes straight through. Calms wild creatures better than an Amber Lure.",
      },
      fr: {
        name: "Ambre limpide",
        description:
          "Un ambre si clair que la lumière le traverse. Apaise les créatures sauvages mieux qu'un leurre d'ambre.",
      },
    },
  },
  {
    id: "emberroot-tonic",
    price: 1200,
    effect: { kind: "revive", hpShare: 0.5 },
    text: {
      en: {
        name: "Emberroot Tonic",
        description:
          "A bitter red brew that wakes even a worn-out creature. Brings it back with half its HP.",
      },
      fr: {
        name: "Tonique de braiseracine",
        description:
          "Une infusion rouge et amère qui réveille même une créature épuisée. La relève avec la moitié de ses PV.",
      },
    },
  },
  {
    id: "warming-stone",
    price: 800,
    effect: { kind: "revive", hpShare: 0.25 },
    text: {
      en: {
        name: "Warming Stone",
        description:
          "Shale wrapped in horsetail and warmed over embers. Held to a worn-out creature, its slow heat wakes it with a little strength.",
      },
      fr: {
        name: "Pierre chauffante",
        description:
          "Du schiste enveloppé de prêle et chauffé sur les braises. Tenue contre une créature épuisée, sa chaleur lente la réveille avec un peu de force.",
      },
    },
  },
  {
    id: "forkfern-balm",
    price: 1500,
    effect: { kind: "restoreHp", amount: 160 },
    text: {
      en: {
        name: "Forkfern Balm",
        description:
          "Forkfern leaves pounded with horsetail into a thick green paste. Restores 160 HP.",
      },
      fr: {
        name: "Baume de fourchefougère",
        description:
          "Des feuilles de fourchefougère pilées avec de la prêle en une pâte verte épaisse. Rend 160 PV.",
      },
    },
  },
  {
    id: "forkfern-tea",
    price: 1300,
    effect: { kind: "restoreStamina", amount: 60 },
    text: {
      en: {
        name: "Forkfern Tea",
        description:
          "Forkfern leaves steeped with cone-flower buds. Bitter first, sweet after. Restores 60 stamina.",
      },
      fr: {
        name: "Infusion de fourchefougère",
        description:
          "Des feuilles de fourchefougère infusées avec des boutons de fleur-cône. Amère d'abord, sucrée ensuite. Rend 60 points d'endurance.",
      },
    },
  },
  {
    id: "stonewood-lure",
    price: 1000,
    effect: { kind: "lure", bonus: 2 },
    text: {
      en: {
        name: "Stonewood Lure",
        description:
          "Cut from a tree that turned to stone, red and gold in its rings. Creatures that would never trust amber come close for it.",
      },
      fr: {
        name: "Leurre de bois-pierre",
        description:
          "Taillé dans un arbre changé en pierre, rouge et or dans ses cernes. Les créatures qui ne se fieraient jamais à l'ambre s'en approchent.",
      },
    },
  },
  {
    id: "disc-lure",
    price: 900,
    effect: { kind: "lure", bonus: 1.8 },
    text: {
      en: {
        name: "Disc Lure",
        description:
          "A swimmer's disc rubbed smooth and hung on a cord. It turns in the light like a fish. Calms wild creatures better than Clear Amber.",
      },
      fr: {
        name: "Leurre-disque",
        description:
          "Un disque de nageur poli et pendu à une cordelette. Il tourne dans la lumière comme un poisson. Apaise les créatures sauvages mieux que l'ambre limpide.",
      },
    },
  },
  {
    id: "hearth-disc",
    price: 1000,
    effect: { kind: "revive", hpShare: 0.4 },
    text: {
      en: {
        name: "Hearth Disc",
        description:
          "A swimmer's disc packed with emberroot and banked in the coals. Held to a worn-out creature, it wakes it with a good share of its strength.",
      },
      fr: {
        name: "Disque-foyer",
        description:
          "Un disque de nageur bourré de braiseracine et couvé sous les braises. Tenu contre une créature épuisée, il la réveille avec une bonne part de ses forces.",
      },
    },
  },
  {
    id: "salt-lick",
    price: 850,
    effect: { kind: "restoreStamina", amount: 40 },
    text: {
      en: {
        name: "Salt Lick",
        description:
          "Shell grit pressed into a cake with crushed cycad nuts. A tired creature licks it and gets its wind back.",
      },
      fr: {
        name: "Pierre à lécher",
        description:
          "Du gravier coquillier pressé en galette avec des graines de cycas broyées. Une créature fatiguée la lèche et reprend son souffle.",
      },
    },
  },
  {
    id: "stone-splint",
    price: 1100,
    effect: { kind: "restoreHp", amount: 110 },
    text: {
      en: {
        name: "Stone Splint",
        description:
          "Leaves of page stone bound round a wound with horsetail and its sap. Holds a hurt creature together while it heals a good deal.",
      },
      fr: {
        name: "Attelle de pierre",
        description:
          "Des feuilles de pierre-page liées autour d'une blessure avec de la prêle et sa sève. Tient une créature blessée le temps qu'elle guérisse bien.",
      },
    },
  },
  {
    id: "forkfern-wrap",
    price: 2000,
    effect: { kind: "restoreHp", amount: 250 },
    text: {
      en: {
        name: "Forkfern Wrap",
        description:
          "Whole forkfern fronds wound round a hurt over a paste of emberroot and horsetail. Restores 250 HP.",
      },
      fr: {
        name: "Enveloppe de fourchefougère",
        description:
          "Des frondes entières de fourchefougère enroulées autour d'une blessure, sur une pâte de braiseracine et de prêle. Rend 250 PV.",
      },
    },
  },
  {
    id: "black-glass-lure",
    price: 1400,
    effect: { kind: "lure", bonus: 2.4 },
    text: {
      en: {
        name: "Black Glass Lure",
        description:
          "Two drops of amber set in a ring of black glass, on a bead of stonewood. Even the wariest creatures stop to look at it.",
      },
      fr: {
        name: "Leurre de verre noir",
        description:
          "Deux gouttes d'ambre serties dans un anneau de verre noir, sur une perle de bois-pierre. Même les créatures les plus méfiantes s'arrêtent pour le regarder.",
      },
    },
  },
  {
    id: "old-sea-salt",
    price: 1300,
    effect: { kind: "restoreStamina", amount: 90 },
    text: {
      en: {
        name: "Old Sea Salt",
        description:
          "Grit from the oldest seas, ground fine with page stone and pressed in a swimmer's disc. A worn-out creature licks it and gets most of its wind back.",
      },
      fr: {
        name: "Sel de la vieille mer",
        description:
          "Du gravier des mers les plus anciennes, moulu fin avec de la pierre-page et pressé dans un disque de nageur. Une créature épuisée le lèche et retrouve presque tout son souffle.",
      },
    },
  },
  {
    id: "magnolia-salve",
    price: 2600,
    effect: { kind: "restoreHp", amount: 340 },
    text: {
      en: {
        name: "Magnolia Salve",
        description:
          "Thick white magnolia petals pounded with horsetail. It smells of the first flowers. Restores 340 HP.",
      },
      fr: {
        name: "Baume de magnolia",
        description:
          "D'épais pétales blancs de magnolia pilés avec de la prêle. Il sent les premières fleurs. Rend 340 PV.",
      },
    },
  },
  {
    id: "lily-root-broth",
    price: 2000,
    effect: { kind: "restoreStamina", amount: 130 },
    text: {
      en: {
        name: "Lily-Root Broth",
        description:
          "Water-lily root simmered with a magnolia petal until it turns sweet and cloudy. Restores 130 stamina.",
      },
      fr: {
        name: "Bouillon de nénuphar",
        description:
          "De la racine de nénuphar mijotée avec un pétale de magnolia jusqu'à devenir douce et trouble. Rend 130 points d'endurance.",
      },
    },
  },
  {
    id: "bloom-tonic",
    price: 2400,
    effect: { kind: "revive", hpShare: 0.75 },
    text: {
      en: {
        name: "Bloom Tonic",
        description:
          "Emberroot steeped with lily root and magnolia: gentler than the old red brew, and stronger. Brings a worn-out creature back with three quarters of its HP.",
      },
      fr: {
        name: "Tonique de fleur",
        description:
          "De la braiseracine infusée avec de la racine de nénuphar et du magnolia : plus douce que la vieille infusion rouge, et plus forte. Relève une créature épuisée avec les trois quarts de ses PV.",
      },
    },
  },
  {
    id: "new-grass-wrap",
    price: 3600,
    effect: { kind: "restoreHp", amount: 500 },
    text: {
      en: {
        name: "New Grass Wrap",
        description:
          "Blades of the new grass woven tight over magnolia and forkfern. Nothing else holds a wound so well. Restores 500 HP.",
      },
      fr: {
        name: "Enveloppe d'herbe nouvelle",
        description:
          "Des brins d'herbe nouvelle tressés serré sur du magnolia et de la fourchefougère. Rien d'autre ne tient une blessure aussi bien. Rend 500 PV.",
      },
    },
  },
  {
    id: "rainbow-lure",
    price: 1800,
    effect: { kind: "lure", bonus: 2.8 },
    text: {
      en: {
        name: "Rainbow Shell Lure",
        description:
          "A chip of rainbow shell set on a flint point. It flashes red, green and blue as it turns, and creatures can't look away. Calms wild creatures better than a Black Glass Lure.",
      },
      fr: {
        name: "Leurre arc-en-ciel",
        description:
          "Un éclat de coquille arc-en-ciel monté sur une pointe de silex. Il jette des éclairs rouges, verts et bleus en tournant, et les créatures ne peuvent plus en détacher les yeux. Apaise les créatures sauvages mieux qu'un leurre de verre noir.",
      },
    },
  },
  {
    id: "feather-amber-lure",
    price: 2400,
    effect: { kind: "lure", bonus: 3.4 },
    text: {
      en: {
        name: "Feather Amber Lure",
        description:
          "Amber with a feather caught inside, set in rainbow shell and black glass. The strongest lure there is: even a creature that has never trusted anything comes to look.",
      },
      fr: {
        name: "Leurre d'ambre à plume",
        description:
          "De l'ambre où une plume est restée prise, serti de coquille arc-en-ciel et de verre noir. Le leurre le plus fort qui soit : même une créature qui ne s'est jamais fiée à rien vient voir.",
      },
    },
  },
  {
    id: "eggshell-grit",
    price: 1800,
    effect: { kind: "restoreStamina", amount: 120 },
    text: {
      en: {
        name: "Eggshell Grit",
        description:
          "Stone eggshell ground with shell grit into a salty meal. A tired creature laps it up and gets its wind back. Restores 120 stamina.",
      },
      fr: {
        name: "Gravier de coquille",
        description:
          "De la coquille d'œuf de pierre moulue avec du gravier coquillier en une farine salée. Une créature fatiguée la lape et reprend son souffle. Rend 120 points d'endurance.",
      },
    },
  },
  {
    id: "frill-splint",
    price: 3000,
    effect: { kind: "restoreHp", amount: 420 },
    text: {
      en: {
        name: "Frill Splint",
        description:
          "A curved plate of frill bone, bound over a wound with page stone and horsetail. It holds like a shield while the hurt heals. Restores 420 HP.",
      },
      fr: {
        name: "Attelle de collerette",
        description:
          "Une plaque incurvée d'os de collerette, liée sur une blessure avec de la pierre-page et de la prêle. Elle tient comme un bouclier le temps que la blessure guérisse. Rend 420 PV.",
      },
    },
  },
  {
    id: "nest-stone",
    price: 3200,
    effect: { kind: "revive", hpShare: 1 },
    text: {
      en: {
        name: "Nest Stone",
        description:
          "Eggshell, frill bone and a swimmer's disc, banked in the coals and laid against a worn-out creature the way a parent lies on its eggs. Brings it back with all its HP.",
      },
      fr: {
        name: "Pierre de nid",
        description:
          "Coquille d'œuf, os de collerette et disque de nageur, couvés sous les braises et posés contre une créature épuisée comme un parent se couche sur ses œufs. La relève avec tous ses PV.",
      },
    },
  },
  {
    id: "fern-frond",
    price: 20,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Fern Frond",
        description: "A young frond, still curled at the tip. Crushed, it makes a salve.",
      },
      fr: {
        name: "Fronde de fougère",
        description: "Une jeune fronde, encore enroulée au bout. Écrasée, elle fait un baume.",
      },
    },
  },
  {
    id: "horsetail-stem",
    price: 40,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Horsetail Stem",
        description: "A jointed green stem that grates like sand. Boiled soft, it binds wounds.",
      },
      fr: {
        name: "Tige de prêle",
        description:
          "Une tige verte articulée, rêche comme du sable. Bouillie, elle referme les plaies.",
      },
    },
  },
  {
    id: "cone-flower-bud",
    price: 60,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Cone-Flower Bud",
        description: "A tight bud that opens only at night. Pressed, it gives a sweet nectar.",
      },
      fr: {
        name: "Bouton de fleur-cône",
        description:
          "Un bouton serré qui ne s'ouvre que la nuit. Pressé, il donne un nectar sucré.",
      },
    },
  },
  {
    id: "emberroot",
    price: 90,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Emberroot",
        description: "A red root that grows in warm ash. Even raw, it tingles on the tongue.",
      },
      fr: {
        name: "Braiseracine",
        description:
          "Une racine rouge qui pousse dans la cendre chaude. Même crue, elle pique la langue.",
      },
    },
  },
  {
    id: "forkfern-leaf",
    price: 110,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Forkfern Leaf",
        description:
          "A leathery frond that splits in two at the stem, like a hand with two fingers. It grows where ferns dry out.",
      },
      fr: {
        name: "Feuille de fourchefougère",
        description:
          "Une fronde coriace qui se partage en deux dès la tige, comme une main à deux doigts. Elle pousse là où les fougères sèchent.",
      },
    },
  },
  {
    id: "flint",
    price: 20,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Flint",
        description: "A dark nodule in a white crust. Struck right, it splits into sharp flakes.",
      },
      fr: {
        name: "Silex",
        description:
          "Un rognon sombre dans une croûte blanche. Bien frappé, il éclate en éclats tranchants.",
      },
    },
  },
  {
    id: "bone-shard",
    price: 30,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Bone Shard",
        description:
          "A splinter of old bone turned to stone. It is heavier than bone, and carves like it.",
      },
      fr: {
        name: "Éclat d'os",
        description:
          "Un éclat de vieil os changé en pierre. Plus lourd qu'un os, il se sculpte pourtant pareil.",
      },
    },
  },
  {
    id: "shale-flake",
    price: 40,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Shale Flake",
        description:
          "Grey stone that splits into thin sheets. Now and then a fin lies pressed between two of them.",
      },
      fr: {
        name: "Plaque de schiste",
        description:
          "Une pierre grise qui se fend en feuilles fines. Parfois, une nageoire est pressée entre deux.",
      },
    },
  },
  {
    id: "swimmer-disc",
    price: 70,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Swimmer's Disc",
        description:
          "A round bone from a great swimmer's back, turned to stone. Flat on both faces, and as wide as a palm.",
      },
      fr: {
        name: "Disque de nageur",
        description:
          "Un os rond du dos d'un grand nageur, changé en pierre. Plat sur les deux faces, et large comme une paume.",
      },
    },
  },
  {
    id: "shell-grit",
    price: 50,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Shell Grit",
        description:
          "Dark stone and old shell crushed together, grey and gritty. It tastes of salt, and creatures will lick it off your palm.",
      },
      fr: {
        name: "Gravier coquillier",
        description:
          "De la pierre sombre et de la vieille coquille broyées ensemble, grises et râpeuses. Ça a un goût de sel, et les créatures viennent le lécher dans ta paume.",
      },
    },
  },
  {
    id: "stone-page",
    price: 60,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Stone Page",
        description:
          "A leaf of grey stone thinner than a fingernail, split from the oldest ledge under the reef. Held to the light, it almost lets it through.",
      },
      fr: {
        name: "Pierre-page",
        description:
          "Une feuille de pierre grise plus fine qu'un ongle, fendue de la plus vieille corniche sous le récif. Tenue à la lumière, elle la laisse presque passer.",
      },
    },
  },
  {
    id: "raw-amber",
    price: 50,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Raw Amber",
        description:
          "Old tree resin turned to stone, dull under its crust. Shaped, it makes lures.",
      },
      fr: {
        name: "Ambre brut",
        description:
          "De la vieille résine changée en pierre, terne sous sa croûte. Taillée, elle donne des leurres.",
      },
    },
  },
  {
    id: "obsidian",
    price: 80,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Obsidian",
        description: "Black volcanic glass. Its edge is fine enough to polish amber clear.",
      },
      fr: {
        name: "Obsidienne",
        description:
          "Du verre volcanique noir. Son fil est assez fin pour polir l'ambre jusqu'à le rendre limpide.",
      },
    },
  },
  {
    id: "stonewood",
    price: 100,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Stonewood",
        description:
          "A chip of a fallen trunk that turned to stone, bark and rings and all. It is banded red, gold and purple.",
      },
      fr: {
        name: "Bois-pierre",
        description:
          "Un éclat d'un tronc tombé et changé en pierre, écorce et cernes compris. Il est veiné de rouge, d'or et de violet.",
      },
    },
  },
  {
    id: "magnolia-petal",
    price: 120,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Magnolia Petal",
        description:
          "A thick, waxy white petal, tough enough for the beetles that crawl inside the flower to feed. Pounded, it makes salves.",
      },
      fr: {
        name: "Pétale de magnolia",
        description:
          "Un pétale blanc, épais et cireux, assez solide pour les scarabées qui entrent dans la fleur pour s'y nourrir. Pilé, il donne des baumes.",
      },
    },
  },
  {
    id: "lily-root",
    price: 140,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Water-Lily Root",
        description:
          "A starchy root pulled from the river mud under a raft of lily pads. Boiled, it makes broths.",
      },
      fr: {
        name: "Racine de nénuphar",
        description:
          "Une racine farineuse tirée de la vase sous un radeau de nénuphars. Bouillie, elle donne des bouillons.",
      },
    },
  },
  {
    id: "new-grass",
    price: 160,
    effect: { kind: "material" },
    text: {
      en: {
        name: "New Grass",
        description:
          "A few blades of a plant nobody knew before the giants' country: thin, tough, and growing back from the root however often it is cropped. Woven, it binds wounds.",
      },
      fr: {
        name: "Herbe nouvelle",
        description:
          "Quelques brins d'une plante que personne ne connaissait avant le pays des géants : fine, coriace, et qui repousse de la racine aussi souvent qu'on la broute. Tressée, elle tient les blessures.",
      },
    },
  },
  {
    id: "ammolite",
    price: 150,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Ammolite",
        description:
          "The shell of a great sea spiral turned to stone in the shale, its pearly inside turned to rainbow colours. Shaped, it makes lures.",
      },
      fr: {
        name: "Ammolite",
        description:
          "La coquille d'une grande spirale de mer changée en pierre dans le schiste, sa nacre devenue couleurs d'arc-en-ciel. Taillée, elle donne des leurres.",
      },
    },
  },
  {
    id: "feather-amber",
    price: 200,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Feather Amber",
        description:
          "A drop of pine resin turned to amber, with a tiny feather caught in it, every barb still in place. Set, it makes the finest lures.",
      },
      fr: {
        name: "Ambre à plume",
        description:
          "Une goutte de résine de pin changée en ambre, avec une plume minuscule prise dedans, chaque barbe encore en place. Sertie, elle donne les plus beaux leurres.",
      },
    },
  },
  {
    id: "eggshell",
    price: 120,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Stone Eggshell",
        description:
          "A curved piece of an egg laid long ago and turned to stone, rough outside and smooth within. Ground, it makes a salty grit.",
      },
      fr: {
        name: "Coquille de pierre",
        description:
          "Un morceau incurvé d'un œuf pondu il y a longtemps et changé en pierre, rugueux dehors et lisse dedans. Moulu, il donne un gravier salé.",
      },
    },
  },
  {
    id: "frill-shard",
    price: 150,
    effect: { kind: "material" },
    text: {
      en: {
        name: "Frill Shard",
        description:
          "A broken piece of a horned grazer's frill, from the bank where a whole herd drowned at once. Bound, it makes splints.",
      },
      fr: {
        name: "Éclat de collerette",
        description:
          "Un morceau brisé de la collerette d'un brouteur à cornes, tiré du talus où tout un troupeau s'est noyé d'un coup. Lié, il donne des attelles.",
      },
    },
  },
  {
    id: "hollow-wing-bone",
    price: 0,
    effect: { kind: "errand" },
    text: {
      en: {
        name: "Hollow Wing Bone",
        description:
          "The long bone of a flier's wing finger. Hollow, thin as a shell, and braced inside with tiny struts.",
      },
      fr: {
        name: "Os d'aile creux",
        description:
          "L'os long du doigt qui porte l'aile d'un volant. Creux, fin comme une coquille, et renforcé au-dedans par de minuscules étais.",
      },
    },
  },
  {
    id: "bone-pipe",
    price: 0,
    effect: { kind: "instrument", tuneId: "dusk-air" },
    text: {
      en: {
        name: "Bone Pipe",
        description:
          "Mary's pipe: a flier's wing bone with seven holes and a plug of tusk. It knows one air. Choose it to play.",
      },
      fr: {
        name: "Flûte d'os",
        description:
          "La flûte de Mary : un os d'aile percé de sept trous, avec un bouchon de défense. Elle connaît un air. Choisis-la pour en jouer.",
      },
    },
  },
] as const satisfies readonly ItemContent[];

export type ItemId = (typeof ITEMS)[number]["id"];

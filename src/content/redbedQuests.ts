import type { QuestContent } from "./questContent";

/**
 * Side roads in Redfold: Odo, who brews forkfern for the herd-singers' throats, finds his slope
 * cropped bare, and learns that the croppers are what keep it thick, and the plume-lizards in it.
 * Sira, who fills the village's water skins, finds a two-legged giant sunk in the mud, the diggers
 * that outlasted the fire years, and the armoured grubber no hunter will bite.
 */
export const REDBED_QUESTS: readonly QuestContent[] = [
  {
    id: "bare-stems",
    giverId: "odo",
    turnInId: "odo",
    requires: ["a-road-older-than-songs"],
    level: 44,
    objectives: [{ kind: "visit", mapId: "redbed-flats", area: "Forkfern Slope", count: 1 }],
    reward: { xp: 3000, money: 650, items: {} },
    text: {
      en: {
        title: "Bare Stems",
        offer: [
          "Every herd-singer in Redfold sings all day and half the night, and every one of them comes to me hoarse. Forkfern tea is the only thing that helps.",
          "I cut it on the slope south of the village, a few leaves from each bush so they grow back. This morning there wasn't a leaf left. Every bush is down to the stem.",
          "Go and look. Tell me I'm not going mad.",
        ],
        accepted: "Out of the gate, across the road and down the slope. You'll see what I mean.",
        summary:
          "The forkfern Odo cuts for the herd-singers has been cropped bare overnight. Look at the Forkfern Slope, south of Redfold, then go back to Odo.",
        reminder: "The slope south of the village. Look at what's left of the forkfern.",
        complete: [
          "Snipped clean, every stem, as if with a blade? And round, heavy footprints, and droppings full of chopped leaf?",
          "Not a hunter, then, and not the long-necks; they tear. Something with a beak.",
        ],
      },
      fr: {
        title: "Tiges nues",
        offer: [
          "À Redfold, les chanteurs de troupeau chantent toute la journée et la moitié de la nuit, et ils viennent tous me voir enroués. Seule l'infusion de fourchefougère les soulage.",
          "Je la coupe sur la pente au sud du village, quelques feuilles par buisson pour qu'ils repoussent. Ce matin, il ne restait plus une feuille. Tous les buissons sont rasés jusqu'à la tige.",
          "Va voir. Dis-moi que je ne deviens pas fou.",
        ],
        accepted:
          "Sors par la porte, traverse la route et descends la pente. Tu verras ce que je veux dire.",
        summary:
          "La fourchefougère qu'Odo coupe pour les chanteurs de troupeau a été rasée en une nuit. Va voir la pente aux Fourchefougères, au sud de Redfold, puis retourne voir Odo.",
        reminder: "La pente au sud du village. Regarde ce qu'il reste de la fourchefougère.",
        complete: [
          "Coupées net, toutes les tiges, comme avec une lame ? Et des empreintes rondes et lourdes, et des crottes pleines de feuilles hachées ?",
          "Pas un chasseur, alors, ni les longs-cous ; eux, ils arrachent. Quelque chose qui a un bec.",
        ],
      },
    },
  },
  {
    id: "the-croppers",
    giverId: "odo",
    turnInId: "odo",
    requires: ["bare-stems"],
    level: 45,
    objectives: [{ kind: "catch", speciesId: "kannemeyeria", mapId: "redbed-flats", count: 1 }],
    reward: { xp: 3400, money: 700, items: { "forkfern-tea": 1 } },
    text: {
      en: {
        title: "The Croppers",
        offer: [
          "Ebba says there's a herd of beaked tuskers that comes through every year about now. Kannemeyeria. They take a slope, strip it, and move on.",
          "I want to see one up close. Tame one on the slope and bring it to me, and I'll find out what I'm up against.",
        ],
        accepted:
          "They'll be back on the slope tonight, for whatever they missed. They're slow, but they're heavy.",
        summary:
          "A herd of beaked Kannemeyeria crops the forkfern on Odo's slope. Tame one on the Forkfern Slope and bring it to Odo.",
        reminder: "A Kannemeyeria, from the slope south of the village.",
        complete: [
          "Look at that beak. It doesn't chew; it shears, clean through, and it never pulls up the root.",
          "And now I think of it, the bushes I cut a leaf at a time have stayed thin for years. The ones the croppers took down last year, by the old trail, are the thickest on the slope.",
          "Cut to the stem, they grow back twice as thick. I've been doing it wrong all my life.",
        ],
      },
      fr: {
        title: "Les tondeurs",
        offer: [
          "Ebba dit qu'un troupeau de bêtes à bec et à défenses passe tous les ans à cette époque. Des Kannemeyeria. Ils prennent une pente, la tondent, et repartent.",
          "Je veux en voir un de près. Apprivoise-en un sur la pente et amène-le-moi : je saurai à quoi j'ai affaire.",
        ],
        accepted:
          "Ils reviendront sur la pente cette nuit, pour ce qu'ils ont oublié. Ils sont lents, mais ils sont lourds.",
        summary:
          "Un troupeau de Kannemeyeria à bec tond la fourchefougère de la pente d'Odo. Apprivoise-en un sur la pente aux Fourchefougères et amène-le à Odo.",
        reminder: "Un Kannemeyeria, de la pente au sud du village.",
        complete: [
          "Regarde ce bec. Il ne mâche pas, il tranche, net, et il n'arrache jamais la racine.",
          "Et maintenant que j'y pense, les buissons que je coupe feuille à feuille sont restés maigres depuis des années. Ceux que les tondeurs ont rasés l'an dernier, près du vieux sentier, sont les plus touffus de la pente.",
          "Coupés à la tige, ils repoussent deux fois plus épais. Je m'y suis mal pris toute ma vie.",
        ],
      },
    },
  },
  {
    id: "plumes-in-the-fork",
    giverId: "odo",
    turnInId: "odo",
    requires: ["the-croppers"],
    level: 46,
    objectives: [{ kind: "catch", speciesId: "longisquama", mapId: "redbed-flats", count: 1 }],
    reward: { xp: 3800, money: 800, items: { "forkfern-balm": 3 } },
    text: {
      en: {
        title: "Plumes in the Fork",
        offer: [
          "I went to cut in the thick bushes the croppers left last year, and the whole thicket flashed orange at me. Little lizards, with a row of plumes standing up on their backs.",
          "I've never seen them anywhere else. Catch me one, will you? Gently.",
        ],
        accepted:
          "In the thickest of the forkfern, on the slope. Move slowly; they flick their plumes up and vanish.",
        summary:
          "Odo saw small lizards with plumes on their backs in the thick forkfern the croppers left. Tame a Longisquama on the Forkfern Slope and bring it to Odo.",
        reminder: "A plume-lizard, from the thick forkfern on the slope.",
        complete: [
          "Look at it: it hunts the flies in the fork of the leaves, and folds its plumes away when it's still.",
          "They only live where the forkfern is thick. And the forkfern is only thick where the croppers have been. If I'd chased the croppers off, I'd have lost the lizards too.",
          "So I'll cut after the croppers, not before them, and leave the slope to them while they're here. Take these. My first balm from this year's leaves.",
        ],
      },
      fr: {
        title: "Des plumes dans la fourche",
        offer: [
          "Je suis allé couper dans les buissons touffus que les tondeurs ont laissés l'an dernier, et tout le fourré s'est mis à briller d'orange. De petits lézards, avec une rangée de plumes dressées sur le dos.",
          "Je n'en ai jamais vu ailleurs. Tu m'en attrapes un ? Doucement.",
        ],
        accepted:
          "Dans la fourchefougère la plus épaisse, sur la pente. Avance lentement : ils dressent leurs plumes et disparaissent.",
        summary:
          "Odo a vu de petits lézards à plumes sur le dos dans la fourchefougère touffue laissée par les tondeurs. Apprivoise un Longisquama sur la pente aux Fourchefougères et amène-le à Odo.",
        reminder: "Un lézard à plumes, de la fourchefougère touffue sur la pente.",
        complete: [
          "Regarde-le : il chasse les mouches dans la fourche des feuilles, et replie ses plumes quand il ne bouge plus.",
          "Ils ne vivent que là où la fourchefougère est touffue. Et elle n'est touffue que là où les tondeurs sont passés. Si j'avais chassé les tondeurs, j'aurais perdu les lézards aussi.",
          "Alors je couperai après les tondeurs, pas avant, et je leur laisserai la pente tant qu'ils sont là. Prends ça. Mon premier baume des feuilles de cette année.",
        ],
      },
    },
  },
  {
    id: "stuck-at-the-water-holes",
    giverId: "sira",
    turnInId: "sira",
    requires: ["a-road-older-than-songs"],
    level: 44,
    objectives: [
      {
        kind: "visit",
        mapId: "redbed-flats",
        area: "Water Holes",
        count: 1,
      },
    ],
    reward: {
      xp: 3000,
      money: 650,
      items: {},
    },
    text: {
      en: {
        title: "Stuck at the Water Holes",
        offer: [
          "Every skin I fill at the holes comes back half mud. Something big has been wallowing in the last good one, and this morning it was still there.",
          "It isn't drinking. It just stands in the middle and groans. The herd-singers won't go near it.",
          "Go out to the water holes and see what it is. If it's hurt, I'd rather know before Ebba starts singing over it.",
        ],
        accepted:
          "Past the herd's trail, where the ground goes dark and soft. Don't walk in after it.",
        summary:
          "Something big is stuck in the last good water hole, and Sira's skins come back full of mud. Go to the Water Holes in Redbed Flats, then return to Sira at Redfold.",
        reminder: "The water holes. Mind your feet: the mud takes whatever stands still.",
        complete: [
          "A long-neck, sunk to the belly? Standing on its back legs, with its arms held up out of the mud?",
          "Ebba says that's a Plateosaurus. They walk on two legs, so all that weight comes down on two feet, and two feet go straight through wet ground. Her grandmother once found a whole row of them in an old bank, still upright where they sank.",
          "The herd-singers took ropes out to it, and it's limping off now. I'll fill my skins at the far hole until this one dries.",
        ],
      },
      fr: {
        title: "Enlisé aux points d'eau",
        offer: [
          "Chaque outre que je remplis aux points d'eau revient à moitié pleine de boue. Quelque chose de gros se vautre dans le dernier trou encore bon, et ce matin il y était toujours.",
          "Il ne boit pas. Il reste planté au milieu et il gémit. Les chanteurs de troupeau n'osent pas approcher.",
          "Va aux points d'eau voir ce que c'est. S'il est blessé, je préfère le savoir avant qu'Ebba se mette à chanter pour lui.",
        ],
        accepted:
          "Au-delà de la piste du troupeau, là où le sol devient sombre et mou. Ne le suis pas dans la boue.",
        summary:
          "Quelque chose de gros est enlisé dans le dernier bon point d'eau, et les outres de Sira reviennent pleines de boue. Va aux Water Holes à Redbed Flats, puis retourne voir Sira à Redfold.",
        reminder:
          "Les points d'eau. Attention où tu mets les pieds : la boue prend tout ce qui reste immobile.",
        complete: [
          "Un long-cou, enfoncé jusqu'au ventre ? Debout sur ses pattes arrière, les bras levés hors de la boue ?",
          "Ebba dit que c'est un Plateosaurus. Ils marchent sur deux pattes, alors tout ce poids repose sur deux pieds, et deux pieds traversent la terre mouillée d'un coup. Sa grand-mère en a trouvé une fois toute une rangée dans une vieille berge, encore debout là où ils s'étaient enfoncés.",
          "Les chanteurs de troupeau y sont allés avec des cordes, et il s'en va en boitant. Je remplirai mes outres au trou du fond jusqu'à ce que celui-ci sèche.",
        ],
      },
    },
  },
  {
    id: "diggers-after-the-fire",
    giverId: "sira",
    turnInId: "sira",
    requires: ["stuck-at-the-water-holes"],
    level: 45,
    objectives: [
      {
        kind: "catch",
        speciesId: "lystrosaurus",
        mapId: "redbed-flats",
        count: 1,
      },
    ],
    reward: {
      xp: 3700,
      money: 800,
      items: {
        "forkfern-tea": 2,
      },
    },
    text: {
      en: {
        title: "Diggers After the Fire",
        offer: [
          "With the near hole ruined, I've been digging for water instead. Wherever I dig, I break into somebody's burrow. Round holes, sloping down, cool at the bottom.",
          "My grandmother had a story about burrows. She said that after the fire years, when the sky stayed dark and the grass died, the only beasts left on the flats were the ones that dug.",
          "I want to see a digger. Tame me one of the small tusked ones, half the size of the big tuskers at the holes, and bring it here.",
        ],
        accepted:
          "They're all over the flats. Look for the ones that run for a hole instead of away.",
        summary:
          "Sira keeps breaking into burrows as she digs for water, and remembers her grandmother's tale of the beasts that dug. Tame a Lystrosaurus in Redbed Flats and bring it to Sira.",
        reminder: "A small tusked digger, from the flats. The ones that bolt for a hole.",
        complete: [
          "Look at the shoulders on it. It digs with its front feet and shovels with that beak.",
          "And down where it sleeps, the ground keeps the night's cool all day. In a bad dry season, Ebba says, they stay down there and sleep, and hardly eat at all.",
          "That's how they outlasted the fire years. Not by being strong. By going underground and waiting. I'm going to dig my wells where they dig their holes.",
        ],
      },
      fr: {
        title: "Les fouisseurs d'après le feu",
        offer: [
          "Depuis que le trou d'à côté est fichu, je creuse pour trouver de l'eau. Partout où je creuse, je tombe dans le terrier de quelqu'un. Des trous ronds, en pente, frais au fond.",
          "Ma grand-mère avait une histoire de terriers. Elle disait qu'après les années de feu, quand le ciel est resté noir et que l'herbe est morte, les seules bêtes restées sur les plaines étaient celles qui creusaient.",
          "Je veux voir un fouisseur. Apprivoise-moi un des petits à défenses, deux fois plus petits que les grosses bêtes à défenses des points d'eau, et amène-le ici.",
        ],
        accepted:
          "Il y en a partout sur les plaines. Cherche ceux qui filent vers un trou au lieu de s'enfuir.",
        summary:
          "Sira tombe sans cesse dans des terriers en creusant pour trouver de l'eau, et se souvient de l'histoire de sa grand-mère sur les bêtes qui creusaient. Apprivoise un Lystrosaurus à Redbed Flats et amène-le à Sira.",
        reminder: "Un petit fouisseur à défenses, des plaines. Ceux qui filent vers un trou.",
        complete: [
          "Regarde ces épaules. Il creuse avec les pattes avant et il pellette avec son bec.",
          "Et là-dessous, où il dort, la terre garde la fraîcheur de la nuit toute la journée. Quand la saison sèche est mauvaise, dit Ebba, ils restent au fond à dormir, et ne mangent presque rien.",
          "C'est comme ça qu'ils ont survécu aux années de feu. Pas en étant forts. En descendant sous terre pour attendre. Je vais creuser mes puits là où ils creusent leurs trous.",
        ],
      },
    },
  },
  {
    id: "spikes-at-the-shoulders",
    giverId: "sira",
    turnInId: "sira",
    requires: ["diggers-after-the-fire"],
    level: 46,
    objectives: [
      {
        kind: "defeat",
        speciesId: "postosuchus",
        mapId: "redbed-flats",
        count: 2,
      },
      {
        kind: "catch",
        speciesId: "desmatosuchus",
        mapId: "redbed-flats",
        count: 1,
      },
    ],
    reward: {
      xp: 4100,
      money: 900,
      items: {
        "emberroot-tonic": 1,
      },
    },
    text: {
      en: {
        title: "Spikes at the Shoulders",
        offer: [
          "There's a hunter at my new well that walks like a three-toe, legs straight under it, but it has a crocodile's head. Every evening it waits there for whoever comes to drink.",
          "And every evening the same armoured grubber comes, drinks and leaves, and the hunter never touches it. It goes for everything else.",
          "Drive the hunters off, two of them, so I can fill a skin in peace. Then tame me one of the armoured ones. I want to know what the hunter's afraid of.",
        ],
        accepted:
          "The hunters come at dusk. The armoured one snuffles along the ground; you'll hear it before you see it.",
        summary:
          "Upright-walking hunters wait at Sira's new well, but never touch one armoured grubber. Beat two Postosuchus and tame a Desmatosuchus in Redbed Flats, then return to Sira.",
        reminder: "Two of the upright hunters, and one armoured grubber to bring back.",
        complete: [
          "Look at these. Spikes as long as my forearm, growing out of its shoulders, sideways and forward.",
          "A hunter that wants it has to go for the neck from the side, and that's exactly where the spikes are. The back is all plates. There's nowhere left to bite.",
          "It doesn't fight. It just stands there being hard to eat. I could learn something from that.",
        ],
      },
      fr: {
        title: "Des pointes aux épaules",
        offer: [
          "À mon nouveau puits, il y a un chasseur qui marche comme un trois-doigts, les pattes bien droites sous lui, mais avec une tête de crocodile. Chaque soir, il attend ceux qui viennent boire.",
          "Et chaque soir, la même bête cuirassée vient fouiller, boit et repart, et le chasseur n'y touche jamais. Il s'en prend à tout le reste.",
          "Chasse les chasseurs, deux d'entre eux, que je puisse remplir une outre tranquille. Puis apprivoise-moi une des bêtes cuirassées. Je veux savoir ce qui fait peur au chasseur.",
        ],
        accepted:
          "Les chasseurs viennent au crépuscule. La bête cuirassée renifle le sol ; tu l'entendras avant de la voir.",
        summary:
          "Des chasseurs qui marchent debout guettent au nouveau puits de Sira, mais ne touchent jamais une certaine bête cuirassée. Bats deux Postosuchus et apprivoise un Desmatosuchus à Redbed Flats, puis retourne voir Sira.",
        reminder: "Deux des chasseurs debout, et une bête cuirassée à ramener.",
        complete: [
          "Regarde-moi ça. Des pointes aussi longues que mon avant-bras, qui sortent des épaules, sur les côtés et vers l'avant.",
          "Un chasseur qui la veut doit attaquer le cou par le côté, et c'est justement là que sont les pointes. Le dos, ce ne sont que des plaques. Il ne reste nulle part où mordre.",
          "Elle ne se bat pas. Elle reste là, à être difficile à manger. J'aurais des choses à apprendre d'elle.",
        ],
      },
    },
  },
];

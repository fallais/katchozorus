import type { QuestContent } from "./questContent";

/**
 * A side road in Redfold: Odo, who brews forkfern for the herd-singers' throats, finds his slope
 * cropped bare, and learns that the croppers are what keep it thick, and the plume-lizards in it.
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
];

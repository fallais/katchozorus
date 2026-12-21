import type { QuestContent } from "./questContent";

/**
 * A side road in Lastwater Basin: Dess, who digs Sandwell's wells, finds another digger in her shafts
 * and a long-neck's worn teeth in the mud, and learns to read creatures by their teeth, then by the
 * blade of bone on a hunter's snout.
 */
export const SANDWELL_QUESTS: readonly QuestContent[] = [
  {
    id: "someone-else-digging",
    giverId: "dess",
    turnInId: "dess",
    requires: ["the-last-pool"],
    level: 30,
    objectives: [{ kind: "catch", speciesId: "fruitafossor", mapId: "lastwater-basin", count: 1 }],
    reward: { xp: 1900, money: 400, items: { "horsetail-poultice": 2 } },
    text: {
      en: {
        title: "Someone Else Digging",
        offer: [
          "Somebody's digging in my wells. Not people. Little holes in the walls of the shafts, no wider than my thumb, and heaps of fresh sand at the bottom every morning.",
          "And the grubs. The walls used to be full of fat white grubs, the ones that live in the damp sand. They're gone.",
          "Whatever it is, it digs better than I do. Tame one for me. I want to shake its hand.",
        ],
        accepted:
          "They come out at dusk. Small, quick, and they go under the sand when they hear you.",
        summary:
          "Something small digs holes in the walls of Dess's wells and eats the grubs that live in the damp sand. Tame a Fruitafossor in Lastwater Basin and bring it to Dess at Sandwell.",
        reminder: "Small, quick, gone under the sand. Tame one.",
        complete: [
          "This little thing? Look at its arms. Short and thick, with claws like the blade of my digging stick. It doesn't walk through the sand, it swims through it.",
          "And open its mouth. No sharp teeth, no grinding teeth, just little plain pegs, with none of the shine yours have. Teeth for soft things: grubs, and the insects that nest in the sand.",
          "We dig for water, it digs for food, and we keep meeting in the same holes. I'll leave it the walls.",
        ],
      },
      fr: {
        title: "Quelqu'un d'autre creuse",
        offer: [
          "Quelqu'un creuse dans mes puits. Pas des gens. Des petits trous dans les parois, pas plus larges que mon pouce, et des tas de sable frais au fond chaque matin.",
          "Et les larves. Les parois étaient pleines de grosses larves blanches, celles qui vivent dans le sable humide. Elles ont disparu.",
          "Quoi que ce soit, ça creuse mieux que moi. Apprivoise-m'en un. Je veux lui serrer la main.",
        ],
        accepted:
          "Ils sortent au crépuscule. Petits, vifs, et ils filent sous le sable quand ils t'entendent.",
        summary:
          "Quelque chose de petit creuse des trous dans les parois des puits de Dess et mange les larves du sable humide. Apprivoise un Fruitafossor dans Lastwater Basin et amène-le à Dess, à Sandwell.",
        reminder: "Petit, vif, disparu sous le sable. Apprivoise-en un.",
        complete: [
          "Cette petite chose ? Regarde ses bras. Courts et épais, avec des griffes comme la lame de mon bâton à fouir. Il ne marche pas dans le sable, il y nage.",
          "Et ouvre-lui la bouche. Pas de dents pointues, pas de dents pour broyer, juste de petites chevilles toutes simples, sans le brillant des tiennes. Des dents pour les choses molles : les larves, et les insectes qui nichent dans le sable.",
          "Nous creusons pour l'eau, lui pour sa nourriture, et on se retrouve sans cesse dans les mêmes trous. Je lui laisse les parois.",
        ],
      },
    },
  },
  {
    id: "pegs-in-the-mud",
    giverId: "dess",
    turnInId: "dess",
    requires: ["someone-else-digging"],
    level: 31,
    objectives: [{ kind: "defeat", speciesId: "diplodocus", mapId: "lastwater-basin", count: 2 }],
    reward: { xp: 2000, money: 450, items: { "cone-flower-nectar": 2 } },
    text: {
      en: {
        title: "Pegs in the Mud",
        offer: [
          "Since your digger made me look at teeth, I see them everywhere. Down at the pool's edge, where the long-necks drink, the mud is full of them.",
          "Thin pegs, as long as my finger, with the tips worn flat. Dozens of them. Are the long-necks sick? Is the bad water taking their teeth?",
          "Get close to two of the whip-tails at the pool and look in their mouths for me. I can't get near: they'd step on me without noticing.",
        ],
        accepted: "The long ones with whip tails, at the pool. Mind the tail.",
        summary:
          "The mud at Lastwater's edge is full of worn, peg-like teeth, and Dess fears the long-necks are sick. Face two Diplodocus in Lastwater Basin, look in their mouths, then return to Dess at Sandwell.",
        reminder: "Two whip-tails at the pool. Look in their mouths.",
        complete: [
          "All their teeth at the front, in a row like a comb? And behind each one another waiting, and another behind that?",
          "Then they're not sick. They pull their heads through the ferns and comb the leaves off, and the comb wears down. So each tooth falls out and the next one moves up. About once a month, going by the heaps.",
          "A whole mouthful of new teeth, again and again, all their lives. And I complain about one wobbly tooth.",
        ],
      },
      fr: {
        title: "Des chevilles dans la boue",
        offer: [
          "Depuis que ton fouisseur m'a fait regarder les dents, j'en vois partout. Au bord du point d'eau, là où boivent les longs-cous, la boue en est pleine.",
          "Des chevilles fines, longues comme mon doigt, la pointe usée à plat. Des dizaines. Les longs-cous sont malades ? La mauvaise eau leur prend leurs dents ?",
          "Approche-toi de deux queues-fouets au point d'eau et regarde dans leur bouche pour moi. Moi, je ne peux pas m'approcher : ils me marcheraient dessus sans même le remarquer.",
        ],
        accepted: "Les longs à queue de fouet, au point d'eau. Attention à la queue.",
        summary:
          "La boue au bord de Lastwater est pleine de dents usées en forme de chevilles, et Dess craint que les longs-cous soient malades. Affronte deux Diplodocus dans Lastwater Basin, regarde dans leur bouche, puis retourne voir Dess à Sandwell.",
        reminder: "Deux queues-fouets au point d'eau. Regarde dans leur bouche.",
        complete: [
          "Toutes leurs dents devant, en rang comme un peigne ? Et derrière chacune, une autre qui attend, et encore une autre derrière ?",
          "Alors ils ne sont pas malades. Ils passent la tête dans les fougères et en peignent les feuilles, et le peigne s'use. Chaque dent tombe et la suivante prend sa place. À peu près une fois par mois, à voir les tas.",
          "Toute une bouche de dents neuves, encore et encore, toute leur vie. Et moi qui me plains d'une dent qui bouge.",
        ],
      },
    },
  },
  {
    id: "a-blade-on-the-nose",
    giverId: "dess",
    turnInId: "dess",
    requires: ["pegs-in-the-mud"],
    level: 32,
    objectives: [
      {
        kind: "catch",
        speciesId: "ceratosaurus",
        mapId: "lastwater-basin",
        count: 1,
      },
    ],
    reward: {
      xp: 2100,
      money: 450,
      items: {
        "horsetail-poultice": 2,
      },
    },
    text: {
      en: {
        title: "A Blade on the Nose",
        offer: [
          "Digging the new well, I hit bone. A long skull, and on top of the snout a thin blade of bone standing up, like a knife held on its edge.",
          "There were little round bones in the sand along its back, too, in a line, like buttons.",
          "Oru says it's a hunter that still comes to the pool. Tame me one, and I'll see if my skull had a living face.",
        ],
        accepted: "It hunts the pool's edge, at Lastwater. It doesn't share the shade.",
        summary:
          "While digging a well, Dess uncovered a skull with a blade of bone on its snout and a line of small bones along its back. Tame a Ceratosaurus at Lastwater and bring it to Dess at Sandwell.",
        reminder: "A hunter with a blade on its nose, from the pool at Lastwater.",
        complete: [
          "There it is. Same blade on the snout, thin, and sitting right between the nostrils.",
          "And look down its back: a row of little bony studs under the skin, just like my buttons. Nobody else in the basin wears those.",
          "The blade's too thin to fight with. Oru thinks it's for showing off. I think Oru would know.",
        ],
      },
      fr: {
        title: "Une lame sur le nez",
        offer: [
          "En creusant le nouveau puits, j'ai heurté un os. Un long crâne, et sur le museau une fine lame d'os dressée, comme un couteau posé sur la tranche.",
          "Il y avait aussi de petits os ronds dans le sable le long de son dos, en ligne, comme des boutons.",
          "Oru dit que c'est un chasseur qui vient encore à la mare. Apprivoise-m'en un, que je voie si mon crâne avait un visage vivant.",
        ],
        accepted: "Il chasse au bord de la mare, à Lastwater. Il ne partage pas l'ombre.",
        summary:
          "En creusant un puits, Dess a déterré un crâne avec une lame d'os sur le museau et une ligne de petits os le long du dos. Apprivoise un Ceratosaurus à Lastwater et amène-le à Dess, à Sandwell.",
        reminder: "Un chasseur avec une lame sur le nez, de la mare de Lastwater.",
        complete: [
          "Le voilà. La même lame sur le museau, fine, posée juste entre les narines.",
          "Et regarde son dos : une rangée de petits boutons d'os sous la peau, comme mes boutons. Personne d'autre dans le bassin n'en porte.",
          "La lame est trop fine pour se battre. Oru pense que c'est pour se montrer. Je crois qu'Oru s'y connaît.",
        ],
      },
    },
  },
];
